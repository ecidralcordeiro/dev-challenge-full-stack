using Cidral.MultiSearch.Api.DTOs;
using Cidral.MultiSearch.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Cidral.MultiSearch.Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class SearchController : ControllerBase
    {
        private readonly ISearchService _searchService;

        public SearchController(ISearchService searchService)
        {
            _searchService = searchService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SearchResultDto>>> Search([FromQuery] string q)
        {
            // Se o frontend enviar uma busca vazia, retornamos uma lista vazia com status 200 (OK)
            if (string.IsNullOrWhiteSpace(q))
            {
                return Ok(new List<SearchResultDto>());
            }

            var results = await _searchService.SearchAsync(q);
            
            return Ok(results);
        }
    }
}