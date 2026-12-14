using WebNgheNhac.Models;

namespace WebNgheNhac.Services;

public interface IJwtTokenService
{
    string GenerateToken(User user, IEnumerable<string> roles, IEnumerable<string> permissions);
}
