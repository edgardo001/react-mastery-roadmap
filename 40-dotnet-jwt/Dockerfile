# ==== Stage 1: Build React frontend ====
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ==== Stage 2: Build .NET backend ====
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS backend-build
WORKDIR /app
COPY DotnetAuth/*.csproj ./DotnetAuth/
RUN dotnet restore DotnetAuth/DotnetAuth.csproj
COPY DotnetAuth/ ./DotnetAuth/
COPY --from=frontend-build /app/frontend/dist ./DotnetAuth/wwwroot
RUN dotnet publish DotnetAuth/DotnetAuth.csproj -c Release -o /publish

# ==== Stage 3: Runtime ====
FROM mcr.microsoft.com/dotnet/aspnet:10.0-alpine
WORKDIR /app
COPY --from=backend-build /publish .
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
ENV Jwt__Secret=clave-super-secreta-docker-dotnet-2026
ENTRYPOINT ["dotnet", "DotnetAuth.dll"]
