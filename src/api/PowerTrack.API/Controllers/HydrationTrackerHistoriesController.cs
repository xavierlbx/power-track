using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Threading.Tasks;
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
    public class HydrationTrackerHistoriesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public HydrationTrackerHistoriesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/HydrationTrackerHistories
        [HttpGet]
        public async Task<ActionResult<IEnumerable<HydrationTrackerHistory>>> GetHydrationTrackerHistories()
        {
            return await _context.HydrationTrackerHistories
                .Where(a => a.CreatedBy == User.GetUserId())
                .ToListAsync();
        }

        // GET: api/HydrationTrackerHistories/5
        [HttpGet("{id}")]
        public async Task<ActionResult<HydrationTrackerHistory>> GetHydrationTrackerHistory(int id)
        {
            var hydrationTrackerHistory = await _context.HydrationTrackerHistories.FindAsync(id);

            if (hydrationTrackerHistory == null)
            {
                return NotFound();
            }

            return hydrationTrackerHistory;
        }

        // PUT: api/HydrationTrackerHistories/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutHydrationTrackerHistory(int id, HydrationTrackerHistory hydrationTrackerHistory)
        {
            if (id != hydrationTrackerHistory.Id)
            {
                return BadRequest();
            }

            var user = User.GetUserId();
            hydrationTrackerHistory.CreatedBy = user;
            hydrationTrackerHistory.UpdatedBy = user;
            hydrationTrackerHistory.UpddatedAt = DateTime.UtcNow;
            _context.Entry(hydrationTrackerHistory).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!HydrationTrackerHistoryExists(id))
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

        // POST: api/HydrationTrackerHistories
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<HydrationTrackerHistory>> PostHydrationTrackerHistory(HydrationTrackerHistory hydrationTrackerHistory)
        {
            hydrationTrackerHistory.CreatedAt = DateTime.UtcNow;
            hydrationTrackerHistory.CreatedBy = User.GetUserId();
            _context.HydrationTrackerHistories.Add(hydrationTrackerHistory);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetHydrationTrackerHistory", new { id = hydrationTrackerHistory.Id }, hydrationTrackerHistory);
        }

        // DELETE: api/HydrationTrackerHistories/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteHydrationTrackerHistory(int id)
        {
            var hydrationTrackerHistory = await _context.HydrationTrackerHistories.FindAsync(id);
            if (hydrationTrackerHistory == null)
            {
                return NotFound();
            }

            _context.HydrationTrackerHistories.Remove(hydrationTrackerHistory);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool HydrationTrackerHistoryExists(int id)
        {
            return _context.HydrationTrackerHistories.Any(e => e.Id == id);
        }
    }
}
