using System.ComponentModel.DataAnnotations;

namespace Cidral.MultiSearch.Api.Models
{
    public class Material
    {
        [Key]
        public string MaterialID { get; set; } = string.Empty;
        public string MaterialName { get; set; } = string.Empty;
    }
}