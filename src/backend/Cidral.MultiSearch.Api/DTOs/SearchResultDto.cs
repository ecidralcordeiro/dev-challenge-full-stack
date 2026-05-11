namespace Cidral.MultiSearch.Api.DTOs
{
    public class SearchResultDto
    {
        public string Id { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty; // "Equipamento", "Material", "Mão de Obra"
        public string Title { get; set; } = string.Empty;    // Nome principal
        public string Details { get; set; } = string.Empty;  // Informações secundárias (Fornecedor, Turno etc.)
    }
}