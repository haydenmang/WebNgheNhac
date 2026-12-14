USE WebNgheNhacDB;
GO

-- ========================================================
-- 1. XÓA TOÀN BỘ DỮ LIỆU CŨ VÀ ĐẶT LẠI ID TỰ TĂNG VỀ 0
-- ========================================================
DELETE FROM Playlist_Songs;
DELETE FROM Playlists;
DELETE FROM Songs;
DELETE FROM Albums;
DELETE FROM Types;
DELETE FROM Singers;
DELETE FROM Users;

DBCC CHECKIDENT ('Users', RESEED, 0);
DBCC CHECKIDENT ('Singers', RESEED, 0);
DBCC CHECKIDENT ('Types', RESEED, 0);
DBCC CHECKIDENT ('Albums', RESEED, 0);
DBCC CHECKIDENT ('Songs', RESEED, 0);
DBCC CHECKIDENT ('Playlists', RESEED, 0);
GO

-- ========================================================
-- 2. CHÈN BẢNG USERS (Mật khẩu mặc định: '123456')
-- ========================================================
INSERT INTO Users (Username, PasswordHash, FullName, Avatar, Level) VALUES
('admin', '$2a$11$DbsuoyFRtQm.ekfxyepxJevjpNO3o/Ffdqy4kk95ek286ep2Ehvzq', N'Quản Trị Viên', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb', 1),
('mck_fan', '$2a$11$DbsuoyFRtQm.ekfxyepxJevjpNO3o/Ffdqy4kk95ek286ep2Ehvzq', N'Fan Cứng 99%', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde', 0),
('obito_fan', '$2a$11$DbsuoyFRtQm.ekfxyepxJevjpNO3o/Ffdqy4kk95ek286ep2Ehvzq', N'Người Nghe Đánh Đổi', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330', 0),
('wxrdie_fan', '$2a$11$DbsuoyFRtQm.ekfxyepxJevjpNO3o/Ffdqy4kk95ek286ep2Ehvzq', N'Trapboy Wxrdie', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61', 0);
GO

-- ========================================================
-- 3. CHÈN BẢNG SINGERS (ẢNH CHUẨN SPOTIFY ARTIST)
-- ========================================================
INSERT INTO Singers (Name, Avatar, Bio) VALUES
(N'RPT MCK', 'https://i.scdn.co/image/ab6761610000e5eb6a6065f675433dde99716a7e', N'Rapper, ca sĩ, nhạc sĩ hàng đầu thuộc tổ đội Rapital, tác giả album phòng thu đình đám 99% (2023).'),
(N'Obito', 'https://i.scdn.co/image/ab6761610000e5eb1e5be0003167776bef2fc911', N'Rapper, ca sĩ tài năng xuất thân từ OTĐ, chủ nhân kiệt tác album tự sự Đánh Đổi (2023).'),
(N'Wxrdie', 'https://i.scdn.co/image/ab6761610000e5ebf7ac790a43867c10ef8a7d29', N'Rapper biểu tượng của làn sóng Trap và Melodic Rap tại Việt Nam với album THE WXRDIES.');
GO

-- ========================================================
-- 4. CHÈN BẢNG TYPES (CÁC THỂ LOẠI NHẠC PHÙ HỢP)
-- ========================================================
INSERT INTO Types (TypeName, ImageUrl) VALUES
(N'Hip-hop / Rap', 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad'),
(N'Melodic Rap', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'),
(N'R&B / Soul', 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1'),
(N'Trap', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745'),
(N'Storytelling', 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6');
GO

-- ========================================================
-- 5. CHÈN BẢNG ALBUMS (BÌA ALBUM CHUẨN TỪ SPOTIFY & APPLE MUSIC)
-- ========================================================
-- SingerId 1: RPT MCK | SingerId 2: Obito | SingerId 3: Wxrdie
INSERT INTO Albums (AlbumName, CoverUrl, SingerId) VALUES
(N'99%', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 1),
(N'Đánh Đổi', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 2),
(N'THE WXRDIES', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 3);
GO

-- ========================================================
-- 6. CHÈN BẢNG SONGS (TRỌN BỘ TRACKLIST & ẢNH BÌA CHUẨN)
-- ========================================================
-- AlbumId 1: 99% (MCK) - Bìa Album 99%
INSERT INTO Songs (Title, AudioUrl, CoverUrl, Duration, Plays, SingerId, TypeId, AlbumId) VALUES
(N'Chìm Sâu (feat. Trung Trần)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/chim-sau.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 173, 145000, 1, 3, 1),
(N'Thắt Cà Vạt', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/that-ca-vat.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 184, 89000, 1, 2, 1),
(N'Tại Vì Sao', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tai-vi-sao.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 198, 112000, 1, 3, 1),
(N'Chỉ Một Đêm Nữa Thôi (feat. tlinh)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/chi-mot-dem-nua-thoi.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 210, 168000, 1, 3, 1),
(N'Anh Đã Ổn Hơn', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/anh-da-on-hon.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 190, 96000, 1, 2, 1),
(N'Cuốn Cho Anh Một Điếu Nữa Đi', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/cuon-cho-anh.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 175, 78000, 1, 1, 1),
(N'Va Vào Giai Điệu Này', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/va-vao-giai-dieu-nay.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 182, 84000, 1, 2, 1),
(N'Badtrip', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/badtrip.mp3', 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', 168, 65000, 1, 1, 1);

-- AlbumId 2: Đánh Đổi (Obito) - Bìa Album Đánh Đổi
INSERT INTO Songs (Title, AudioUrl, CoverUrl, Duration, Plays, SingerId, TypeId, AlbumId) VALUES
(N'Đánh Đổi (feat. MCK)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/danh-doi.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 245, 128000, 2, 5, 2),
(N'Hà Nội (feat. V#)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/ha-noi.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 220, 95000, 2, 3, 2),
(N'Tell The Kids I Love Them (feat. Shiki)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tell-the-kids.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 235, 115000, 2, 2, 2),
(N'Xuất Phát Điểm', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/xuat-phat-diem.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 195, 72000, 2, 5, 2),
(N'Sài Gòn Ơi', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/sai-gon-oi.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 210, 68000, 2, 2, 2),
(N'Trốn Chạy', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tron-chay.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 205, 79000, 2, 2, 2),
(N'Biên Giới Long Bình', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/bien-gioi-long-binh.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 218, 63000, 2, 5, 2),
(N'Tự Sự', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tu-su.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', 224, 81000, 2, 2, 2);

-- AlbumId 3: THE WXRDIES (Wxrdie) - Bìa Album THE WXRDIES
INSERT INTO Songs (Title, AudioUrl, CoverUrl, Duration, Plays, SingerId, TypeId, AlbumId) VALUES
(N'TETVOVEN (feat. Andree Right Hand)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tetvoven.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 202, 105000, 3, 4, 3),
(N'Cầu Vồng Khuyết', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/cau-vong-khuyet.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 189, 92000, 3, 2, 3),
(N'Lối Đi Riêng', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/loi-di-rieng.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 195, 74000, 3, 4, 3),
(N'Nhìn (feat. 24k.Right)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/nhin.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 208, 91000, 3, 4, 3),
(N'Hard (feat. Gill)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/hard.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 190, 67000, 3, 4, 3),
(N'Mấy Em (feat. Machiot)', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/may-em.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 185, 83000, 3, 3, 3),
(N'Trọng Tâm', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/trong-tam.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 178, 71000, 3, 4, 3),
(N'Diễn Viên Tồi', 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/dien-vien-toi.mp3', 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', 215, 86000, 3, 2, 3);
GO

-- ========================================================
-- 7. CHÈN BẢNG PLAYLISTS (4 DANH SÁCH PHÁT THEO CHỦ ĐỀ)
-- ========================================================
INSERT INTO Playlists (Name, UserId) VALUES
(N'Trọn Bộ Album 99% - RPT MCK', 2),
(N'Tự Sự Đánh Đổi - Obito', 3),
(N'Trap & Drill - THE WXRDIE', 4),
(N'Vietnamese Hip-Hop Best Hits', 1);
GO

-- ========================================================
-- 8. CHÈN BẢNG PLAYLIST_SONGS (GÁN BÀI HÁT VÀO PLAYLIST)
-- ========================================================
-- Playlist 1: Toàn bộ bài hát của MCK trong 99% (từ Id 1 đến 8)
INSERT INTO Playlist_Songs (PlaylistId, SongId) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7), (1, 8);

-- Playlist 2: Toàn bộ bài hát của Obito trong Đánh Đổi (từ Id 9 đến 16)
INSERT INTO Playlist_Songs (PlaylistId, SongId) VALUES
(2, 9), (2, 10), (2, 11), (2, 12), (2, 13), (2, 14), (2, 15), (2, 16);

-- Playlist 3: Toàn bộ bài hát của Wxrdie trong THE WXRDIE (từ Id 17 đến 24)
INSERT INTO Playlist_Songs (PlaylistId, SongId) VALUES
(3, 17), (3, 18), (3, 19), (3, 20), (3, 21), (3, 22), (3, 23), (3, 24);

-- Playlist 4: Tổng hợp các bài hit đỉnh nhất của cả 3 nghệ sĩ
INSERT INTO Playlist_Songs (PlaylistId, SongId) VALUES
(4, 1),  -- Chìm Sâu
(4, 4),  -- Chỉ Một Đêm Nữa Thôi
(4, 9),  -- Đánh Đổi
(4, 11), -- Tell The Kids I Love Them
(4, 17), -- TETVOVEN
(4, 18); -- Cầu Vồng Khuyết
GO

-- ========================================================
-- 9. CHÈN DỮ LIỆU PHÂN QUYỀN RBAC (ROLES, PERMISSIONS, USERROLES, ROLEPERMISSIONS)
-- ========================================================
INSERT INTO Roles (Name, Description) VALUES
(N'Admin', N'Quản trị viên toàn quyền hệ thống'),
(N'User', N'Thành viên nghe nhạc và quản lý playlist cá nhân');

INSERT INTO Permissions (Code, Description) VALUES
(N'songs.manage', N'Thêm, sửa, xóa bài hát'),
(N'singers.manage', N'Thêm, sửa, xóa ca sĩ'),
(N'albums.manage', N'Thêm, sửa, xóa album'),
(N'types.manage', N'Thêm, sửa, xóa thể loại'),
(N'users.manage', N'Xem danh sách và xóa người dùng'),
(N'playlists.manage', N'Quản lý danh sách phát cá nhân'),
(N'profile.view', N'Xem hồ sơ và đổi mật khẩu cá nhân');

-- Admin có toàn bộ 7 quyền; User có 2 quyền (playlists.manage, profile.view)
INSERT INTO RolePermissions (RoleId, PermissionId)
SELECT r.Id, p.Id FROM Roles r CROSS JOIN Permissions p WHERE r.Name = N'Admin';

INSERT INTO RolePermissions (RoleId, PermissionId)
SELECT r.Id, p.Id FROM Roles r JOIN Permissions p ON p.Code IN (N'playlists.manage', N'profile.view') WHERE r.Name = N'User';

-- Gán Role cho 4 tài khoản mẫu
INSERT INTO UserRoles (UserId, RoleId)
SELECT u.Id, r.Id FROM Users u JOIN Roles r ON (u.Level = 1 AND r.Name = N'Admin') OR (u.Level = 0 AND r.Name = N'User');
GO

-- ========================================================
-- KIỂM TRA LẠI DỮ LIỆU SAU KHI NẠP
-- ========================================================
SELECT * FROM Users;
SELECT * FROM Singers;
SELECT * FROM Types;
SELECT * FROM Albums;
SELECT * FROM Songs;
SELECT * FROM Playlists;
SELECT * FROM Playlist_Songs;
GO
