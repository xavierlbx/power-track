using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using PowerTrack.Domain.Entities;

namespace PowerTrack.API.Context
{
    public class ApplicationDbSeed
    {
        private readonly ApplicationDbContext _context;

        public ApplicationDbSeed(ApplicationDbContext context)
        {
            this._context = context;
        }

        public void Seed()
        {
            if (_context.Users.Any())
                return;

            var pwd = "123@Mudar";
            var passwordHasher = new PasswordHasher<User>();

            var adminUser = new User
            {
                UserName = "admin@admin.com",
                Name = "Administrator",
                Birthday = new DateTime(1997, 10, 25),
                Weight = 88,
                Height = 172,
                Gender = Domain.Enums.GenderType.Male,
                Email = "admin@admin.com",
                EmailConfirmed = true,
                SecurityStamp = Guid.NewGuid().ToString("D"),
            };
            adminUser.NormalizedUserName = adminUser.UserName.ToUpper();
            adminUser.NormalizedEmail = adminUser.Email.ToUpper();
            adminUser.PasswordHash = passwordHasher.HashPassword(adminUser, pwd);

            var users = new List<User>() {
                adminUser
            };

            _context.Users.AddRange(users);
            _context.SaveChanges();

        }
    }
    public static class ApplicationExtensions
    {
        public static void InitializeDatabase(this IApplicationBuilder app, bool isDevelopment)
        {
            using var scope = app.ApplicationServices.CreateScope();
            var services = scope.ServiceProvider;
            try
            {
                var context = services.GetRequiredService<ApplicationDbContext>();
                if (!isDevelopment)
                    context.Database.Migrate();
                var seeder = new ApplicationDbSeed(context);
                seeder.Seed();
            }
            catch (Exception ex)
            {
                var logger = services.GetRequiredService<ILogger<Program>>();
                logger.LogError(ex, "An error occurred initializing the DB.");
            }
        }
    }
}
