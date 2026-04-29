using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerTrack.Domain.Enums
{
    public enum MajorUnityType
    {
        [Display(Name = "Dobra - Peitoral")]
        ChestSkinFold,
        [Display(Name = "Dobra - Abdomen")]
        AbdomenSkinFold,
        [Display(Name = "Dobra - Coxa")]
        ThighSkinFold,
        [Display(Name = "Dobra - Triceps")]
        TricepsSkinFold,
        [Display(Name = "Dobra - Biceps")]
        BicepsSkinFold,
        [Display(Name = "Dobra - Subescapular")]
        SubscapularSkinFold,
        [Display(Name = "Dobra - Suprailíaca")]
        SuprailiacSkinFold,
        [Display(Name = "Dobra - Axilar Média")]
        MidaxillarySkinFold,
        [Display(Name = "Circunferência - Tórax")]
        Chest,
        [Display(Name = "Circunferência - Cintura")]
        Waist,
        [Display(Name = "Circunferência - Quadril")]
        Hip,
        [Display(Name = "Circunferência - Biceps Direito")]
        RightBiceps,
        [Display(Name = "Circunferência - Biceps Esquerdo")]
        LeftBiceps,
        [Display(Name = "Circunferência - Coxa Direita")]
        RightThigh,
        [Display(Name = "Circunferência - Coxa Esquerda")]
        LeftThigh,
        [Display(Name = "Circunferência - Panturrilha Direita")]
        RightCalf,
        [Display(Name = "Circunferência - Panturrilha Esquerda")]
        LeftCalf
    }
}
