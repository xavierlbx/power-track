using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using PowerTrack.API.Common.Extensions;
using PowerTrack.API.Context;
using PowerTrack.Domain.Entities;

namespace PowerTrack.API.Controllers
{
    [Route("/api/User")]
    [ApiController]
    [ApiAuthorize]
    public class UserController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<User> _userManager;

        public UserController(ApplicationDbContext context, UserManager<User> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        // GET: api/User/5
        [HttpGet]
        public async Task<ActionResult<User>> GetUser()
        {
            var user = await _context.Users.FindAsync(User.GetUserId());

            if (user == null)
            {
                return NotFound();
            }

            return new User {
                Name = user.Name,
                Email = user.Email,
                Gender = user.Gender,
                PhoneNumber = user.PhoneNumber,
                Birthday = user.Birthday,
                Height = user.Height,
                Weight = user.Weight,
                Media = user.Media,
            };
        }

        [HttpPost]
        [AllowAnonymous]
        public async Task<ActionResult<User>> CreateUser(User model, string password)
        {
            var user = new User
            {
                UserName = model.Email,
                Email = model.Email,
                PhoneNumber = model.PhoneNumber,
                NormalizedEmail = model.Email.ToUpper(),
                NormalizedUserName = model.Email.ToUpper(),
                Name = model.Name,
                Birthday = model.Birthday.Date,
                Media = model.Media,
                Gender = model.Gender,
                Weight = model.Weight,
                Height = model.Height,
                CreatedAt = DateTime.Now,
            };

            var result = await _userManager.CreateAsync(user, password);

            if (!result.Succeeded)
            {
                return BadRequest(result.Errors);
            }

            return Ok();
        }

        [HttpPut]
        public async Task<ActionResult<User>> UpdateUser(User model)
        {
            var user = await _context.Users.FindAsync(User.GetUserId());
            
            user.Email = string.IsNullOrEmpty(model.Email) ? user.Email : model.Email;
            user.UserName = string.IsNullOrEmpty(model.Email) ? user.Email : model.Email;
            user.PhoneNumber = string.IsNullOrEmpty(model.PhoneNumber) ? user.PhoneNumber : model.PhoneNumber;
            user.Height = model.Height.HasValue ? model.Height : user.Height;
            user.Weight = model.Weight.HasValue ? model.Weight : user.Weight;
            user.Media = string.IsNullOrEmpty(model.Media) ? user.Media : model.Media;
            user.UpddatedAt = DateTime.Now;

            await _userManager.UpdateAsync(user);
            return user;
        }
    }
}
