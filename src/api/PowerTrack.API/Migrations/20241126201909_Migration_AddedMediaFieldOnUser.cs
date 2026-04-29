using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PowerTrack.API.Migrations
{
    /// <inheritdoc />
    public partial class Migration_AddedMediaFieldOnUser : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Media",
                table: "Users",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Media",
                table: "Users");
        }
    }
}
