namespace WebNgheNhac.Services;

public interface IPermissionService
{
    Task<List<string>> GetUserRolesAsync(int userId);
    Task<List<string>> GetUserPermissionsAsync(int userId);
    Task<bool> UserHasPermissionAsync(int userId, string permissionCode);
    Task EnsureUserRoleAssignedAsync(int userId, int level);
}
