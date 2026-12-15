using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebNgheNhac.Authorization;
using WebNgheNhac.Data;
using WebNgheNhac.Models;
using Supabase;

namespace WebNgheNhac.Controllers
{
    [ApiController]
    [Route("api/[controller]")] //Đường dẫn API cho controller này sẽ là /api/songs

    public class SongsController : ControllerBase
    {
        private readonly WebNgheNhacDbContext _context;
        private readonly Supabase.Client _supabase;

        // Bơm DbContext (nói chuyện với SQL) và Supabase Client (upload file) vào controller 
        public SongsController(WebNgheNhacDbContext context, Supabase.Client supabase)
        {
            _context = context;
            _supabase = supabase;
        }

        // 1. GET: api/songs?page=1&pageSize=50
        [HttpGet]
        public async Task<IActionResult> GetSongs([FromQuery] int page = 1, [FromQuery] int pageSize = 50)
        {
            if (page < 1) page = 1;
            if (pageSize < 1) pageSize = 20;
            if (pageSize > 200) pageSize = 200;

            var total = await _context.Songs.CountAsync();
            var totalPages = (int)Math.Ceiling(total / (double)pageSize);

            var songs = await _context.Songs
                .OrderBy(s => s.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Include(s => s.Singer) // Bao gồm thông tin ca sĩ
                .Include(s => s.Type)   // Bao gồm thông tin thể loại
                .Include(s => s.Album)  // Bao gồm thông tin album
                .Select(s => new
                {
                    s.Id,
                    s.Title,
                    s.AudioUrl,
                    s.CoverUrl,
                    s.Duration,
                    s.Plays,
                    s.SingerId,
                    s.TypeId,
                    s.AlbumId,
                    SingerName = s.Singer != null ? s.Singer.Name : "Chưa rõ",
                    TypeName = s.Type != null ? s.Type.TypeName : "Chưa rõ",
                    AlbumName = s.Album != null ? s.Album.AlbumName : null
                })
                .ToListAsync();

            return Ok(new
            {
                data = songs,
                total,
                page,
                pageSize,
                totalPages
            });
        }
        
        // 2. GET: api/songs/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetSong(int id)
        {
            var song = await _context.Songs
                .Include(s => s.Singer)
                .Include(s => s.Type)
                .Include(s => s.Album)
                .FirstOrDefaultAsync(s => s.Id == id);

            if (song == null)
            {
                return NotFound(new { message = "Không tìm thấy bài hát yêu cầu!" });
            }
            return Ok(song);
        }

        // 3. POST: api/songs/{id}/play
        [HttpPost("{id}/play")]
        public async Task<IActionResult> PlaySong(int id)
        {
            var song = await _context.Songs.FindAsync(id);
            if (song ==  null)
            {
                return NotFound();
            }

            // Tự động tăng lượt nghe lên 1
            song.Plays += 1;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Đã tăng lượt nghe thành công!", currentPlays = song.Plays });
        }

        private async Task<string?> ValidateSongRelationsAsync(int singerId, int typeId, int? albumId)
        {
            if (!await _context.Singers.AnyAsync(s => s.Id == singerId))
            {
                return "Ca sĩ được chọn không tồn tại!";
            }
            if (!await _context.Types.AnyAsync(t => t.Id == typeId))
            {
                return "Thể loại nhạc được chọn không tồn tại!";
            }
            if (albumId.HasValue && albumId.Value > 0 && !await _context.Albums.AnyAsync(a => a.Id == albumId.Value))
            {
                return "Album được chọn không tồn tại!";
            }
            return null;
        }

        private async Task<string> SaveAudioFileAsync(IFormFile fileAudio)
        {
            var audioFileName = Guid.NewGuid().ToString() + Path.GetExtension(fileAudio.FileName);
            try
            {
                using var memoryStreamAudio = new MemoryStream();
                await fileAudio.CopyToAsync(memoryStreamAudio);
                await _supabase.Storage.From("songs").Upload(memoryStreamAudio.ToArray(), audioFileName);
                return _supabase.Storage.From("songs").GetPublicUrl(audioFileName);
            }
            catch
            {
                var localSongsDir = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "songs");
                Directory.CreateDirectory(localSongsDir);
                var localAudioPath = Path.Combine(localSongsDir, audioFileName);
                using var fs = new FileStream(localAudioPath, FileMode.Create);
                await fileAudio.CopyToAsync(fs);
                return $"/uploads/songs/{audioFileName}";
            }
        }

        private async Task<string> SaveCoverFileAsync(IFormFile fileCover)
        {
            var coverFileName = Guid.NewGuid().ToString() + Path.GetExtension(fileCover.FileName);
            try
            {
                using var memoryStreamCover = new MemoryStream();
                await fileCover.CopyToAsync(memoryStreamCover);
                await _supabase.Storage.From("covers").Upload(memoryStreamCover.ToArray(), coverFileName);
                return _supabase.Storage.From("covers").GetPublicUrl(coverFileName);
            }
            catch
            {
                var localCoversDir = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "covers");
                Directory.CreateDirectory(localCoversDir);
                var localCoverPath = Path.Combine(localCoversDir, coverFileName);
                using var fs = new FileStream(localCoverPath, FileMode.Create);
                await fileCover.CopyToAsync(fs);
                return $"/uploads/covers/{coverFileName}";
            }
        }

        // 4. POST: api/songs (Upload file MP3 và Ảnh lên Supabase hoặc lưu cục bộ rồi lưu vào SQL)
        [Authorize(Policy = PermissionCodes.SongsManage)]
        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> CreateSong(
            [FromForm] string title,
            [FromForm] int singerId,
            [FromForm] int typeId,
            [FromForm] int? albumId,
            [FromForm] int? ablumId,
            [FromForm] int duration,
            IFormFile fileAudio,
            IFormFile? fileCover)
        {
            if (string.IsNullOrWhiteSpace(title))
            {
                return BadRequest(new { message = "Tên bài hát không được để trống!" });
            }

            // Kiểm tra bắt buộc phải có file nhạc
            if (fileAudio == null || fileAudio.Length == 0)
            {
                return BadRequest(new { message = "File nhạc không được để trống!" });
            }

            int? resolvedAlbumId = albumId ?? ablumId;
            if (resolvedAlbumId.HasValue && resolvedAlbumId.Value <= 0) resolvedAlbumId = null;

            var relationError = await ValidateSongRelationsAsync(singerId, typeId, resolvedAlbumId);
            if (relationError != null)
            {
                return BadRequest(new { message = relationError });
            }

            string audioUrl = await SaveAudioFileAsync(fileAudio);
            string coverUrl = (fileCover != null && fileCover.Length > 0)
                ? await SaveCoverFileAsync(fileCover)
                : "";

            // Tạo bản ghi Song mới và lưu vào SQL Server
            var song = new Song
            {
                Title = title.Trim(),
                SingerId = singerId,
                TypeId = typeId,
                AlbumId = resolvedAlbumId,
                Duration = duration,
                AudioUrl = audioUrl,
                CoverUrl = string.IsNullOrEmpty(coverUrl) ? "/images/default-cover.png" : coverUrl,
                Plays = 0,
                CreatedAt = DateTime.Now
            };
            
            _context.Songs.Add(song);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Thêm bài hát thành công", song });
        }

        // 4b. POST: api/songs/json (Tạo bài hát qua JSON DTO - hiển thị rõ trên Swagger không bị trùng route)
        [Authorize(Policy = PermissionCodes.SongsManage)]
        [HttpPost("json")]
        [Consumes("application/json")]
        public async Task<IActionResult> CreateSongFromJson([FromBody] CreateSongRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Title))
            {
                return BadRequest(new { message = "Tên bài hát không được để trống!" });
            }

            int? resolvedAlbumId = (request.AlbumId.HasValue && request.AlbumId.Value > 0) ? request.AlbumId : null;
            var relationError = await ValidateSongRelationsAsync(request.SingerId, request.TypeId, resolvedAlbumId);
            if (relationError != null)
            {
                return BadRequest(new { message = relationError });
            }

            var song = new Song
            {
                Title = request.Title.Trim(),
                SingerId = request.SingerId,
                TypeId = request.TypeId,
                AlbumId = resolvedAlbumId,
                Duration = request.Duration,
                AudioUrl = request.AudioUrl.Trim(),
                CoverUrl = string.IsNullOrWhiteSpace(request.CoverUrl) ? "/images/default-cover.png" : request.CoverUrl.Trim(),
                Plays = 0,
                CreatedAt = DateTime.Now
            };

            _context.Songs.Add(song);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Thêm bài hát thành công", song });
        }

        // Tương thích ngược cho client cũ gọi POST /api/songs với application/json (ẩn khỏi Swagger để tránh trùng route)
        [Authorize(Policy = PermissionCodes.SongsManage)]
        [HttpPost]
        [Consumes("application/json")]
        [ApiExplorerSettings(IgnoreApi = true)]
        public Task<IActionResult> CreateSongFromJsonCompat([FromBody] CreateSongRequest request)
            => CreateSongFromJson(request);

        // 4c. PUT: api/songs/{id} (Cập nhật thông tin bài hát qua JSON)
        [Authorize(Policy = PermissionCodes.SongsManage)]
        [HttpPut("{id}")]
        [Consumes("application/json")]
        public async Task<IActionResult> UpdateSong(int id, [FromBody] UpdateSongRequest request)
        {
            var song = await _context.Songs.FindAsync(id);
            if (song == null)
            {
                return NotFound(new { message = "Không tìm thấy bài hát cần sửa" });
            }

            int targetSingerId = request.SingerId > 0 ? request.SingerId : song.SingerId;
            int targetTypeId = request.TypeId > 0 ? request.TypeId : song.TypeId;
            int? targetAlbumId = (request.AlbumId.HasValue && request.AlbumId.Value > 0) ? request.AlbumId : null;

            var relationError = await ValidateSongRelationsAsync(targetSingerId, targetTypeId, targetAlbumId);
            if (relationError != null)
            {
                return BadRequest(new { message = relationError });
            }

            if (!string.IsNullOrWhiteSpace(request.Title)) song.Title = request.Title.Trim();
            song.SingerId = targetSingerId;
            song.TypeId = targetTypeId;
            song.AlbumId = targetAlbumId;
            if (request.Duration > 0) song.Duration = request.Duration;
            if (!string.IsNullOrWhiteSpace(request.AudioUrl)) song.AudioUrl = request.AudioUrl.Trim();
            if (!string.IsNullOrWhiteSpace(request.CoverUrl)) song.CoverUrl = request.CoverUrl.Trim();

            await _context.SaveChangesAsync();
            return Ok(new { message = "Cập nhật bài hát thành công", song });
        }

        // 4d. PUT: api/songs/{id}/upload (Cập nhật bài hát kèm upload file MP3 / ảnh bìa mới)
        [Authorize(Policy = PermissionCodes.SongsManage)]
        [HttpPut("{id}/upload")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UpdateSongWithFiles(
            int id,
            [FromForm] string title,
            [FromForm] int singerId,
            [FromForm] int typeId,
            [FromForm] int? albumId,
            [FromForm] int duration,
            [FromForm] string? audioUrl,
            [FromForm] string? coverUrl,
            IFormFile? fileAudio,
            IFormFile? fileCover)
        {
            var song = await _context.Songs.FindAsync(id);
            if (song == null)
            {
                return NotFound(new { message = "Không tìm thấy bài hát cần sửa" });
            }

            int targetSingerId = singerId > 0 ? singerId : song.SingerId;
            int targetTypeId = typeId > 0 ? typeId : song.TypeId;
            int? targetAlbumId = (albumId.HasValue && albumId.Value > 0) ? albumId : null;

            var relationError = await ValidateSongRelationsAsync(targetSingerId, targetTypeId, targetAlbumId);
            if (relationError != null)
            {
                return BadRequest(new { message = relationError });
            }

            if (!string.IsNullOrWhiteSpace(title)) song.Title = title.Trim();
            song.SingerId = targetSingerId;
            song.TypeId = targetTypeId;
            song.AlbumId = targetAlbumId;
            if (duration > 0) song.Duration = duration;

            if (fileAudio != null && fileAudio.Length > 0)
            {
                song.AudioUrl = await SaveAudioFileAsync(fileAudio);
            }
            else if (!string.IsNullOrWhiteSpace(audioUrl))
            {
                song.AudioUrl = audioUrl.Trim();
            }

            if (fileCover != null && fileCover.Length > 0)
            {
                song.CoverUrl = await SaveCoverFileAsync(fileCover);
            }
            else if (!string.IsNullOrWhiteSpace(coverUrl))
            {
                song.CoverUrl = coverUrl.Trim();
            }

            await _context.SaveChangesAsync();
            return Ok(new { message = "Cập nhật bài hát thành công", song });
        }

        // 5. DELETE: api/songs/{id}
        [Authorize(Policy = PermissionCodes.SongsManage)]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSong(int id)
        {
            var song = await _context.Songs
                .Include(s => s.PlaylistSongs)
                .FirstOrDefaultAsync(s => s.Id == id);
            if (song == null)
            {
                return NotFound(new { message = "Không tìm thấy bài hát để xóa" });
            }

            if (song.PlaylistSongs.Any())
            {
                _context.PlaylistSongs.RemoveRange(song.PlaylistSongs);
            }
            _context.Songs.Remove(song);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Đã xóa bài hát thành công" });
        }
    }

    public class CreateSongRequest
    {
        [Required]
        public string Title { get; set; } = null!;

        [Required]
        public string AudioUrl { get; set; } = null!;

        [Required]
        public string CoverUrl { get; set; } = null!;

        [Range(1, int.MaxValue)]
        public int SingerId { get; set; }

        [Range(1, int.MaxValue)]
        public int TypeId { get; set; }

        [Range(1, int.MaxValue)]
        public int? AlbumId { get; set; }

        public int Duration { get; set; }
    }

    public class UpdateSongRequest
    {
        [Required]
        public string Title { get; set; } = null!;
        public int SingerId { get; set; }
        public int TypeId { get; set; }
        public int? AlbumId { get; set; }
        public int Duration { get; set; }
        public string? AudioUrl { get; set; }
        public string? CoverUrl { get; set; }
    }
}
