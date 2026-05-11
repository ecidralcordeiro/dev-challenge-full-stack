using Cidral.MultiSearch.Api.DTOs;

namespace Cidral.MultiSearch.Api.Services
{
    public interface ISearchService
    {
        Task<IEnumerable<SearchResultDto>> SearchAsync(string searchTerm);
    }
}