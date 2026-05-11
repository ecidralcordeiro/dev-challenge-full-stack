using System.ComponentModel.DataAnnotations;

namespace Cidral.MultiSearch.Api.Models
{
    public class Equipment
    {
        [Key]
        public string EquipmentID { get; set; } = string.Empty;
        public string EquipmentName { get; set; } = string.Empty;
    }
}