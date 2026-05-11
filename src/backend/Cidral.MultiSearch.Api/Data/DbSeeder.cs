using System.Text.Json;
using Cidral.MultiSearch.Api.Models;

namespace Cidral.MultiSearch.Api.Data
{
    public static class DbSeeder
    {
        public static void Seed(AppDbContext context)
        {
            // Configuração para garantir que a leitura ignore diferenças de maiúsculas/minúsculas
            var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
            var basePath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "SeedFiles");

            //Tabelas Materials, Equipments, Workforces, PurchaseOrders e SalesOrders
            if (!context.Materials.Any())
            {
                var jsonPath = Path.Combine(basePath, "materials.json"); 
                if (File.Exists(jsonPath))
                {
                    var json = File.ReadAllText(jsonPath);
                    var items = JsonSerializer.Deserialize<List<Material>>(json, options);
                    if (items != null)
                    {
                        context.Materials.AddRange(items);
                    }
                }
            }
            if (!context.Equipments.Any())
            {
                var jsonPath = Path.Combine(basePath, "equipments.json"); 
                if (File.Exists(jsonPath))
                {
                    var json = File.ReadAllText(jsonPath);
                    var items = JsonSerializer.Deserialize<List<Equipment>>(json, options);
                    if (items != null)
                    {
                        context.Equipments.AddRange(items);
                    }
                }
            }
            if (!context.Workforces.Any())
            {
                var jsonPath = Path.Combine(basePath, "workforce.json");
                if (File.Exists(jsonPath))
                {
                    var json = File.ReadAllText(jsonPath);
                    var items = JsonSerializer.Deserialize<List<Workforce>>(json, options);
                    if (items != null)
                    {
                        context.Workforces.AddRange(items);
                    }
                }
            }
            if (!context.PurchaseOrders.Any())
            {
                var jsonPath = Path.Combine(basePath, "purchase_orders.json"); 
                if (File.Exists(jsonPath))
                {
                    var json = File.ReadAllText(jsonPath);
                    var items = JsonSerializer.Deserialize<List<PurchaseOrder>>(json, options);
                    if (items != null)
                    {
                        context.PurchaseOrders.AddRange(items);
                    }
                }
            }
            if (!context.SalesOrders.Any())
            {
                var jsonPath = Path.Combine(basePath, "sales_orders.json"); 
                if (File.Exists(jsonPath))
                {
                    var json = File.ReadAllText(jsonPath);
                    var items = JsonSerializer.Deserialize<List<SalesOrder>>(json, options);
                    if (items != null)
                    {
                        context.SalesOrders.AddRange(items);
                    }
                }
            }
            // Salva todas as inserções no MySQL de uma só vez
            context.SaveChanges();
        }
    }
}