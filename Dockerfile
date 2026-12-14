# Stage 1: Build & Publish ứng dụng ASP.NET Core 8
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Sao chép file csproj và khôi phục các gói NuGet (tận dụng Docker layer cache)
COPY WebNgheNhac/WebNgheNhac.csproj WebNgheNhac/
RUN dotnet restore WebNgheNhac/WebNgheNhac.csproj

# Sao chép toàn bộ mã nguồn và đóng gói bản Release
COPY WebNgheNhac/ WebNgheNhac/
WORKDIR /src/WebNgheNhac
RUN dotnet publish WebNgheNhac.csproj -c Release -o /app/publish /p:UseAppHost=false

# Stage 2: Runtime image nhẹ cho môi trường chạy thật
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "WebNgheNhac.dll"]
