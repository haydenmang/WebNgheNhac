# SoundWave – Website Nghe Nhạc Trực Tuyến (ASP.NET Core 8 + RBAC + CI/CD)

![CI-CD Pipeline](https://github.com/haydenmang/WebNgheNhac/actions/workflows/ci-cd.yml/badge.svg)

Dự án đồ án môn học **Website Nghe Nhạc Trực Tuyến (SoundWave)** xây dựng theo kiến trúc **Client – Server tách biệt** (ASP.NET Core 8 Web API + Single Page Application + SQL Server + Supabase Cloud Storage), áp dụng đầy đủ quy trình kỹ thuật phần mềm chuẩn: **Phân quyền RBAC (JWT + Policy)**, **Unit Test (xUnit + Moq)**, **API Integration Test (`WebApplicationFactory` + Postman)** và **CI/CD (GitHub Actions + Docker)**.

---

## 1. Kiến trúc & Công nghệ
- **Backend:** ASP.NET Core 8 Web API, Entity Framework Core, SQL Server (`WebNgheNhacDB`), Swagger OpenAPI 3.0.
- **Lưu trữ đa phương tiện:** Supabase Cloud Storage (có cơ chế fallback lưu cục bộ tại `wwwroot/uploads/`).
- **Frontend:** SPA (`HTML5 / CSS3 / Vanilla JS`) đặt tại `WebNgheNhac/wwwroot/` giúp trình phát nhạc chạy liên tục không bị gián đoạn khi chuyển trang.
- **Bảo mật & Phân quyền RBAC:**
  - Mật khẩu mã hóa một chiều bằng **BCrypt** (`BCrypt.Net-Next`).
  - CSDL RBAC chuẩn **5 bảng**: `Users` ↔ `UserRoles` ↔ `Roles` ↔ `RolePermissions` ↔ `Permissions`.
  - Xác thực bằng **JWT Bearer Token** + **Policy-based Authorization** (`PermissionHandler`) + **Row-level Security** cho Playlist và Hồ sơ cá nhân.

## 2. Cấu trúc Solution
```text
WebNgheNhac/
├── .github/workflows/ci-cd.yml          # Pipeline CI/CD GitHub Actions
├── Dockerfile                           # Multi-stage Docker build cho .NET 8
├── docker-compose.yml                   # Cấu hình chạy container cục bộ
├── postman/                             # Bộ Postman Collection & Environment
├── WebNgheNhac/                         # Project chính (Web API + SPA wwwroot)
├── WebNgheNhac.Tests/                   # Unit Test (xUnit + Moq + Code Coverage)
└── WebNgheNhac.IntegrationTests/        # API Integration Test (WebApplicationFactory)
```

## 3. Hướng dẫn chạy & kiểm thử cục bộ
### Khởi chạy ứng dụng
```bash
dotnet run --project WebNgheNhac/WebNgheNhac.csproj
```
- Giao diện Web: `https://localhost:44350/`
- Tài liệu API Swagger UI: `https://localhost:44350/swagger`

### Chạy toàn bộ Unit Test & API Integration Test + Code Coverage
```bash
dotnet test WebNgheNhac.sln --configuration Release --verbosity normal --collect:"XPlat Code Coverage"
```

### Chạy kiểm thử API trên Postman
1. Import 2 file trong thư mục `postman/` (`WebNgheNhac.postman_collection.json` và `WebNgheNhac.postman_environment.json`).
2. Chọn Environment **WebNgheNhac - Local** và bấm **Run Collection**.

## 4. Quy trình CI/CD (GitHub Actions)
- **Job `ci-test` (CI):** Tự động chạy trên mọi `push` và `pull_request` vào `master`: Restore → Build Release → Chạy toàn bộ 28 test (Unit Test + Integration Test) → Upload báo cáo `coverage.cobertura.xml`.
- **Job `cd-package` (CD):** Chỉ chạy khi `ci-test` **PASS** (`needs: ci-test`) trên nhánh `master`: chạy `dotnet publish`, lưu Release Artifact và build kiểm chứng Docker Image từ `Dockerfile`.
