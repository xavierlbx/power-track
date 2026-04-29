using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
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
    public class BodyMetricsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public BodyMetricsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/BodyMetrics
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BodyMetric>>> GetBodyMetrics()
        {
            return await _context.BodyMetrics
                .Where(bm => bm.CreatedBy == User.GetUserId() || bm.UpdatedBy == User.GetUserId())
                .ToListAsync();
        }

        // GET: api/BodyMetrics/5
        [HttpGet("{id}")]
        public async Task<ActionResult<BodyMetric>> GetBodyMetric(int id)
        {
            var bodyMetric = await _context.BodyMetrics
                .Include(bm => bm.Details)
                .FirstOrDefaultAsync(bm => bm.Id == id);

            if (bodyMetric == null)
            {
                return NotFound();
            }

            return bodyMetric;
        }

        // PUT: api/BodyMetrics/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutBodyMetric(int id, BodyMetric bodyMetric)
        {
            if (id != bodyMetric.Id)
            {
                return BadRequest();
            }

            var user = User.GetUserId();

            var getBodyMetricData = _context.BodyMetrics
                .Include(bm => bm.Details)
                .FirstOrDefault(bm => bm.Id == bodyMetric.Id);

            getBodyMetricData.Height = bodyMetric.Height;
            getBodyMetricData.Weight = bodyMetric.Weight;
            getBodyMetricData.Age = bodyMetric.Age;
            getBodyMetricData.UpdatedBy = user;
            getBodyMetricData.UpddatedAt = DateTime.UtcNow;

            foreach (var detail in bodyMetric.Details.Where(d => d.Id != 0))
            {
                var existingDetail = getBodyMetricData.Details.FirstOrDefault(d => d.Id == detail.Id);
                if (existingDetail != null)
                {
                    existingDetail.Type = detail.Type;
                    existingDetail.Value = detail.Value;
                    existingDetail.UpdatedBy = user;
                    existingDetail.UpddatedAt = DateTime.UtcNow;
                }
            }

            var newDetails = bodyMetric.Details.Where(d => d.Id == 0)
                .Select(detail => new BodyMetricDetail
                {
                    BodyMetricId = id,
                    Type = detail.Type,
                    Value = detail.Value,
                    CreatedAt = DateTime.UtcNow,
                    CreatedBy = user,
                }).ToList();

            if (newDetails.Any())
            {
                _context.BodyMetricDetails.AddRange(newDetails);
            }

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!BodyMetricExists(id))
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

        // POST: api/BodyMetrics
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<BodyMetric>> PostBodyMetric(BodyMetric bodyMetric)
        {
            var userId = User.GetUserId();

            var bodyMetricContext = new BodyMetric
            {
                CreatedAt = DateTime.UtcNow,
                CreatedBy = userId,
                Age = bodyMetric.Age,
                Type = bodyMetric.Type,
                Height = bodyMetric.Height,
                Weight = bodyMetric.Weight,
            };

            _context.BodyMetrics.Add(bodyMetricContext);
            await _context.SaveChangesAsync();

            if(bodyMetric.Details.Any())
            {
                var bodyMetricDetails =  bodyMetric.Details.Select(detail => new BodyMetricDetail
                {
                    BodyMetricId = bodyMetricContext.Id,
                    Type = detail.Type,
                    Value = detail.Value,
                    CreatedAt = DateTime.UtcNow,
                    CreatedBy = userId,
                }).ToList();

                _context.BodyMetricDetails.AddRange(bodyMetricDetails);
                await _context.SaveChangesAsync();
            }
    
            return NoContent();
        }

        // DELETE: api/BodyMetrics/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBodyMetric(int id)
        {
            var bodyMetric = await _context.BodyMetrics.FindAsync(id);
            if (bodyMetric == null)
            {
                return NotFound();
            }

            _context.BodyMetrics.Remove(bodyMetric);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool BodyMetricExists(int id)
        {
            return _context.BodyMetrics.Any(e => e.Id == id);
        }
    }
}
