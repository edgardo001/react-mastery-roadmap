using System.ComponentModel.DataAnnotations;
namespace DotnetAuth.Models;
public class RefreshTokenRequest
{
    [Required] public string RefreshToken { get; set; } = string.Empty;
}
