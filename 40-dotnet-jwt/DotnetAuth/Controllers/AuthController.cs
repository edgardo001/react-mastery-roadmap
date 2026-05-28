using Microsoft.AspNetCore.Mvc;
using DotnetAuth.Models;
using DotnetAuth.Services;

namespace DotnetAuth.Controllers;
[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AuthService _auth;
    public AuthController(AuthService auth) => _auth = auth;

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var result = await _auth.Login(request);
        if (result == null) return Unauthorized(new { message = "Credenciales inválidas" });
        return Ok(result);
    }

    [HttpPost("refresh")]
    public async Task<IActionResult> Refresh([FromBody] RefreshTokenRequest request)
    {
        var result = await _auth.Refresh(request.RefreshToken);
        if (result == null) return Unauthorized(new { message = "Refresh token inválido" });
        return Ok(result);
    }

    [HttpPost("logout")]
    public IActionResult Logout([FromBody] RefreshTokenRequest request)
    {
        _auth.Logout(request.RefreshToken);
        return Ok(new { message = "Sesión cerrada" });
    }
}
