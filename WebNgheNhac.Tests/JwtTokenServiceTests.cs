using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.Extensions.Configuration;
using WebNgheNhac.Authorization;
using WebNgheNhac.Models;
using WebNgheNhac.Services;

namespace WebNgheNhac.Tests;

public class JwtTokenServiceTests
{
    private readonly JwtTokenService _service;

    public JwtTokenServiceTests()
    {
        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Key"] = "UnitTest_Secret_JwtKey_For_WebNgheNhac_2026_32Bytes!",
                ["Jwt:Issuer"] = "WebNgheNhacApi",
                ["Jwt:Audience"] = "WebNgheNhacClient",
                ["Jwt:ExpireMinutes"] = "60"
            })
            .Build();

        _service = new JwtTokenService(config);
    }

    [Theory]
    [InlineData(1, "admin", 1, "Admin")]
    [InlineData(2, "mck_fan", 0, "User")]
    public void GenerateToken_UserHopLe_ChuaDayDuClaimUserIdUsernameVaRole(
        int userId, string username, int level, string roleName)
    {
        // Arrange
        var user = new User { Id = userId, Username = username, Level = level, PasswordHash = "hash" };
        var roles = new[] { roleName };
        var permissions = new[] { PermissionCodes.ProfileView, PermissionCodes.PlaylistsManage };

        // Act
        var tokenString = _service.GenerateToken(user, roles, permissions);

        // Assert
        Assert.False(string.IsNullOrWhiteSpace(tokenString));
        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(tokenString);
        Assert.Equal("WebNgheNhacApi", jwt.Issuer);
        Assert.Contains(jwt.Claims, c => c.Type == ClaimTypes.NameIdentifier && c.Value == userId.ToString());
        Assert.Contains(jwt.Claims, c => c.Type == ClaimTypes.Name && c.Value == username);
        Assert.Contains(jwt.Claims, c => c.Type == ClaimTypes.Role && c.Value == roleName);
        Assert.Contains(jwt.Claims, c => c.Type == "permission" && c.Value == PermissionCodes.ProfileView);
    }

    [Fact]
    public void GenerateToken_QuyenTrungLap_TuDongLoaiBoTrungLap()
    {
        // Arrange
        var user = new User { Id = 1, Username = "admin", Level = 1, PasswordHash = "hash" };
        var roles = new[] { "Admin", "Admin" };
        var permissions = new[] { PermissionCodes.SongsManage, PermissionCodes.SongsManage };

        // Act
        var tokenString = _service.GenerateToken(user, roles, permissions);
        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(tokenString);

        // Assert
        Assert.Single(jwt.Claims, c => c.Type == ClaimTypes.Role && c.Value == "Admin");
        Assert.Single(jwt.Claims, c => c.Type == "permission" && c.Value == PermissionCodes.SongsManage);
    }
}
