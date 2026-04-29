using PowerTrack.Domain.Shared;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class Workout : BaseEntity
    {
        public int TrainingId { get; set; }

        [ForeignKey(nameof(TrainingId))]
        public Training Training { get; set; }

        public int ActivityId { get; set; }

        [ForeignKey(nameof(ActivityId))]
        public Activity Activity { get; set; }

        public int? Reps { get; set; }

        public int? Series { get; set; }

        public int? Weight { get; set; }

        public decimal? Time { get; set; }

        public decimal? Speed { get; set; }

        public decimal? Distance { get; set; }
    }
}
