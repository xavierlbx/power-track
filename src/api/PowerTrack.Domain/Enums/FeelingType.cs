using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Enums
{
    public enum FeelingType
    {
        [Display(Name = "Ruim")]
        Bad,
        [Display(Name = "Regular")]
        Regular,
        [Display(Name = "Bom")]
        Happinnes,
        [Display(Name = "Muito Bom")]
        ExtremeHappy
    }
}
