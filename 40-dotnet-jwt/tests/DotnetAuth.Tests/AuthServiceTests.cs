using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Xunit;
using DotnetAuth.Data;
using DotnetAuth.Models;
using DotnetAuth.Services;

namespace DotnetAuth.Tests;

public class AuthServiceTests
{
    private readonly AuthService _authService;
    private readonly AppDbContext _context;
    private readonly JwtService _jwtService;

    public AuthServiceTests()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        _context = new AppDbContext(options);
        _context.Users.AddRange(
            new User { Id = 1, Email = "test@test.com", Password = "pass123", Name = "Test User", Role = "user" }
        );
        _context.SaveChanges();

        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Secret"] = "clave-super-secreta-dotnet-2026-debe-ser-muy-larga-para-hs512-que-sea-mas-de-64",
                ["Jwt:AccessTokenExpirationMinutes"] = "15",
                ["Jwt:RefreshTokenExpirationDays"] = "7",
                ["Jwt:Issuer"] = "DotnetAuth",
                ["Jwt:Audience"] = "DotnetAuthClient",
            })
            .Build();

        _jwtService = new JwtService(config);
        _authService = new AuthService(_context, _jwtService);
    }

    [Fact]
    public async Task Login_WithValidCredentials_ShouldReturnTokens()
    {
        var request = new LoginRequest { Email = "test@test.com", Password = "pass123" };
        var result = await _authService.Login(request);

        Assert.NotNull(result);
        Assert.NotEmpty(result.AccessToken);
        Assert.NotEmpty(result.RefreshToken);
        Assert.Equal("test@test.com", result.User.Email);
    }

    [Fact]
    public async Task Login_WithInvalidPassword_ShouldReturnNull()
    {
        var request = new LoginRequest { Email = "test@test.com", Password = "wrongpass" };
        var result = await _authService.Login(request);
        Assert.Null(result);
    }

    [Fact]
    public async Task Login_WithNonExistentUser_ShouldReturnNull()
    {
        var request = new LoginRequest { Email = "nobody@test.com", Password = "pass123" };
        var result = await _authService.Login(request);
        Assert.Null(result);
    }

    [Fact]
    public async Task Refresh_WithValidToken_ShouldReturnNewTokens()
    {
        // First login to get tokens
        var loginRequest = new LoginRequest { Email = "test@test.com", Password = "pass123" };
        var loginResult = await _authService.Login(loginRequest);
        Assert.NotNull(loginResult);

        var refreshRequest = new RefreshTokenRequest { RefreshToken = loginResult.RefreshToken };
        var refreshResult = await _authService.Refresh(refreshRequest.RefreshToken);

        Assert.NotNull(refreshResult);
        Assert.NotEmpty(refreshResult.AccessToken);
        Assert.NotEmpty(refreshResult.RefreshToken);
    }

    [Fact]
    public async Task Refresh_WithInvalidToken_ShouldReturnNull()
    {
        var result = await _authService.Refresh("invalid-refresh-token");
        Assert.Null(result);
    }

    [Fact]
    public async Task Login_ShouldReturnUserWithCorrectRole()
    {
        var request = new LoginRequest { Email = "test@test.com", Password = "pass123" };
        var result = await _authService.Login(request);

        Assert.NotNull(result);
        Assert.Equal("user", result.User.Role);
    }
}
