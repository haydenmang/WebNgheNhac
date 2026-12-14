using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Moq;
using WebNgheNhac.Authorization;
using WebNgheNhac.Services;

namespace WebNgheNhac.Tests;

public class PermissionHandlerTests
{
    [Fact]
    public async Task HandleAsync_UserCoQuyen_ThanhCongVaGoiPermissionServiceDungMotLan()
    {
        // Arrange
        var mockPermService = new Mock<IPermissionService>();
        mockPermService
            .Setup(s => s.UserHasPermissionAsync(1, PermissionCodes.SongsManage))
            .ReturnsAsync(true);

        var handler = new PermissionHandler(mockPermService.Object);
        var requirement = new PermissionRequirement(PermissionCodes.SongsManage);
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.NameIdentifier, "1"),
            new Claim(ClaimTypes.Role, "Admin")
        }, "TestAuth"));
        var context = new AuthorizationHandlerContext(new[] { requirement }, user, null);

        // Act
        await handler.HandleAsync(context);

        // Assert
        Assert.True(context.HasSucceeded);
        mockPermService.Verify(s => s.UserHasPermissionAsync(1, PermissionCodes.SongsManage), Times.Once);
    }

    [Fact]
    public async Task HandleAsync_UserKhongCoQuyen_ThatBai()
    {
        // Arrange
        var mockPermService = new Mock<IPermissionService>();
        mockPermService
            .Setup(s => s.UserHasPermissionAsync(2, PermissionCodes.SongsManage))
            .ReturnsAsync(false);

        var handler = new PermissionHandler(mockPermService.Object);
        var requirement = new PermissionRequirement(PermissionCodes.SongsManage);
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.NameIdentifier, "2"),
            new Claim(ClaimTypes.Role, "User")
        }, "TestAuth"));
        var context = new AuthorizationHandlerContext(new[] { requirement }, user, null);

        // Act
        await handler.HandleAsync(context);

        // Assert
        Assert.False(context.HasSucceeded);
        mockPermService.Verify(s => s.UserHasPermissionAsync(2, PermissionCodes.SongsManage), Times.Once);
    }

    [Fact]
    public async Task HandleAsync_KhongCoClaimUserId_KhongGoiPermissionService()
    {
        // Arrange
        var mockPermService = new Mock<IPermissionService>();
        var handler = new PermissionHandler(mockPermService.Object);
        var requirement = new PermissionRequirement(PermissionCodes.UsersManage);
        var anonymousUser = new ClaimsPrincipal(new ClaimsIdentity());
        var context = new AuthorizationHandlerContext(new[] { requirement }, anonymousUser, null);

        // Act
        await handler.HandleAsync(context);

        // Assert
        Assert.False(context.HasSucceeded);
        mockPermService.Verify(
            s => s.UserHasPermissionAsync(It.IsAny<int>(), It.IsAny<string>()),
            Times.Never);
    }
}
