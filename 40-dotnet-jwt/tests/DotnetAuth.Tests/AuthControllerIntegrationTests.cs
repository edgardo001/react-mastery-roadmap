using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace DotnetAuth.Tests;

public class AuthControllerIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public AuthControllerIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task PublicInfo_ShouldReturnOk()
    {
        var client = _factory.CreateClient();
        var response = await client.GetAsync("/api/public/info");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var content = await response.Content.ReadFromJsonAsync<Dictionary<string, object>>();
        Assert.NotNull(content);
        Assert.Contains("message", content.Keys);
    }

    [Fact]
    public async Task Login_WithValidCredentials_ShouldReturnTokens()
    {
        var client = _factory.CreateClient();
        var loginData = new { Email = "admin@test.com", Password = "admin123" };

        var response = await client.PostAsJsonAsync("/api/auth/login", loginData);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var content = await response.Content.ReadFromJsonAsync<Dictionary<string, object>>();
        Assert.NotNull(content);
        Assert.Contains("accessToken", content.Keys);
        Assert.Contains("refreshToken", content.Keys);
    }

    [Fact]
    public async Task Login_WithInvalidCredentials_ShouldReturnUnauthorized()
    {
        var client = _factory.CreateClient();
        var loginData = new { Email = "wrong@test.com", Password = "wrongpass" };

        var response = await client.PostAsJsonAsync("/api/auth/login", loginData);
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task GetMe_WithoutToken_ShouldReturnUnauthorized()
    {
        var client = _factory.CreateClient();
        var response = await client.GetAsync("/api/users/me");
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task GetMe_WithValidToken_ShouldReturnUser()
    {
        var client = _factory.CreateClient();

        // Login to get token
        var loginData = new { Email = "admin@test.com", Password = "admin123" };
        var loginResponse = await client.PostAsJsonAsync("/api/auth/login", loginData);
        var loginContent = await loginResponse.Content.ReadFromJsonAsync<Dictionary<string, object>>();
        var token = loginContent?["accessToken"]?.ToString();

        // Use token to access /api/users/me
        client.DefaultRequestHeaders.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);
        var meResponse = await client.GetAsync("/api/users/me");
        Assert.Equal(HttpStatusCode.OK, meResponse.StatusCode);

        var meContent = await meResponse.Content.ReadFromJsonAsync<Dictionary<string, object>>();
        Assert.NotNull(meContent);
        Assert.Equal("admin@test.com", meContent["email"]?.ToString());
    }
}
