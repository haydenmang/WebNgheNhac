using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebNgheNhac.Data;

namespace WebNgheNhac.Tests;

internal static class TestDbHelper
{
    public static WebNgheNhacDbContext CreateInMemoryContext()
    {
        var options = new DbContextOptionsBuilder<WebNgheNhacDbContext>()
            .UseInMemoryDatabase(databaseName: $"UnitTestDb_{Guid.NewGuid()}")
            .Options;

        return new WebNgheNhacDbContext(options);
    }

    public static void AttachUser(ControllerBase controller, int userId, string username, string role)
    {
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, userId.ToString()),
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, role)
        };
        var identity = new ClaimsIdentity(claims, "TestAuth");
        var principal = new ClaimsPrincipal(identity);

        controller.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext { User = principal }
        };
    }
}
