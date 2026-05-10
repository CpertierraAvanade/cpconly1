# Definitivo

Proyecto base full stack con backend en ASP.NET Core Web API sobre .NET 8 y frontend en Angular 19 usando NgModules y sin signals.

## Estructura

- `backend`: API ASP.NET Core.
- `frontend`: aplicación Angular 19.

## Requisitos

- SDK de .NET 8 o superior.
- Node.js 20 o superior.
- npm 10 o superior.

## Ejecutar en desarrollo

Desde la raíz del repositorio también puedes usar scripts directos:

```powershell
npm run start
```

### Backend

```powershell
Set-Location .\backend
dotnet run
```

La API queda disponible en `http://localhost:5033` y Swagger en `http://localhost:5033/swagger`.

### Frontend

```powershell
Set-Location .\frontend
npm start
```

La aplicación Angular usa un proxy de desarrollo hacia la API y queda disponible en `http://localhost:4200`.

## Comprobación rápida

- Abrir `http://localhost:4200`.
- Pulsar `Probar API`.
- Verificar que se muestran los datos devueltos por `GET /api/health`.

## Build

Desde la raíz del repositorio:

```powershell
npm run build
```

O bien por proyecto:

```powershell
Set-Location .\backend
dotnet build

Set-Location ..\frontend
npm run build
```
