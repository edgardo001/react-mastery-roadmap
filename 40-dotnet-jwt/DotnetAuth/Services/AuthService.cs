using Microsoft.EntityFrameworkCore;
using DotnetAuth.Data;
using DotnetAuth.Models;

namespace DotnetAuth.Services;
public class AuthService
{
    private readonly AppDbContext _db;
    private readonly JwtService _jwt;
    private static readonly Dictionary<string, int> _refreshTokens = new();

    public AuthService(AppDbContext db, JwtService jwt) { _db = db; _jwt = jwt; }

    public async Task<LoginResponse?> Login(LoginRequest request)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == request.Email && u.Password == request.Password);
        if (user == null) return null;

        var accessToken = _jwt.GenerateAccessToken(user.Id, user.Email, user.Role);
        var refreshToken = _jwt.GenerateRefreshToken();
        _refreshTokens[refreshToken] = user.Id;

        return new LoginResponse
        {
            AccessToken = accessToken,
            RefreshToken = refreshToken,
            User = new UserDto { Id = user.Id, Email = user.Email, Name = user.Name, Role = user.Role }
        };
    }

    public async Task<LoginResponse?> Refresh(string refreshToken)
    {
        if (!_refreshTokens.TryGetValue(refreshToken, out var userId)) return null;
        _refreshTokens.Remove(refreshToken);

        var user = await _db.Users.FindAsync(userId);
        if (user == null) return null;

        var newAccessToken = _jwt.GenerateAccessToken(user.Id, user.Email, user.Role);
        var newRefreshToken = _jwt.GenerateRefreshToken();
        _refreshTokens[newRefreshToken] = user.Id;

        return new LoginResponse
        {
            AccessToken = newAccessToken,
            RefreshToken = newRefreshToken,
            User = new UserDto { Id = user.Id, Email = user.Email, Name = user.Name, Role = user.Role }
        };
    }

    public void Logout(string refreshToken) => _refreshTokens.Remove(refreshToken);
}
