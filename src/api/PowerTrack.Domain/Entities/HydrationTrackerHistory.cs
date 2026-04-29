using PowerTrack.Domain.Enums;
using PowerTrack.Domain.Shared;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class HydrationTrackerHistory : BaseEntity
    {
        public int HydrationTrackerId { get; set; }

        [ForeignKey (nameof(HydrationTrackerId))]
        public HydrationTracker HydrationTracker { get; set; }

        public BottleType? Type{ get; set; }

        public decimal? NewML { get; set; }

        public decimal MlConsumed { get; set; } 

        public DateTime TimeConsumed { get; set; }
    }
}
