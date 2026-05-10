using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

public sealed record HealthStatusResponse(
    string Service,
    string Status,
    DateTimeOffset Timestamp,
    string Runtime);

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [ProducesResponseType<HealthStatusResponse>(StatusCodes.Status200OK)]
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new HealthStatusResponse(
            ".NET 8 Web API",
            "Online",
            DateTimeOffset.UtcNow,
            ".NET 8"));
    }
}