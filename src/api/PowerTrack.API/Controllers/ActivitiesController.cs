using System;
using System.Collections.Generic;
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
    [Route("api/activities")]
    [ApiController]
    [ApiAuthorize]
    public class ActivitiesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ActivitiesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Activities
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Activity>>> GetActivities()
        {
            return await _context.Activities
                .Where(a => a.CreatedBy == User.GetUserId())
                .ToListAsync();
        }

        // GET: api/Activities/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Activity>> GetActivity(int id)
        {
            var activity = await _context.Activities.FindAsync(id);

            if (activity == null)
            {
                return NotFound();
            }

            return activity;
        }

        // PUT: api/Activities/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutActivity(int id, Activity activity)
        {
            if (id != activity.Id)
            {
                return BadRequest();
            }

            var user = User.GetUserId();
            activity.CreatedBy = user;
            activity.UpdatedBy = user;
            activity.UpddatedAt = DateTime.UtcNow;

            _context.Entry(activity).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ActivityExists(id))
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

        // POST: api/Activities
        [HttpPost]
        public async Task<ActionResult<Activity>> PostActivity(Activity activity)
        {
            var user = User.GetUserId();
            activity.CreatedBy = user;
            activity.CreatedAt = DateTime.UtcNow;
            _context.Activities.Add(activity);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetActivity", new { id = activity.Id }, activity);
        }

        // POST: api/Activities/duplicate
        [HttpPost("duplicate")]
        public async Task<IActionResult> DuplicateActivitiesForUser()
        {
            
            // Buscar atividades criadas por CreatedBy = 26
            var activitiesToDuplicate = await _context.Activities
                .Where(a => a.CreatedBy == 26)
                .ToListAsync();

            if (!activitiesToDuplicate.Any())
            {
                return NotFound("Não há atividades para duplicar");
            }

            // Duplicar cada atividade
            foreach (var activity in activitiesToDuplicate)
            {
                var newActivity = new Activity
                {
                    Name = activity.Name,
                    Media = activity.Media,
                    Link = activity.Link,
                    Description = activity.Description,
                    Type = activity.Type,
                    CreatedBy = User.GetUserId(),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedBy = User.GetUserId(),
                    UpddatedAt = DateTime.UtcNow
                };

                _context.Activities.Add(newActivity);
            }

            await _context.SaveChangesAsync();

            return Ok("Atividades criadas com sucesso");
        }

        // DELETE: api/Activities/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteActivity(int id)
        {
            var activity = await _context.Activities.FindAsync(id);
            if (activity == null)
            {
                return NotFound(new { message = "A atividade não foi encontrada." });
            }

            // Verificar associação com Workouts
            bool isWorkoutAssociated = _context.Workouts
                .Any(w => w.ActivityId == id);

            if (isWorkoutAssociated)
            {
                return BadRequest(new { message = "Não é possível excluir essa atividade porque existe um Plano de Treino associado a ela." });
            }

            _context.Activities.Remove(activity);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ActivityExists(int id)
        {
            return _context.Activities.Any(e => e.Id == id);
        }
    }
}