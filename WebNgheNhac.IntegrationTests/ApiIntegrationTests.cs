using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;

namespace WebNgheNhac.IntegrationTests;

public class ApiIntegrationTests : IClassFixture<CustomWebApplicationFactory>
{
    private readonly CustomWebApplicationFactory _factory;

    public ApiIntegrationTests(CustomWebApplicationFactory factory)
    {
        _factory = factory;
    }

    private async Task<string> LoginAndGetTokenAsync(HttpClient client, string username, string password)
    {
        var response = await client.PostAsJsonAsync("/api/auth/login", new { username, password });
        response.EnsureSuccessStatusCode();
        using var doc = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        return doc.RootElement.GetProperty("token").GetString()!;
    }

    [Fact]
    public async Task GetSongs_CongKhai_TraVe200VaDungCauTrucPhanTrang()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/songs?page=1&pageSize=10");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("application/json", response.Content.Headers.ContentType?.MediaType);
        using var doc = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        Assert.True(doc.RootElement.TryGetProperty("data", out var dataEl));
        Assert.True(dataEl.GetArrayLength() >= 1);
        Assert.True(doc.RootElement.TryGetProperty("total", out _));
    }

    [Fact]
    public async Task GetSongById_KhongTonTai_TraVe404NotFound()
    {
        var client = _factory.CreateClient();
        var response = await client.GetAsync("/api/songs/99999");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Search_TuKhoaHopLe_TraVe200VaDungCauTrucJson()
    {
        var client = _factory.CreateClient();
        var response = await client.GetAsync("/api/search?keyword=mck");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        using var doc = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        Assert.True(doc.RootElement.TryGetProperty("songs", out _));
        Assert.True(doc.RootElement.TryGetProperty("singers", out _));
        Assert.True(doc.RootElement.TryGetProperty("albums", out _));
    }

    [Fact]
    public async Task DeleteSong_KhongCoToken_TraVe401Unauthorized()
    {
        var client = _factory.CreateClient();
        var response = await client.DeleteAsync("/api/songs/1");
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task DeleteSong_TaiKhoanUserThuong_TraVe403Forbidden()
    {
        var client = _factory.CreateClient();
        var token = await LoginAndGetTokenAsync(client, "mck_fan", "123456");
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

        var response = await client.DeleteAsync("/api/songs/1");

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    [Fact]
    public async Task GetUserPlaylists_UserXemPlaylistCuaNguoiKhac_TraVe403Forbidden()
    {
        var client = _factory.CreateClient();
        var token = await LoginAndGetTokenAsync(client, "mck_fan", "123456"); // UserId = 2
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

        // Cố truy cập playlist của obito_fan (UserId = 3)
        var response = await client.GetAsync("/api/playlists/user/3");

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    [Fact]
    public async Task GetUserPlaylists_UserXemPlaylistCuaChinhMinh_TraVe200Ok()
    {
        var client = _factory.CreateClient();
        var token = await LoginAndGetTokenAsync(client, "mck_fan", "123456"); // UserId = 2
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

        var response = await client.GetAsync("/api/playlists/user/2");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task TypesCrud_TaiKhoanAdmin_TaoSuaXoaThanhCongVaChanTrungTen()
    {
        var client = _factory.CreateClient();
        var adminToken = await LoginAndGetTokenAsync(client, "admin", "123456");
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", adminToken);

        // 1. POST tạo mới thành công -> 200
        var uniqueName = $"Lo-Fi Test {Guid.NewGuid().ToString()[..6]}";
        var createRes = await client.PostAsJsonAsync("/api/types", new { typeName = uniqueName });
        Assert.Equal(HttpStatusCode.OK, createRes.StatusCode);

        using var createdDoc = JsonDocument.Parse(await createRes.Content.ReadAsStringAsync());
        var createdId = createdDoc.RootElement.GetProperty("type").GetProperty("id").GetInt32();

        // 2. POST trùng tên -> 400 Bad Request
        var dupRes = await client.PostAsJsonAsync("/api/types", new { typeName = uniqueName });
        Assert.Equal(HttpStatusCode.BadRequest, dupRes.StatusCode);

        // 3. PUT cập nhật -> 200 OK
        var updateRes = await client.PutAsJsonAsync($"/api/types/{createdId}", new { typeName = uniqueName + " Updated" });
        Assert.Equal(HttpStatusCode.OK, updateRes.StatusCode);

        // 4. DELETE dọn dẹp -> 200 OK
        var deleteRes = await client.DeleteAsync($"/api/types/{createdId}");
        Assert.Equal(HttpStatusCode.OK, deleteRes.StatusCode);
    }

    [Fact]
    public async Task SwaggerOpenApiSpec_TraVe200VaChuaBearerSecurity()
    {
        var client = _factory.CreateClient();
        var response = await client.GetAsync("/swagger/v1/swagger.json");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var json = await response.Content.ReadAsStringAsync();
        Assert.Contains("\"openapi\": \"3.0.1\"", json);
        Assert.Contains("\"Bearer\"", json);
    }
}
