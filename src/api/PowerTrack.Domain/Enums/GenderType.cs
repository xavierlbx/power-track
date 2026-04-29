using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Enums
{
    public enum GenderType
    {
        [Display (Name = "Maculino")]
        Male,
        [Display (Name = "Feminino")]
        Famale
    }
}
