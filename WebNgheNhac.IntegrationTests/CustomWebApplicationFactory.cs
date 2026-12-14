using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using WebNgheNhac.Authorization;
using WebNgheNhac.Data;
using WebNgheNhac.Models;
using TypeModel = WebNgheNhac.Models.Type;

namespace WebNgheNhac.IntegrationTests;

public class CustomWebApplicationFactory : WebApplicationFactory<Program>
{
    private readonly string _dbName = $"IntegrationTestDb_{Guid.NewGuid()}";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            // Gỡ bỏ cấu hình SQL Server thật
            var descriptors = services
                .Where(d => d.ServiceType == typeof(DbContextOptions<WebNgheNhacDbContext>)
                         || d.ServiceType == typeof(WebNgheNhacDbContext))
                .ToList();
            foreach (var d in descriptors) services.Remove(d);

            // Thay bằng In-Memory Database riêng cho Integration Test
            services.AddDbContext<WebNgheNhacDbContext>(options =>
                options.UseInMemoryDatabase(_dbName));

            // Nạp dữ liệu mẫu (RBAC + Catalog + Users + Playlists) vào In-Memory DB
            using var scope = services.BuildServiceProvider().CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<WebNgheNhacDbContext>();
            db.Database.EnsureCreated();
            SeedTestData(db);
        });
    }

    private static void SeedTestData(WebNgheNhacDbContext db)
    {
        if (db.Roles.Any()) return;

        var adminRole = new Role { Id = 1, Name = "Admin", Description = "Quản trị viên" };
        var userRole = new Role { Id = 2, Name = "User", Description = "Thành viên" };
        db.Roles.AddRange(adminRole, userRole);

        var perms = PermissionCodes.All
            .Select((code, idx) => new Permission { Id = idx + 1, Code = code, Description = code })
            .ToList();
        db.Permissions.AddRange(perms);

        foreach (var p in perms)
        {
            db.RolePermissions.Add(new RolePermission { RoleId = adminRole.Id, PermissionId = p.Id });
        }

        foreach (var p in perms.Where(x => x.Code is PermissionCodes.PlaylistsManage or PermissionCodes.ProfileView))
        {
            db.RolePermissions.Add(new RolePermission { RoleId = userRole.Id, PermissionId = p.Id });
        }

        var hash123456 = BCrypt.Net.BCrypt.HashPassword("123456");
        db.Users.AddRange(
            new User { Id = 1, Username = "admin", PasswordHash = hash123456, FullName = "Quản Trị Viên", Level = 1 },
            new User { Id = 2, Username = "mck_fan", PasswordHash = hash123456, FullName = "Fan 99%", Level = 0 },
            new User { Id = 3, Username = "obito_fan", PasswordHash = hash123456, FullName = "Fan Đánh Đổi", Level = 0 }
        );

        db.UserRoles.AddRange(
            new UserRole { UserId = 1, RoleId = adminRole.Id },
            new UserRole { UserId = 2, RoleId = userRole.Id },
            new UserRole { UserId = 3, RoleId = userRole.Id }
        );

        db.Singers.Add(new Singer { Id = 1, Name = "RPT MCK", Avatar = "/images/default-avatar.png", Bio = "Rapital" });
        db.Types.Add(new TypeModel { Id = 1, TypeName = "Melodic Rap", ImageUrl = "/images/default-cover.png" });
        db.Albums.Add(new Album { Id = 1, AlbumName = "99%", CoverUrl = "/images/default-cover.png", SingerId = 1 });
        db.Songs.Add(new Song
        {
            Id = 1,
            Title = "Chìm Sâu",
            AudioUrl = "https://example.com/chim-sau.mp3",
            CoverUrl = "/images/default-cover.png",
            Duration = 173,
            Plays = 100,
            SingerId = 1,
            TypeId = 1,
            AlbumId = 1
        });
        db.Playlists.AddRange(
            new Playlist { Id = 1, Name = "Playlist MCK", UserId = 2 },
            new Playlist { Id = 2, Name = "Playlist Obito", UserId = 3 }
        );

        db.SaveChanges();
    }
}
