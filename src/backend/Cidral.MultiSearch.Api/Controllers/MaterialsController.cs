using Cidral.MultiSearch.Api.Data;
using Cidral.MultiSearch.Api.DTOs;
using Cidral.MultiSearch.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Cidral.MultiSearch.Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class MaterialsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MaterialsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateMaterialDto dto)
        {
            // Validação básica de campos obrigatórios
            if (string.IsNullOrWhiteSpace(dto.MaterialID) || string.IsNullOrWhiteSpace(dto.MaterialName))
            {
                return BadRequest("MaterialID e MaterialName são obrigatórios.");
            }

            // Verifica conflito de Chave Primária
            var exists = await _context.Materials.AnyAsync(m => m.MaterialID == dto.MaterialID);
            if (exists)
            {
                return Conflict($"Já existe um produto com o ID '{dto.MaterialID}'.");
            }

            // Mapeamento DTO -> Model
            var material = new Material
            {
                MaterialID = dto.MaterialID,
                MaterialName = dto.MaterialName
            };

            // Persistência
            _context.Materials.Add(material);
            await _context.SaveChangesAsync();

            // Retorna 201 Created
            return CreatedAtAction(nameof(Create), new { id = material.MaterialID }, material);
        }
    }
}