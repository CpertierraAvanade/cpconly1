using FormaOnly.API.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

const string AngularDevCorsPolicy = "AngularDevClient";



builder.Services.AddCors(options =>
{
    options.AddPolicy(AngularDevCorsPolicy, policy =>
    {
        policy
            .WithOrigins("http://localhost:4200",
                  "http://localhost:4201",
                  "http://127.0.0.1:4201")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// HttpClient se usa para descargar el binario final que ONLYOFFICE publica en el callback.
builder.Services.AddHttpClient();

// Este servicio mantiene el catalogo JSON, las versiones, el historico y la papelera.
builder.Services.AddSingleton<DocumentCatalogService>();




var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors(AngularDevCorsPolicy);

app.UseAuthorization();

app.MapControllers();

await app.RunAsync();
