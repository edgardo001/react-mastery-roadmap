using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DotnetAuth.Data;

namespace DotnetAuth.Controllers;
[ApiController]
[Route("api")]
public class UserController : ControllerBase
{
    private readonly AppDbContext _db;
    public UserController(AppDbContext db) => _db = db;

    [HttpGet("users/me")]
    [Authorize]
    public async Task<IActionResult> GetMe()
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await _db.Users.FindAsync(userId);
        if (user == null) return NotFound();
        return Ok(new { id = user.Id, email = user.Email, name = user.Name, role = user.Role });
    }

    [HttpGet("users")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _db.Users.ToListAsync();
        return Ok(users.Select(u => new { u.Id, u.Email, u.Name, u.Role }));
    }

    [HttpGet("public/info")]
    public IActionResult GetPublicInfo()
    {
        return Ok(new { message = "Este es un endpoint público", version = "1.0.0" });
    }
}
