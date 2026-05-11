using Cidral.MultiSearch.Api.Data;
using Cidral.MultiSearch.Api.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Cidral.MultiSearch.Api.Services
{
    public class SearchService : ISearchService
    {
        private readonly AppDbContext _context;

        public SearchService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<SearchResultDto>> SearchAsync(string searchTerm)
        {
            var results = new List<SearchResultDto>();
            
            // Se a busca for vazia, retorna a lista vazia imediatamente (Fail-fast)
            if (string.IsNullOrWhiteSpace(searchTerm))
                return results;

            var term = searchTerm.ToLower();

            //Busca em Equipamentos
            var equipments = await _context.Equipments
                .Where(e => e.EquipmentName.ToLower().Contains(term) || e.EquipmentID.ToLower().Contains(term))
                .Select(e => new SearchResultDto
                {
                    Id = e.EquipmentID,
                    Category = "Equipamento",
                    Title = e.EquipmentName,
                    Details = $"ID: {e.EquipmentID}"
                }).ToListAsync();
            results.AddRange(equipments);

            //Busca em Materiais
            var materials = await _context.Materials
                .Where(m => m.MaterialName.ToLower().Contains(term) || m.MaterialID.ToLower().Contains(term))
                .Select(m => new SearchResultDto
                {
                    Id = m.MaterialID,
                    Category = "Material",
                    Title = m.MaterialName,
                    Details = $"ID: {m.MaterialID}"
                }).ToListAsync();
            results.AddRange(materials);

            //Busca em Mão de Obra
            var workforces = await _context.Workforces
                .Where(w => w.Name.ToLower().Contains(term) || w.Shift.ToLower().Contains(term))
                .Select(w => new SearchResultDto
                {
                    Id = w.WorkforceID.ToString(),
                    Category = "Mão de Obra",
                    Title = w.Name,
                    Details = $"Turno: {w.Shift}"
                }).ToListAsync();
            results.AddRange(workforces);

            //Busca em Ordens de Compra
            var purchaseOrders = await _context.PurchaseOrders
                .Where(p => p.MaterialName.ToLower().Contains(term) || p.Supplier.ToLower().Contains(term))
                .Select(p => new SearchResultDto
                {
                    Id = p.PurchaseOrderID.ToString(),
                    Category = "Ordem de Compra",
                    Title = p.MaterialName,
                    Details = $"Fornecedor: {p.Supplier} | Custo: R$ {p.TotalCost:F2}"
                }).ToListAsync();
            results.AddRange(purchaseOrders);

            //Busca em Ordens de Venda
            var salesOrders = await _context.SalesOrders
                .Where(s => s.MaterialName.ToLower().Contains(term) || s.Customer.ToLower().Contains(term))
                .Select(s => new SearchResultDto
                {
                    Id = s.SalesOrderID.ToString(),
                    Category = "Ordem de Venda",
                    Title = s.MaterialName,
                    Details = $"Cliente: {s.Customer} | Valor: R$ {s.TotalValue:F2}"
                }).ToListAsync();
            results.AddRange(salesOrders);

            return results;
        }
    }
}