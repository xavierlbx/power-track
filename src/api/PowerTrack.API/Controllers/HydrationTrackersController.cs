using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PowerTrack.API.Common.Extensions;
using PowerTrack.API.Context;
using PowerTrack.Domain.Entities;

namespace PowerTrack.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [ApiAuthorize]
    public class HydrationTrackersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public HydrationTrackersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/HydrationTrackers
        [HttpGet]
        public async Task<ActionResult<IEnumerable<HydrationTracker>>> GetHydrationTrackers()
        {
            return await _context.HydrationTrackers
               .Where(a => a.CreatedBy == User.GetUserId())
               .ToListAsync();
        }

        // GET: api/HydrationTrackers/5
        [HttpGet("{id}")]
        public async Task<ActionResult<HydrationTracker>> GetHydrationTracker(int id)
        {
            var hydrationTracker = await _context.HydrationTrackers
                .Include(ht => ht.History)
                .FirstOrDefaultAsync(ht => ht.Id == id);

            if (hydrationTracker == null)
            {
                return NotFound();
            }

            return hydrationTracker;
        }

        // PUT: api/HydrationTrackers/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutHydrationTracker(int id, HydrationTracker hydrationTracker)
        {
            if (id != hydrationTracker.Id)
            {
                return BadRequest();
            }

            var user = User.GetUserId();
            hydrationTracker.CreatedBy = user;
            hydrationTracker.UpdatedBy = user;
            hydrationTracker.UpddatedAt = DateTime.UtcNow;
            _context.Entry(hydrationTracker).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!HydrationTrackerExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/HydrationTrackers
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<HydrationTracker>> PostHydrationTracker(HydrationTracker hydrationTracker)
        {
            var getUser = await _context.Users
                .FindAsync(User.GetUserId());

            if (getUser == null)
            {
                return NotFound("Usuário não encontrado");
            }

            if (getUser.Height == null && getUser.Weight == null)
            {
                return BadRequest(new
                {
                    status = "MISSING_INFO",
                    message = "MISSING_INFO"
                });
            }

            var verify = await _context.HydrationTrackers
                .Where(ht => ht.CreatedBy == getUser.Id)
                .AnyAsync(ht => ht.CreatedAt.Date == DateTime.Today);

            var lastRegister = await _context.HydrationTrackers
                .OrderBy(ht => ht.Id)
                .Where(ht => ht.CreatedBy == getUser.Id)
                .LastOrDefaultAsync();

            if (lastRegister == null)
            {
                var age = DateTime.Now.Year - getUser.Birthday.Year;
                if (DateTime.Now < getUser.Birthday.AddYears(age)) age--;

                var calcTarget = (float)((getUser.Weight * 35) + (getUser.Height * 10)) - (age * 5);

                if (getUser.Gender == Domain.Enums.GenderType.Male)
                    calcTarget += 500;

                var newHydrationTarget = new HydrationTracker
                {
                    MlTarget = calcTarget,
                    CreatedBy = User.GetUserId(),
                    CreatedAt = DateTime.Now,
                };

                _context.HydrationTrackers.Add(newHydrationTarget);
                await _context.SaveChangesAsync();
                return newHydrationTarget;
            }
            else
            {
                if (!verify)
                {
                    var newHydrationTarget = new HydrationTracker
                    {
                        MlTarget = lastRegister.MlTarget,
                        CreatedBy = User.GetUserId(),
                        CreatedAt = DateTime.Now,
                    };

                    _context.HydrationTrackers.Add(newHydrationTarget);
                    await _context.SaveChangesAsync();
                    return newHydrationTarget;
                }
                else
                {
                    return lastRegister;
                }
            }
        }

        // DELETE: api/HydrationTrackers/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteHydrationTracker(int id)
        {
            var hydrationTracker = await _context.HydrationTrackers.FindAsync(id);
            if (hydrationTracker == null)
            {
                return NotFound();
            }

            _context.HydrationTrackers.Remove(hydrationTracker);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool HydrationTrackerExists(int id)
        {
            return _context.HydrationTrackers.Any(e => e.Id == id);
        }
    }
}
