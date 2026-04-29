using PowerTrack.Domain.Shared;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class Training : BaseEntity
    {
        public string Name { get; set; }

        public string? Description { get; set; }

        public List<Workout> Activities { get; set; }
    }
}
