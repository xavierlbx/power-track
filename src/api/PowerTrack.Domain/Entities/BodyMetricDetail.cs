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
    public class BodyMetricDetail : BaseEntity
    {
        public MajorUnityType Type { get; set; }

        public decimal? Value { get; set; }

        [ForeignKey(nameof(BodyMetricId))]
        public virtual BodyMetric BodyMetric { get; set; }

        public int BodyMetricId { get; set; }
    }
}
