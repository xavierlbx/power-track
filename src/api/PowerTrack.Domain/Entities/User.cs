using Microsoft.AspNetCore.Identity;
using PowerTrack.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Entities
{
    public class User : IdentityUser<int>
    {
        public string Name { get; set; }

        public DateTime Birthday { get; set; }

        public string? Media { get; set; }

        public decimal? Weight { get; set; }

        public decimal? Height { get; set; }

        public GenderType Gender { get; set; }

        public int CreatedBy { get; set; }

        public DateTime CreatedAt { get; set; }

        public int UpdatedBy { get; set; }

        public DateTime UpddatedAt { get; set; }
    }
}
