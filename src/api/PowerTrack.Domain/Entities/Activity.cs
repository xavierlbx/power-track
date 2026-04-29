using PowerTrack.Domain.Enums;
using PowerTrack.Domain.Shared;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class Activity : BaseEntity
    {
        public string Name { get; set; }

        public string? Media { get; set; }

        public string? Link { get; set; }

        public string? Description { get; set; }

        public ExerciseType Type { get; set; }
    }
}
