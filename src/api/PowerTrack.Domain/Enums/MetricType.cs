using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Enums
{
    public enum MetricType
    {
        [Display(Name = "Circunferência")]
        Inches,
        [Display (Name = "7 Dobras")]
        SkinFold
    }
}
