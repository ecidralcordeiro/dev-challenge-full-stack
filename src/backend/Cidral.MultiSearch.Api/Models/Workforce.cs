using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace Cidral.MultiSearch.Api.Models
{
    public class Workforce
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public int WorkforceID { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Shift { get; set; } = string.Empty;
    }
}