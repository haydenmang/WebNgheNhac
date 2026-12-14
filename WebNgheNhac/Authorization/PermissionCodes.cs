namespace WebNgheNhac.Authorization;

public static class PermissionCodes
{
    public const string SongsManage = "songs.manage";
    public const string SingersManage = "singers.manage";
    public const string AlbumsManage = "albums.manage";
    public const string TypesManage = "types.manage";
    public const string UsersManage = "users.manage";
    public const string PlaylistsManage = "playlists.manage";
    public const string ProfileView = "profile.view";

    public static readonly string[] All =
    [
        SongsManage,
        SingersManage,
        AlbumsManage,
        TypesManage,
        UsersManage,
        PlaylistsManage,
        ProfileView
    ];
}
