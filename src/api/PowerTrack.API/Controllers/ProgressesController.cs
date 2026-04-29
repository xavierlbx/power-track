using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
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
    public class ProgressesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProgressesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Progresses
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Progress>>> GetProgresses()
        {
            return await _context.Progresses
               .Where(a => a.CreatedBy == User.GetUserId())
               .ToListAsync();
        }

        // GET: api/Progresses/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Progress>> GetProgress(int id)
        {
            var progress = await _context.Progresses
                .Include(p => p.Activity)
                .OrderBy(p => p.Id)
                .Where(p => p.ActivityId == id)
                .LastOrDefaultAsync();

            if (progress == null)
            {
                return NotFound();
            }

            return progress;
        }

        // GET: api/Progresses/period/5?dataInicial=01/01/2023&dataFinal=31/01/2023
        [HttpGet("period/{activityId}")]
        public async Task<ActionResult<IEnumerable<Progress>>> GetProgressesInPeriod(int activityId, string dataInicial, string dataFinal)
        {
            if (!DateTime.TryParseExact(dataInicial, "dd/MM/yyyy", CultureInfo.InvariantCulture, DateTimeStyles.None, out DateTime startDate) ||
                !DateTime.TryParseExact(dataFinal, "dd/MM/yyyy", CultureInfo.InvariantCulture, DateTimeStyles.None, out DateTime endDate))
            {
                return BadRequest("Datas devem estar no formato dd/mm/aaaaa.");
            }

            endDate = endDate.Date.AddHours(23).AddMinutes(59).AddSeconds(59);

            var progresses = await _context.Progresses
                .Where(p => p.ActivityId == activityId && p.CreatedAt >= startDate && p.CreatedAt <= endDate && p.CreatedBy == User.GetUserId())
                .OrderBy(p => p.CreatedAt)
                .ToListAsync();

            if (!progresses.Any())
            {
                return NotFound();
            }

            return progresses;
        }


        // PUT: api/Progresses/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProgress(int id, Progress progress)
        {
            if (id != progress.Id)
            {
                return BadRequest();
            }

            var user = User.GetUserId();
            progress.UpdatedBy = user;
            progress.UpddatedAt = DateTime.UtcNow;
            _context.Entry(progress).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProgressExists(id))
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

        // POST: api/Progresses
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Progress>> PostProgress(List<Progress> activities)
        {
            var userId = User.GetUserId();
            var timezone = TimeZoneInfo.FindSystemTimeZoneById("E. South America Standard Time");
            var currentTime = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timezone);

            var progresList = activities.Select(activity => new Progress
            {
                ActivityId = activity.ActivityId,
                CreatedAt = currentTime,
                CreatedBy = userId,
                Reps = activity.Reps,
                Series = activity.Series,
                Weight = activity.Weight,
                Time = activity.Time,
                Speed = activity.Speed,
                Distance = activity.Distance,
                Feeling = activity.Feeling,
            }).ToList();

            _context.Progresses.AddRange(progresList);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Progresses/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProgress(int id)
        {
            var progress = await _context.Progresses.FindAsync(id);
            if (progress == null)
            {
                return NotFound();
            }

            _context.Progresses.Remove(progress);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ProgressExists(int id)
        {
            return _context.Progresses.Any(e => e.Id == id);
        }
    }
}
