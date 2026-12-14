using Microsoft.AspNetCore.Mvc;
using Moq;
using WebNgheNhac.Authorization;
using WebNgheNhac.Controllers;
using WebNgheNhac.Models;
using WebNgheNhac.Services;

namespace WebNgheNhac.Tests;

public class AuthControllerTests
{
    [Fact]
    public async Task Login_SaiMatKhau_TraVe401UnauthorizedVaKhongSinhToken()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Users.Add(new User
        {
            Id = 2,
            Username = "mck_fan",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("123456"),
            FullName = "Fan 99%",
            Level = 0
        });
        await context.SaveChangesAsync();

        var mockJwt = new Mock<IJwtTokenService>();
        var mockPerm = new Mock<IPermissionService>();
        var controller = new AuthController(context, mockJwt.Object, mockPerm.Object);

        // Act
        var result = await controller.Login(new LoginRequest { Username = "mck_fan", Password = "sai_password" });

        // Assert
        Assert.IsType<UnauthorizedObjectResult>(result);
        mockJwt.Verify(
            j => j.GenerateToken(It.IsAny<User>(), It.IsAny<IEnumerable<string>>(), It.IsAny<IEnumerable<string>>()),
            Times.Never);
    }

    [Fact]
    public async Task Login_DungMatKhau_TraVe200OkVaSinhJwtToken()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Users.Add(new User
        {
            Id = 1,
            Username = "admin",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("123456"),
            FullName = "Quản Trị Viên",
            Level = 1
        });
        await context.SaveChangesAsync();

        var mockJwt = new Mock<IJwtTokenService>();
        mockJwt
            .Setup(j => j.GenerateToken(It.IsAny<User>(), It.IsAny<IEnumerable<string>>(), It.IsAny<IEnumerable<string>>()))
            .Returns("mocked-jwt-token");

        var mockPerm = new Mock<IPermissionService>();
        mockPerm.Setup(p => p.GetUserRolesAsync(1)).ReturnsAsync(new List<string> { "Admin" });
        mockPerm.Setup(p => p.GetUserPermissionsAsync(1)).ReturnsAsync(new List<string> { PermissionCodes.SongsManage });

        var controller = new AuthController(context, mockJwt.Object, mockPerm.Object);

        // Act
        var result = await controller.Login(new LoginRequest { Username = "admin", Password = "123456" });

        // Assert
        Assert.IsType<OkObjectResult>(result);
        mockPerm.Verify(p => p.EnsureUserRoleAssignedAsync(1, 1), Times.Once);
        mockJwt.Verify(
            j => j.GenerateToken(It.Is<User>(u => u.Username == "admin"), It.IsAny<IEnumerable<string>>(), It.IsAny<IEnumerable<string>>()),
            Times.Once);
    }

    [Fact]
    public async Task Register_TrungUsername_TraVe400BadRequest()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Users.Add(new User
        {
            Id = 2,
            Username = "mck_fan",
            PasswordHash = "hash",
            FullName = "Fan 99%",
            Level = 0
        });
        await context.SaveChangesAsync();

        var mockJwt = new Mock<IJwtTokenService>();
        var mockPerm = new Mock<IPermissionService>();
        var controller = new AuthController(context, mockJwt.Object, mockPerm.Object);

        // Act
        var result = await controller.Register(new RegisterRequest
        {
            Username = "mck_fan",
            Password = "password123",
            FullName = "Duplicate User"
        });

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
        mockPerm.Verify(p => p.EnsureUserRoleAssignedAsync(It.IsAny<int>(), It.IsAny<int>()), Times.Never);
    }

    [Fact]
    public async Task DeleteUser_XoaTaiKhoanAdminGoc_TraVe400BadRequest()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Users.Add(new User
        {
            Id = 1,
            Username = "admin",
            PasswordHash = "hash",
            FullName = "Admin",
            Level = 1
        });
        await context.SaveChangesAsync();

        var controller = new AuthController(context, new Mock<IJwtTokenService>().Object, new Mock<IPermissionService>().Object);

        // Act
        var result = await controller.DeleteUser(1);

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
        Assert.Equal(1, context.Users.Count());
    }

    [Fact]
    public async Task GetProfile_UserThuongXemHoSoNguoiKhac_TraVe403Forbid()
    {
        // Arrange
        using var context = TestDbHelper.CreateInMemoryContext();
        context.Users.Add(new User { Id = 3, Username = "obito_fan", PasswordHash = "hash", Level = 0 });
        await context.SaveChangesAsync();

        var controller = new AuthController(context, new Mock<IJwtTokenService>().Object, new Mock<IPermissionService>().Object);
        TestDbHelper.AttachUser(controller, userId: 2, username: "mck_fan", role: "User");

        // Act
        var result = await controller.GetProfile(3);

        // Assert
        Assert.IsType<ForbidResult>(result);
    }
}
