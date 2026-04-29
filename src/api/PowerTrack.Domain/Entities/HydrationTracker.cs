using PowerTrack.Domain.Shared;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class HydrationTracker : BaseEntity
    {
        public float MlTarget { get; set; }

        public List<HydrationTrackerHistory> History { get; set; }
    }
}
