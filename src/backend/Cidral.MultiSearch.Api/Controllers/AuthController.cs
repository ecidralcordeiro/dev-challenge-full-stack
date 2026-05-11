using Cidral.MultiSearch.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Cidral.MultiSearch.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginDto model)
        {
            // Validação estática. No futuro, isso pode consultar o _context.Users
            if (model.Email == "admin@multisearch.com" && model.Password == "admin123")
            {
                var token = TokenService.GenerateToken(1, model.Email);
                return Ok(new { token });
            }

            return Unauthorized(new { message = "Usuário ou senha inválidos" });
        }
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}