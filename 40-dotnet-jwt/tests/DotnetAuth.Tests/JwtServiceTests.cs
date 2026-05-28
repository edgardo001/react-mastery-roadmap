using Microsoft.Extensions.Configuration;
using Xunit;
using DotnetAuth.Services;

namespace DotnetAuth.Tests;

public class JwtServiceTests
{
    private readonly JwtService _jwtService;

    public JwtServiceTests()
    {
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
    }

    [Fact]
    public void GenerateAccessToken_ShouldCreateValidToken()
    {
        var token = _jwtService.GenerateAccessToken(1, "test@test.com", "user");
        Assert.NotNull(token);
        Assert.NotEmpty(token);
    }

    [Fact]
    public void ValidateToken_WithValidToken_ShouldReturnPrincipal()
    {
        var token = _jwtService.GenerateAccessToken(42, "admin@test.com", "admin");
        var principal = _jwtService.ValidateToken(token);
        Assert.NotNull(principal);
    }

    [Fact]
    public void ValidateToken_WithInvalidToken_ShouldReturnNull()
    {
        var principal = _jwtService.ValidateToken("invalid-token-string");
        Assert.Null(principal);
    }

    [Fact]
    public void GenerateRefreshToken_ShouldCreateToken()
    {
        var token = _jwtService.GenerateRefreshToken();
        Assert.NotNull(token);
        Assert.NotEmpty(token);
    }

    [Fact]
    public void GenerateRefreshToken_ShouldBeUnique()
    {
        var token1 = _jwtService.GenerateRefreshToken();
        var token2 = _jwtService.GenerateRefreshToken();
        Assert.NotEqual(token1, token2);
    }
}
