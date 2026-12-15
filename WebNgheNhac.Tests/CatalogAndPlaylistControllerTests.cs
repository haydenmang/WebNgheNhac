using Microsoft.AspNetCore.Mvc;
using WebNgheNhac.Controllers;
using WebNgheNhac.Models;
using TypeModel = WebNgheNhac.Models.Type;

namespace WebNgheNhac.Tests;

public class CatalogAndPlaylistControllerTests
{
    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public async Task CreateType_TenTheLoaiRong_TraVe400BadRequest(string invalidName)
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        var controller = new TypesController(context);

        // Act
        var result = await controller.CreateType(new CreateTypeRequest { TypeName = invalidName });

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task CreateType_TenTheLoaiTrungLap_TraVe400BadRequest()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Types.Add(new TypeModel { Id = 1, TypeName = "Trap" });
        await context.SaveChangesAsync();
        var controller = new TypesController(context);

        // Act
        var result = await controller.CreateType(new CreateTypeRequest { TypeName = "trap" });

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task DeleteSinger_CaSiDangCoBaiHat_TraVe400BadRequest()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Singers.Add(new Singer { Id = 1, Name = "RPT MCK" });
        context.Types.Add(new TypeModel { Id = 1, TypeName = "Melodic Rap" });
        context.Songs.Add(new Song
        {
            Id = 1,
            Title = "Chìm Sâu",
            AudioUrl = "https://example.com/a.mp3",
            SingerId = 1,
            TypeId = 1
        });
        await context.SaveChangesAsync();
        var controller = new SingersController(context);

        // Act
        var result = await controller.DeleteSinger(1);

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
        Assert.Equal(1, context.Singers.Count());
    }

    [Fact]
    public async Task CreateAlbum_CaSiKhongTonTai_TraVe400BadRequest()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        var controller = new AlbumsController(context);

        // Act
        var result = await controller.CreateAlbum(new CreateAlbumRequest
        {
            AlbumName = "Album Test",
            CoverUrl = "https://example.com/c.png",
            SingerId = 999
        });

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task DeleteAlbum_AlbumCoBaiHat_GoLienKetThanhSingleVaTraVe200Ok()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Singers.Add(new Singer { Id = 1, Name = "Obito" });
        context.Types.Add(new TypeModel { Id = 1, TypeName = "Storytelling" });
        context.Albums.Add(new Album { Id = 2, AlbumName = "Đánh Đổi", SingerId = 1 });
        context.Songs.Add(new Song
        {
            Id = 9,
            Title = "Đánh Đổi",
            AudioUrl = "https://example.com/d.mp3",
            SingerId = 1,
            TypeId = 1,
            AlbumId = 2
        });
        await context.SaveChangesAsync();
        var controller = new AlbumsController(context);

        // Act
        var result = await controller.DeleteAlbum(2);

        // Assert
        Assert.IsType<OkObjectResult>(result);
        Assert.Empty(context.Albums);
        var song = await context.Songs.FindAsync(9);
        Assert.NotNull(song);
        Assert.Null(song!.AlbumId);
    }

    [Fact]
    public async Task GetUserPlaylists_UserXemPlaylistCuaNguoiKhac_TraVe403Forbid()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Playlists.Add(new Playlist { Id = 1, Name = "Playlist Obito", UserId = 3 });
        await context.SaveChangesAsync();
        var controller = new PlaylistsController(context);
        TestDbHelper.AttachUser(controller, userId: 2, username: "mck_fan", role: "User");

        // Act
        var result = await controller.GetUserPlaylists(3);

        // Assert
        Assert.IsType<ForbidResult>(result);
    }

    [Fact]
    public async Task GetUserPlaylists_UserXemPlaylistCuaChinhMinh_TraVe200Ok()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Playlists.Add(new Playlist { Id = 1, Name = "Playlist MCK", UserId = 2 });
        await context.SaveChangesAsync();
        var controller = new PlaylistsController(context);
        TestDbHelper.AttachUser(controller, userId: 2, username: "mck_fan", role: "User");

        // Act
        var result = await controller.GetUserPlaylists(2);

        // Assert
        Assert.IsType<OkObjectResult>(result);
    }
}
