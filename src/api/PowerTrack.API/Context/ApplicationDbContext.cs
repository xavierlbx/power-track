using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using PowerTrack.Domain.Entities;

namespace PowerTrack.API.Context
{
    public class ApplicationDbContext : IdentityDbContext<User, Role, int>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) 
            : base(options) 
        {
        }

        public DbSet<User> Users {  get; set; }

        public DbSet<Role> Roles {  get; set; }

        public DbSet<Activity> Activities { get; set; }

        public DbSet<BodyMetric> BodyMetrics { get; set; }

        public DbSet<BodyMetricDetail> BodyMetricDetails { get; set; }

        public DbSet<HydrationTracker> HydrationTrackers { get; set; }

        public DbSet<HydrationTrackerHistory> HydrationTrackerHistories { get; set; }

        public DbSet<Progress> Progresses {  get; set; }

        public DbSet<Training> Trainings { get; set; }

        public DbSet<Workout> Workouts { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
            builder.Entity<User>().ToTable("Users");
            builder.Entity<Role>().ToTable("Roles");
            builder.Entity<IdentityUserClaim<int>>().ToTable("UserClaims");
            builder.Entity<IdentityUserRole<int>>().ToTable("UserRoles");
            builder.Entity<IdentityUserLogin<int>>().ToTable("UserLogins");
            builder.Entity<IdentityRoleClaim<int>>().ToTable("RoleClaims");
            builder.Entity<IdentityUserToken<int>>().ToTable("UserTokens");
        }
    }
}
