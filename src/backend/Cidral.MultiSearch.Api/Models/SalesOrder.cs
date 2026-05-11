using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Cidral.MultiSearch.Api.Models
{
    public class SalesOrder
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public int SalesOrderID { get; set; }
        public string DeliveryDate { get; set; } = string.Empty;
        public string Customer { get; set; } = string.Empty;
        public string MaterialID { get; set; } = string.Empty;
        public string MaterialName { get; set; } = string.Empty;
        public int Quantity { get; set; }

        [Column(TypeName = "decimal(10,2)")]
        public decimal TotalValue { get; set; }
    }
}