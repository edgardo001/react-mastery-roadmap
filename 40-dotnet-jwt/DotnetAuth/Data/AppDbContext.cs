using Microsoft.EntityFrameworkCore;
using DotnetAuth.Models;
namespace DotnetAuth.Data;
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<User> Users => Set<User>();
}
