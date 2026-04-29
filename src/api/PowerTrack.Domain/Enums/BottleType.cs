using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Enums
{
    public enum BottleType
    {
        [Display(Name = "Copo")]
        Glass,
        [Display(Name = "Caneca")]
        Shin,
        [Display(Name = "Garrafa Pequena")]
        SmallBottle,
        [Display(Name = "Garrafa Média")]
        MediumBottle,
        [Display(Name = "Garrafa Grande")]
        BigBottle,
        [Display(Name = "Garrafa Extra Grande")]
        ExtraBottle
    }
}
