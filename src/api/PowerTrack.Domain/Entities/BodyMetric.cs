using PowerTrack.Domain.Enums;
using PowerTrack.Domain.Shared;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class BodyMetric : BaseEntity
    {
        public MetricType Type { get; set; }

        public int Age { get; set; }

        public decimal Height { get; set; }

        public decimal Weight { get; set; }

        public List<BodyMetricDetail> Details { get; set; }
    }
}
