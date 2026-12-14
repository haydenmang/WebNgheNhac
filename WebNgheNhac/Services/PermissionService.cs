using Microsoft.EntityFrameworkCore;
using WebNgheNhac.Data;
using WebNgheNhac.Models;

namespace WebNgheNhac.Services;

public class PermissionService : IPermissionService
{
    private readonly WebNgheNhacDbContext _context;

    public PermissionService(WebNgheNhacDbContext context)
    {
        _context = context;
    }

    public async Task<List<string>> GetUserRolesAsync(int userId)
    {
        return await _context.UserRoles
            .Where(ur => ur.UserId == userId)
            .Select(ur => ur.Role.Name)
            .Distinct()
            .ToListAsync();
    }

    public async Task<List<string>> GetUserPermissionsAsync(int userId)
    {
        return await _context.UserRoles
            .Where(ur => ur.UserId == userId)
            .SelectMany(ur => ur.Role.RolePermissions)
            .Select(rp => rp.Permission.Code)
            .Distinct()
            .ToListAsync();
    }

    public async Task<bool> UserHasPermissionAsync(int userId, string permissionCode)
    {
        return await _context.UserRoles
            .Where(ur => ur.UserId == userId)
            .SelectMany(ur => ur.Role.RolePermissions)
            .AnyAsync(rp => rp.Permission.Code == permissionCode);
    }

    public async Task EnsureUserRoleAssignedAsync(int userId, int level)
    {
        var hasRole = await _context.UserRoles.AnyAsync(ur => ur.UserId == userId);
        if (hasRole) return;

        var targetRoleName = level == 1 ? "Admin" : "User";
        var role = await _context.Roles.FirstOrDefaultAsync(r => r.Name == targetRoleName);
        if (role != null)
        {
            _context.UserRoles.Add(new UserRole { UserId = userId, RoleId = role.Id });
            await _context.SaveChangesAsync();
        }
    }
}
