/* ==========================================================================
   SoundWave – Web Music Online (ASP.NET Core .NET 8 + SQL Server + Supabase)
   Full Functional Client Application
   ========================================================================== */

// ── 0. SEED DATASET (ĐỒNG BỘ 100% VỚI Insert_Hiphop_Data.sql) ──
const SEED_DATA = {
  users: [
    { id: 1, username: 'admin', fullName: 'Quản Trị Viên', level: 1, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb' },
    { id: 2, username: 'mck_fan', fullName: 'Fan Cứng 99%', level: 0, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde' },
    { id: 3, username: 'obito_fan', fullName: 'Người Nghe Đánh Đổi', level: 0, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330' },
    { id: 4, username: 'wxrdie_fan', fullName: 'Trapboy Wxrdie', level: 0, avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61' }
  ],
  singers: [
    { id: 1, name: 'RPT MCK', avatar: 'https://i.scdn.co/image/ab6761610000e5eb6a6065f675433dde99716a7e', bio: 'Rapper, ca sĩ, nhạc sĩ hàng đầu thuộc tổ đội Rapital, tác giả album phòng thu đình đám 99% (2023).' },
    { id: 2, name: 'Obito', avatar: 'https://i.scdn.co/image/ab6761610000e5eb1e5be0003167776bef2fc911', bio: 'Rapper, ca sĩ tài năng xuất thân từ OTĐ, chủ nhân kiệt tác album tự sự Đánh Đổi (2023).' },
    { id: 3, name: 'Wxrdie', avatar: 'https://i.scdn.co/image/ab6761610000e5ebf7ac790a43867c10ef8a7d29', bio: 'Rapper biểu tượng của làn sóng Trap và Melodic Rap tại Việt Nam với album THE WXRDIES.' }
  ],
  types: [
    { id: 1, typeName: 'Hip-hop / Rap', imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad' },
    { id: 2, typeName: 'Melodic Rap', imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4' },
    { id: 3, typeName: 'R&B / Soul', imageUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1' },
    { id: 4, typeName: 'Trap', imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745' },
    { id: 5, typeName: 'Storytelling', imageUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6' }
  ],
  albums: [
    { id: 1, albumName: '99%', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', singerId: 1, singerName: 'RPT MCK', createdAt: '2023-03-02' },
    { id: 2, albumName: 'Đánh Đổi', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', singerId: 2, singerName: 'Obito', createdAt: '2023-10-10' },
    { id: 3, albumName: 'THE WXRDIES', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', singerId: 3, singerName: 'Wxrdie', createdAt: '2024-01-20' }
  ],
  songs: [
    // Album 99% - MCK
    { id: 1, title: 'Chìm Sâu (feat. Trung Trần)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/chim-sau.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 173, plays: 145000, singerId: 1, singerName: 'RPT MCK', typeId: 3, typeName: 'R&B / Soul', albumId: 1, albumName: '99%' },
    { id: 2, title: 'Thắt Cà Vạt', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/that-ca-vat.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 184, plays: 89000, singerId: 1, singerName: 'RPT MCK', typeId: 2, typeName: 'Melodic Rap', albumId: 1, albumName: '99%' },
    { id: 3, title: 'Tại Vì Sao', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tai-vi-sao.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 198, plays: 112000, singerId: 1, singerName: 'RPT MCK', typeId: 3, typeName: 'R&B / Soul', albumId: 1, albumName: '99%' },
    { id: 4, title: 'Chỉ Một Đêm Nữa Thôi (feat. tlinh)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/chi-mot-dem-nua-thoi.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 210, plays: 168000, singerId: 1, singerName: 'RPT MCK', typeId: 3, typeName: 'R&B / Soul', albumId: 1, albumName: '99%' },
    { id: 5, title: 'Anh Đã Ổn Hơn', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/anh-da-on-hon.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 190, plays: 96000, singerId: 1, singerName: 'RPT MCK', typeId: 2, typeName: 'Melodic Rap', albumId: 1, albumName: '99%' },
    { id: 6, title: 'Cuốn Cho Anh Một Điếu Nữa Đi', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/cuon-cho-anh.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 175, plays: 78000, singerId: 1, singerName: 'RPT MCK', typeId: 1, typeName: 'Hip-hop / Rap', albumId: 1, albumName: '99%' },
    { id: 7, title: 'Va Vào Giai Điệu Này', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/va-vao-giai-dieu-nay.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 182, plays: 84000, singerId: 1, singerName: 'RPT MCK', typeId: 2, typeName: 'Melodic Rap', albumId: 1, albumName: '99%' },
    { id: 8, title: 'Badtrip', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/badtrip.mp3', coverUrl: 'https://i.scdn.co/image/ab67616d0000b273b315e8bb7ef5e57e9a25bb0f', duration: 168, plays: 65000, singerId: 1, singerName: 'RPT MCK', typeId: 1, typeName: 'Hip-hop / Rap', albumId: 1, albumName: '99%' },

    // Album Đánh Đổi - Obito
    { id: 9, title: 'Đánh Đổi (feat. MCK)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/danh-doi.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 245, plays: 128000, singerId: 2, singerName: 'Obito', typeId: 5, typeName: 'Storytelling', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 10, title: 'Hà Nội (feat. V#)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/ha-noi.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 220, plays: 95000, singerId: 2, singerName: 'Obito', typeId: 3, typeName: 'R&B / Soul', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 11, title: 'Tell The Kids I Love Them (feat. Shiki)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tell-the-kids.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 235, plays: 115000, singerId: 2, singerName: 'Obito', typeId: 2, typeName: 'Melodic Rap', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 12, title: 'Xuất Phát Điểm', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/xuat-phat-diem.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 195, plays: 72000, singerId: 2, singerName: 'Obito', typeId: 5, typeName: 'Storytelling', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 13, title: 'Sài Gòn Ơi', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/sai-gon-oi.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 210, plays: 68000, singerId: 2, singerName: 'Obito', typeId: 2, typeName: 'Melodic Rap', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 14, title: 'Trốn Chạy', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tron-chay.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 205, plays: 79000, singerId: 2, singerName: 'Obito', typeId: 2, typeName: 'Melodic Rap', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 15, title: 'Biên Giới Long Bình', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/bien-gioi-long-binh.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 218, plays: 63000, singerId: 2, singerName: 'Obito', typeId: 5, typeName: 'Storytelling', albumId: 2, albumName: 'Đánh Đổi' },
    { id: 16, title: 'Tự Sự', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tu-su.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/93/2e/79/932e7998-e79d-e8dd-76c4-4594c70cc8b4/1200220247707.jpg/600x600bb.jpg', duration: 224, plays: 81000, singerId: 2, singerName: 'Obito', typeId: 2, typeName: 'Melodic Rap', albumId: 2, albumName: 'Đánh Đổi' },

    // Album THE WXRDIES - Wxrdie
    { id: 17, title: 'TETVOVEN (feat. Andree Right Hand)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/tetvoven.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 202, plays: 105000, singerId: 3, singerName: 'Wxrdie', typeId: 4, typeName: 'Trap', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 18, title: 'Cầu Vồng Khuyết', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/cau-vong-khuyet.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 189, plays: 92000, singerId: 3, singerName: 'Wxrdie', typeId: 2, typeName: 'Melodic Rap', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 19, title: 'Lối Đi Riêng', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/loi-di-rieng.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 195, plays: 74000, singerId: 3, singerName: 'Wxrdie', typeId: 4, typeName: 'Trap', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 20, title: 'Nhìn (feat. 24k.Right)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/nhin.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 208, plays: 91000, singerId: 3, singerName: 'Wxrdie', typeId: 4, typeName: 'Trap', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 21, title: 'Hard (feat. Gill)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/hard.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 190, plays: 67000, singerId: 3, singerName: 'Wxrdie', typeId: 4, typeName: 'Trap', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 22, title: 'Mấy Em (feat. Machiot)', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/may-em.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 185, plays: 83000, singerId: 3, singerName: 'Wxrdie', typeId: 3, typeName: 'R&B / Soul', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 23, title: 'Trọng Tâm', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/trong-tam.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 178, plays: 71000, singerId: 3, singerName: 'Wxrdie', typeId: 4, typeName: 'Trap', albumId: 3, albumName: 'THE WXRDIES' },
    { id: 24, title: 'Diễn Viên Tồi', audioUrl: 'https://ffdpiyxbjyowlfhbingm.supabase.co/storage/v1/object/public/songs/dien-vien-toi.mp3', coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/42/e8/b842e8ab-846e-e6df-9c43-46272f06ebbd/24UM1IM23155.rgb.jpg/600x600bb.jpg', duration: 215, plays: 86000, singerId: 3, singerName: 'Wxrdie', typeId: 2, typeName: 'Melodic Rap', albumId: 3, albumName: 'THE WXRDIES' }
  ],
  playlists: [
    { id: 1, name: 'Trọn Bộ Album 99% - RPT MCK', userId: 2, songIds: [1, 2, 3, 4, 5, 6, 7, 8] },
    { id: 2, name: 'Tự Sự Đánh Đổi - Obito', userId: 3, songIds: [9, 10, 11, 12, 13, 14, 15, 16] },
    { id: 3, name: 'Trap & Drill - THE WXRDIE', userId: 4, songIds: [17, 18, 19, 20, 21, 22, 23, 24] },
    { id: 4, name: 'Vietnamese Hip-Hop Best Hits', userId: 1, songIds: [1, 4, 9, 11, 17, 18] }
  ]
};

// ── 1. GLOBAL STATE ──
function loadFavoritesForUser(user) {
  if (!user || !user.id) return [];
  try {
    const raw = localStorage.getItem(`sw_favorites_user_${user.id}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveFavoritesForUser(user, favs) {
  if (!user || !user.id) return;
  localStorage.setItem(`sw_favorites_user_${user.id}`, JSON.stringify(favs || []));
}

const initialSavedUser = JSON.parse(localStorage.getItem('sw_user') || 'null');

let state = {
  songs: [...SEED_DATA.songs],
  singers: [...SEED_DATA.singers],
  albums: [...SEED_DATA.albums],
  types: [...SEED_DATA.types],
  playlists: [...SEED_DATA.playlists],
  users: [...SEED_DATA.users],
  favorites: loadFavoritesForUser(initialSavedUser),
  currentUser: initialSavedUser,
  currentSong: null,
  isPlaying: false,
  isShuffle: false,
  isRepeat: false,
  currentPlaylistQueue: [],
  currentSongIndex: -1,
  currentPage: 1,
  pageSize: 10,
  apiConnected: false
};

// Base API URL (relative to host)
const API_BASE = '/api';

// ── 2. PARTICLE BACKGROUND CANVAS ──
(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  const COLORS = ['#155BC9', '#04FF24', '#1e72e8', '#00cc1a'];

  function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
  function mkPt() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      dx: (Math.random() - .5) * .35, dy: (Math.random() - .5) * .35,
      col: COLORS[Math.random() * COLORS.length | 0],
      a: Math.random() * .4 + .1
    };
  }
  function line(a, b) {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > 120) return;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `rgba(21,91,201,${.07 * (1 - d / 120)})`;
    ctx.lineWidth = .6; ctx.stroke();
  }
  function loop() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.col; ctx.globalAlpha = p.a; ctx.fill(); ctx.globalAlpha = 1;
      for (let j = i + 1; j < pts.length; j++) line(p, pts[j]);
    });
    requestAnimationFrame(loop);
  }
  window.addEventListener('resize', resize);
  resize(); pts = Array.from({ length: 80 }, mkPt); loop();
})();

// ── 3. TOAST NOTIFICATIONS & ERROR HANDLING ──
let lastNetworkWarnTime = 0;

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const isErr = type === 'error' || type === true;
  const isWarn = type === 'warning';

  let typeClass = '';
  let icon = '✨';
  if (isErr) {
    typeClass = 'error';
    icon = '⚠️';
  } else if (isWarn) {
    typeClass = 'warning';
    icon = '⚠️';
  }

  let displayMessage = message;
  if (typeof message === 'object' && message !== null) {
    if (message.errors) {
      if (typeof message.errors === 'object') {
        displayMessage = Object.values(message.errors).flat().join(', ');
      } else {
        displayMessage = String(message.errors);
      }
    } else if (message.message) {
      displayMessage = message.message;
    } else if (message.title) {
      displayMessage = message.title;
    } else {
      displayMessage = JSON.stringify(message);
    }
  }

  const toast = document.createElement('div');
  toast.className = `toast-msg ${typeClass}`.trim();
  toast.innerHTML = `
    <span>${icon}</span>
    <span>${displayMessage}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Global safeFetch helper wrapping fetch() with automatic JWT Bearer token & error handling
async function safeFetch(url, options = {}) {
  try {
    const token = localStorage.getItem('sw_token');
    const mergedHeaders = { ...(options.headers || {}) };
    if (token && !mergedHeaders['Authorization']) {
      mergedHeaders['Authorization'] = `Bearer ${token}`;
    }
    const res = await fetch(url, { ...options, headers: mergedHeaders });
    if (!res.ok) {
      if (res.status === 400) {
        let errData = null;
        try {
          errData = await res.clone().json();
        } catch (_) {}
        if (errData && (errData.errors || errData.message)) {
          showToast(errData.errors || errData.message, 'error');
        } else {
          showToast('Yêu cầu không hợp lệ (400)', 'error');
        }
      } else if (res.status === 403) {
        showToast('Bạn không có quyền thực hiện thao tác này (403 Forbidden)', 'error');
      } else if (res.status >= 500) {
        showToast('Lỗi hệ thống, vui lòng thử lại', 'error');
      }
    }
    return res;
  } catch (netErr) {
    const now = Date.now();
    if (now - lastNetworkWarnTime > 3000) {
      showToast('Không thể kết nối server, dùng dữ liệu offline', 'warning');
      lastNetworkWarnTime = now;
    }
    throw netErr;
  }
}

// ── SKELETON LOADING HELPER ──
function showSkeleton(containerId, type, count = 4) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const className = type === 'card' ? 'skeleton skeleton-card' : 'skeleton skeleton-row';
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `<div class="${className}"></div>`;
  }
  container.innerHTML = html;
}

// ── 4. PAGE ROUTER ──
const router = (function () {
  const pages = document.querySelectorAll('.page');
  const navItems = document.querySelectorAll('.nav-item[data-page]');
  let current = 'home';
  let historyStack = ['home'];
  let historyIdx = 0;

  function go(pageId, pushHist = true) {
    // Check admin gate
    if (pageId === 'admin') {
      const isAdmin = state.currentUser && state.currentUser.level === 1;
      if (!isAdmin) {
        showToast('Chỉ Quản trị viên (Level 1) mới có quyền truy cập trang Quản trị!', true);
        openAuthModal('login', true);
        return;
      }
      document.body.classList.add('admin-mode');
      renderAdminDashboard();
      switchAdminSection('dashboard');
      return;
    }

    if (pageId === current) return;

    if (pageId === 'library') {
      showLibraryList();
    }

    if (pageId === 'favorites') {
      renderFavoritesPage();
    }

    const oldPage = document.getElementById('page-' + current);
    if (oldPage) {
      oldPage.classList.remove('active');
    }

    const nextPage = document.getElementById('page-' + pageId);
    if (nextPage) {
      nextPage.classList.add('active');
      const cnt = nextPage.querySelector('.content');
      if (cnt) cnt.scrollTop = 0;
    }

    navItems.forEach(el => {
      el.classList.remove('active');
      const pill = el.querySelector('.nav-active-pill');
      if (pill) pill.remove();
      if (el.dataset.page === pageId) {
        el.classList.add('active');
        const p = document.createElement('span');
        p.className = 'nav-active-pill';
        el.appendChild(p);
      }
    });

    current = pageId;

    if (pushHist) {
      historyStack = historyStack.slice(0, historyIdx + 1);
      historyStack.push(pageId);
      historyIdx++;
    }
  }

  navItems.forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      go(el.dataset.page);
    });
  });

  document.getElementById('btnBack')?.addEventListener('click', () => {
    if (historyIdx > 0) {
      historyIdx--;
      go(historyStack[historyIdx], false);
    }
  });

  document.getElementById('btnFwd')?.addEventListener('click', () => {
    if (historyIdx < historyStack.length - 1) {
      historyIdx++;
      go(historyStack[historyIdx], false);
    }
  });

  return { go, getCurrent: () => current };
})();

// Helper: Bổ sung đầy đủ albumId, albumName, singerId, typeId cho bài hát trả về từ GET /api/songs
function enrichSongMetadata(rawSong) {
  const id = rawSong.id ?? rawSong.Id;
  const title = rawSong.title ?? rawSong.Title ?? '';
  const seedMatch = SEED_DATA.songs.find(s => s.id === id || s.title.toLowerCase() === title.toLowerCase());
  const coverUrl = rawSong.coverUrl ?? rawSong.CoverUrl ?? seedMatch?.coverUrl ?? '';
  const singerName = rawSong.singerName ?? rawSong.SingerName ?? seedMatch?.singerName ?? 'Chưa rõ';
  const typeName = rawSong.typeName ?? rawSong.TypeName ?? seedMatch?.typeName ?? 'Hip-hop / Rap';

  // Tìm album khớp theo albumId, hoặc theo coverUrl / singerName, hoặc từ SEED_DATA
  let albumId = rawSong.albumId ?? rawSong.AlbumId ?? seedMatch?.albumId ?? null;
  let albumObj = albumId ? state.albums.find(a => (a.id ?? a.Id) === albumId) : null;
  if (!albumObj && coverUrl) {
    albumObj = state.albums.find(a => (a.coverUrl ?? a.CoverUrl) === coverUrl);
    if (albumObj) albumId = albumObj.id ?? albumObj.Id;
  }
  const albumName = rawSong.albumName ?? rawSong.AlbumName ?? albumObj?.albumName ?? albumObj?.AlbumName ?? seedMatch?.albumName ?? null;

  return {
    ...seedMatch,
    ...rawSong,
    id,
    title,
    audioUrl: rawSong.audioUrl ?? rawSong.AudioUrl ?? seedMatch?.audioUrl ?? '',
    coverUrl,
    duration: rawSong.duration ?? rawSong.Duration ?? seedMatch?.duration ?? 180,
    plays: rawSong.plays ?? rawSong.Plays ?? seedMatch?.plays ?? 0,
    singerName,
    typeName,
    albumId,
    albumName
  };
}

// ── 5. DATA HYDRATION & API INTEGRATION ──
async function loadInitialData() {
  // 1. Show skeleton placeholders before fetching
  showSkeleton('homeGenresGrid', 'card', 5);
  showSkeleton('homeAlbumsGrid', 'card', 3);
  showSkeleton('homeTracksContainer', 'row', state.pageSize || 10);
  showSkeleton('homeArtistsGrid', 'card', 3);

  try {
    // 1. Fetch Singers from SingersController (/api/singers)
    const resSingers = await safeFetch(`${API_BASE}/singers`);
    if (resSingers && resSingers.ok) {
      state.apiConnected = true;
      const data = await resSingers.json();
      if (Array.isArray(data) && data.length > 0) state.singers = data;
    }
  } catch (e) { }

  try {
    // 2. Fetch Albums from AlbumsController (/api/albums)
    const resAlbums = await safeFetch(`${API_BASE}/albums`);
    if (resAlbums && resAlbums.ok) {
      state.apiConnected = true;
      const data = await resAlbums.json();
      if (Array.isArray(data) && data.length > 0) state.albums = data;
    }
  } catch (e) { }

  try {
    // 3. Fetch Types from TypesController (/api/types)
    const resTypes = await safeFetch(`${API_BASE}/types`);
    if (resTypes && resTypes.ok) {
      state.apiConnected = true;
      const data = await resTypes.json();
      if (Array.isArray(data) && data.length > 0) state.types = data;
    }
  } catch (e) { }

  try {
    // 4. Fetch Songs from SongsController (/api/songs?page=1&pageSize=50)
    const resSongs = await safeFetch(`${API_BASE}/songs?page=1&pageSize=50`);
    if (resSongs && resSongs.ok) {
      state.apiConnected = true;
      const data = await resSongs.json();
      let rawSongs = [];
      if (Array.isArray(data) && data.length > 0) {
        rawSongs = data;
      } else if (data && data.data && Array.isArray(data.data) && data.data.length > 0) {
        rawSongs = data.data;
      }
      if (rawSongs.length > 0) {
        state.songs = rawSongs.map(enrichSongMetadata);
      }
    }
  } catch (e) {
    state.apiConnected = false;
    console.log('Backend API /songs not reachable yet, using seeded Hip-Hop songs.');
  }

  // 5. Nếu đã đăng nhập sẵn từ phiên trước, nạp dữ liệu theo quyền từ Controller
  if (state.currentUser) {
    if (state.currentUser.level === 1) {
      await loadAdminDataFromApi();
    } else {
      await loadUserPlaylistsFromApi(state.currentUser.id);
    }
  }

  // Set default current playlist queue
  state.currentPlaylistQueue = [...state.songs];

  // Render UI sections (clears skeletons)
  renderHomeGenres();
  renderHomeAlbums();
  renderHomeTracks(state.songs, state.currentPage);
  renderHomeArtists();
  renderSidebarPlaylists();
  renderSearchAll();
  updateUserUI();

  // Populate Add Song modal selects
  populateSongFormSelects();

  // Set hero play first song
  if (state.songs.length > 0) {
    setPlayerSong(state.songs[0], false);
  }
}

// ── 6. UI RENDERING FUNCTIONS ──

// A. Home: Genres / Types
function renderHomeGenres() {
  const container = document.getElementById('homeGenresGrid');
  if (!container) return;
  container.innerHTML = state.types.map(t => `
    <div class="cat-card" style="cursor:pointer" onclick="filterByGenre('${t.typeName}')">
      <div class="cat-bg" style="background-image:url('${t.imageUrl || 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad'}'); background-size:cover; background-position:center; filter:brightness(0.6)"></div>
      <div class="cat-content" style="position:relative; z-index:2; padding:20px">
        <h3 style="font-size:18px; font-weight:800; color:#fff">${t.typeName}</h3>
        <span style="font-size:12px; color:var(--green)">Khám phá dòng nhạc →</span>
      </div>
    </div>
  `).join('');
}

// B. Home: Albums
function renderHomeAlbums() {
  const statAlb = document.getElementById('statAlbumsCount');
  if (statAlb) statAlb.textContent = state.albums.length;
  const container = document.getElementById('homeAlbumsGrid');
  if (!container) return;
  container.innerHTML = state.albums.map(a => {
    const aid = a.id ?? a.Id;
    const aname = a.albumName ?? a.AlbumName ?? 'Album';
    const acover = a.coverUrl ?? a.CoverUrl ?? 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';
    const asinger = a.singerName ?? a.SingerName ?? 'Nhiều nghệ sĩ';
    const songCount = a.totalSongs ?? a.TotalSongs ?? state.songs.filter(s => s.albumId === aid).length ?? 8;
    return `
      <div class="album-card" style="cursor:pointer" onclick="openAlbumDetail(${aid}, false)">
        <div class="ac-cover" style="position:relative; border-radius:12px; overflow:hidden; aspect-ratio:1">
          <img src="${acover}" alt="${aname}" style="width:100%; height:100%; object-fit:cover"/>
          <div class="ac-play-overlay">
            <button class="ac-play-btn" title="Phát toàn bộ Album" onclick="event.stopPropagation(); openAlbumDetail(${aid}, true)">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>
            </button>
          </div>
        </div>
        <div class="ac-info" style="margin-top:10px">
          <h4 style="font-weight:700; font-size:15px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${aname}</h4>
          <p style="font-size:13px; color:var(--muted2)">${asinger} • <span style="color:var(--green)">${songCount} bài</span></p>
        </div>
      </div>
    `;
  }).join('');
}

// C. Home: Tracks with Pagination (renderHomeTracks & renderPagination)
function renderHomeTracks(songs = state.songs, page = state.currentPage) {
  const statSongs = document.getElementById('statSongsCount');
  if (statSongs) statSongs.textContent = `${state.songs.length}+`;
  state.currentPage = page;
  const container = document.getElementById('homeTracksContainer') || document.getElementById('homeSongsList');
  if (!container) return;
  const pageSize = state.pageSize || 10;
  const totalPages = Math.max(1, Math.ceil(songs.length / pageSize));
  if (page > totalPages) page = totalPages;
  const startIdx = (page - 1) * pageSize;
  const pagedSongs = songs.slice(startIdx, startIdx + pageSize);
  container.innerHTML = pagedSongs.map((s, idx) => createSongRowHTML(s, startIdx + idx + 1)).join('');
  renderPagination(songs.length, page, pageSize, 'homePagination');
}

function renderPagination(total, page, pageSize, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  container.className = 'pagination-container';
  container.innerHTML = `
    <button class="btn-pagination" id="btnPrevPage" ${page <= 1 ? 'disabled' : ''} onclick="changeHomePage(${page - 1})">
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      <span>Prev</span>
    </button>
    <span class="pagination-info" id="paginationInfo">Trang ${page}/${totalPages}</span>
    <button class="btn-pagination" id="btnNextPage" ${page >= totalPages ? 'disabled' : ''} onclick="changeHomePage(${page + 1})">
      <span>Next</span>
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
    </button>
  `;
}

async function changeHomePage(page) {
  if (page < 1) return;
  const totalPages = Math.max(1, Math.ceil(state.songs.length / (state.pageSize || 10)));
  if (page > totalPages) return;
  state.currentPage = page;
  renderHomeTracks(state.songs, page);
}

// Backward-compatible alias for renderHomeSongs
function renderHomeSongs() {
  renderHomeTracks(state.songs, state.currentPage);
}

// D. Home: Artists
function renderHomeArtists() {
  const container = document.getElementById('homeArtistsGrid');
  if (!container) return;
  container.innerHTML = state.singers.map(art => `
    <div class="artist-card" style="cursor:pointer; text-align:center" onclick="filterByArtist('${art.name}')">
      <div class="art-avatar-wrap" style="width:120px; height:120px; margin:0 auto 12px; border-radius:50%; overflow:hidden; border:2px solid rgba(4,255,36,0.3); box-shadow:0 10px 25px rgba(0,0,0,0.5)">
        <img src="${art.avatar}" alt="${art.name}" style="width:100%; height:100%; object-fit:cover"/>
      </div>
      <h4 style="font-weight:700; font-size:15px; color:#fff">${art.name}</h4>
      <p style="font-size:12px; color:var(--green)">Nghệ sĩ xác minh ✓</p>
    </div>
  `).join('');
}

// Helper: Create song row HTML
function createSongRowHTML(song, num, contextType = 'default') {
  const isFav = state.favorites.includes(song.id);
  const isPlayingThis = state.currentSong && state.currentSong.id === song.id && state.isPlaying;
  const isCurrent = state.currentSong && state.currentSong.id === song.id;
  const playAction = contextType === 'album'
    ? `playAlbumSongById(${song.id})`
    : (contextType === 'playlist' ? `playPlaylistSongById(${song.id})` : `playSongById(${song.id})`);

  return `
    <div class="track-row ${isCurrent ? 'is-current-playing' : ''}" id="songRow-${song.id}" data-song-row-id="${song.id}">
      <span class="tr-num">${String(num).padStart(2, '0')}</span>
      <div class="tr-cover" onclick="${playAction}" style="position:relative; width:44px; height:44px; border-radius:8px; overflow:hidden; cursor:pointer">
        <img src="${song.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'}" style="width:100%; height:100%; object-fit:cover"/>
        <div class="tr-play" style="display:${isPlayingThis ? 'none' : 'flex'}">
          <svg width="14" height="14" fill="#030407" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>
        </div>
      </div>
      <div class="tr-info" style="cursor:pointer" onclick="${playAction}">
        <p class="tr-title">${song.title}</p>
        <p class="tr-artist">${song.singerName || 'Nghệ sĩ'} • <span style="color:var(--muted2)">${song.typeName || song.albumName || ''}</span></p>
      </div>
      <div class="tr-wave ${isPlayingThis ? 'playing' : ''}"><span></span><span></span><span></span><span></span><span></span></div>
      <span class="tr-plays">${(song.plays || 0).toLocaleString()} lượt nghe</span>
      <button class="tr-like ${isFav ? 'liked' : ''}" onclick="toggleFavorite(${song.id}, event)" title="${isFav ? 'Bỏ thích' : 'Yêu thích'}">
        <svg width="15" height="15" fill="${isFav ? '#04FF24' : 'none'}" stroke="${isFav ? '#04FF24' : '#6b7280'}" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      </button>
      <span class="tr-dur">${formatDuration(song.duration || 180)}</span>
      <div style="position:relative">
        <button class="tr-more" onclick="toggleSongMenu(${song.id}, event)" title="Tùy chọn">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
        </button>
        <div class="song-menu-dropdown" id="songMenu-${song.id}">
          <div class="song-menu-item" onclick="openAddToPlaylistModal(${song.id})">➕ Thêm vào Playlist</div>
          <div class="song-menu-item" onclick="${playAction}">▶ Phát ngay</div>
        </div>
      </div>
    </div>
  `;
}

// ── 7. AUDIO STREAMING ENGINE (HTML5 AUDIO) ──
const audio = document.getElementById('audioElement');
const mainPlayBtn = document.getElementById('mainPlayBtn');
const heroPlayBtn = document.getElementById('btnHeroPlayFirst');
const vinylDisc = document.getElementById('vinyl');
const heroVinyl = document.getElementById('heroVinyl');
const playerLiveWave = document.getElementById('playerLiveWave');
const progressTrack = document.getElementById('progressTrack');
const progressFill = document.getElementById('progressFill');
const currTimeEl = document.getElementById('currTime');
const totalDurEl = document.getElementById('totalDuration');
const volTrack = document.getElementById('volTrack');
const volFill = document.getElementById('volFill');
const btnMute = document.getElementById('btnMuteToggle');

let lastVolume = 0.8;
audio.volume = 0.8;

function setPlayerSong(song, autoPlay = true) {
  state.currentSong = song;
  state.currentSongIndex = state.currentPlaylistQueue.findIndex(s => s.id === song.id);

  // Set audio source
  audio.src = song.audioUrl;
  
  // Update Player UI elements
  document.getElementById('playerSongTitle').textContent = song.title;
  document.getElementById('playerSingerName').textContent = song.singerName || 'Nghệ sĩ';
  
  const coverUrl = song.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';
  document.getElementById('vinylLabel').style.backgroundImage = `url('${coverUrl}')`;
  if (heroVinyl) {
    const center = heroVinyl.querySelector('.vinyl-center-label');
    if (center) center.style.backgroundImage = `url('${coverUrl}')`;
  }

  // Update like button state
  const isFav = state.favorites.includes(song.id);
  const playerLikeSvg = document.getElementById('playerLikeBtn')?.querySelector('svg');
  if (playerLikeSvg) {
    playerLikeSvg.setAttribute('fill', isFav ? '#04FF24' : 'none');
    playerLikeSvg.setAttribute('stroke', isFav ? '#04FF24' : '#6b7280');
  }

  totalDurEl.textContent = formatDuration(song.duration || 180);

  if (autoPlay) {
    audio.play().then(() => {
      onPlayStart();
      incrementPlayCount(song.id);
    }).catch(err => {
      console.warn('Autoplay blocked or stream pending:', err);
    });
  }
}

function onPlayStart() {
  state.isPlaying = true;
  mainPlayBtn.querySelector('.ico-play').style.display = 'none';
  mainPlayBtn.querySelector('.ico-pause').style.display = 'block';
  if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
  if (heroVinyl) heroVinyl.style.animationPlayState = 'running';
  if (playerLiveWave) playerLiveWave.classList.add('playing');
  refreshActiveSongRow();
}

function onPlayPause() {
  state.isPlaying = false;
  mainPlayBtn.querySelector('.ico-play').style.display = 'block';
  mainPlayBtn.querySelector('.ico-pause').style.display = 'none';
  if (vinylDisc) vinylDisc.style.animationPlayState = 'paused';
  if (heroVinyl) heroVinyl.style.animationPlayState = 'paused';
  if (playerLiveWave) playerLiveWave.classList.remove('playing');
  refreshActiveSongRow();
}

function togglePlay() {
  if (!state.currentSong) {
    if (state.songs.length > 0) setPlayerSong(state.songs[0], true);
    return;
  }
  if (audio.paused) {
    audio.play().then(onPlayStart).catch(e => console.log(e));
  } else {
    audio.pause();
    onPlayPause();
  }
}

mainPlayBtn?.addEventListener('click', togglePlay);
heroPlayBtn?.addEventListener('click', () => {
  if (state.songs.length > 0) {
    setPlayerSong(state.songs[0], true);
    showToast(`Đang phát: ${state.songs[0].title}`);
  }
});

function playSongById(id) {
  const song = state.songs.find(s => s.id === id);
  if (!song) return;
  setPlayerSong(song, true);
  showToast(`Đang phát: ${song.title} - ${song.singerName}`);
}

function nextSong() {
  if (state.currentPlaylistQueue.length === 0) return;
  let nextIdx = state.currentSongIndex + 1;
  if (state.isShuffle) {
    nextIdx = Math.floor(Math.random() * state.currentPlaylistQueue.length);
  } else if (nextIdx >= state.currentPlaylistQueue.length) {
    nextIdx = 0;
  }
  setPlayerSong(state.currentPlaylistQueue[nextIdx], true);
}

function prevSong() {
  if (state.currentPlaylistQueue.length === 0) return;
  let prevIdx = state.currentSongIndex - 1;
  if (prevIdx < 0) prevIdx = state.currentPlaylistQueue.length - 1;
  setPlayerSong(state.currentPlaylistQueue[prevIdx], true);
}

document.getElementById('btnNext')?.addEventListener('click', nextSong);
document.getElementById('btnPrev')?.addEventListener('click', prevSong);

// Shuffle & Repeat toggles
document.getElementById('btnShuffle')?.addEventListener('click', function () {
  state.isShuffle = !state.isShuffle;
  this.style.color = state.isShuffle ? 'var(--green)' : 'currentColor';
  showToast(state.isShuffle ? 'Bật chế độ phát ngẫu nhiên' : 'Tắt phát ngẫu nhiên');
});

document.getElementById('btnRepeat')?.addEventListener('click', function () {
  state.isRepeat = !state.isRepeat;
  this.style.color = state.isRepeat ? 'var(--green)' : 'currentColor';
  showToast(state.isRepeat ? 'Bật lặp lại bài hát' : 'Tắt lặp lại bài hát');
});

// Audio events (Đồng bộ thanh thời gian currTime và totalDuration mượt mà theo đúng Duration bài hát trong CSDL)
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = pct + '%';
  const displayDur = (state.currentSong && state.currentSong.duration) ? state.currentSong.duration : audio.duration;
  const scaledCurr = (audio.currentTime / audio.duration) * displayDur;
  currTimeEl.textContent = formatDuration(scaledCurr);
  totalDurEl.textContent = formatDuration(displayDur);
});

audio.addEventListener('ended', () => {
  if (state.isRepeat) {
    audio.currentTime = 0;
    audio.play();
  } else {
    nextSong();
  }
});

// Progress bar seeking
progressTrack?.addEventListener('click', e => {
  const rect = progressTrack.getBoundingClientRect();
  const pct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  if (audio.duration) {
    audio.currentTime = pct * audio.duration;
  }
});

// Volume control
volTrack?.addEventListener('click', e => {
  const rect = volTrack.getBoundingClientRect();
  const pct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  audio.volume = pct;
  volFill.style.width = (pct * 100) + '%';
});

btnMute?.addEventListener('click', () => {
  if (audio.volume > 0) {
    lastVolume = audio.volume;
    audio.volume = 0;
    volFill.style.width = '0%';
  } else {
    audio.volume = lastVolume || 0.8;
    volFill.style.width = (audio.volume * 100) + '%';
  }
});

// Increment play counter in backend & state
async function incrementPlayCount(songId) {
  const song = state.songs.find(s => s.id === songId);
  if (song) song.plays = (song.plays || 0) + 1;
  try {
    await safeFetch(`${API_BASE}/songs/${songId}/play`, { method: 'POST' });
  } catch (e) { }
}

function refreshActiveSongRow() {
  const curId = state.currentSong ? state.currentSong.id : null;
  document.querySelectorAll('.track-row').forEach(row => {
    const rowId = Number(row.dataset.songRowId || (row.id ? row.id.replace(/^(songRow-|plSongRow-)/, '') : 0));
    const isThis = curId !== null && rowId === curId;
    row.classList.toggle('is-current-playing', isThis);
    const wave = row.querySelector('.tr-wave');
    if (wave) wave.classList.toggle('playing', isThis && state.isPlaying);
  });
}

// ── 8. FAVORITES FEATURE ──
function updatePlayerLikeButtonUI() {
  if (!state.currentSong) return;
  const isFav = state.favorites.includes(state.currentSong.id);
  const playerLikeSvg = document.getElementById('playerLikeBtn')?.querySelector('svg');
  if (playerLikeSvg) {
    playerLikeSvg.setAttribute('fill', isFav ? '#04FF24' : 'none');
    playerLikeSvg.setAttribute('stroke', isFav ? '#04FF24' : '#6b7280');
  }
}

function syncCurrentUserFavorites() {
  state.favorites = loadFavoritesForUser(state.currentUser);
  updatePlayerLikeButtonUI();
  renderHomeSongs();
  renderSearchAll();
  if (router.getCurrent() === 'favorites') renderFavoritesPage();
}

function toggleFavorite(songId, event) {
  if (event) event.stopPropagation();
  if (!state.currentUser) {
    showToast('🔒 Vui lòng đăng nhập để lưu bài hát yêu thích!', true);
    openAuthModal('login');
    return;
  }
  const idx = state.favorites.indexOf(songId);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast('Đã xóa khỏi bài hát yêu thích');
  } else {
    state.favorites.push(songId);
    showToast('Đã thêm vào bài hát yêu thích ❤️');
  }
  saveFavoritesForUser(state.currentUser, state.favorites);
  updatePlayerLikeButtonUI();
  renderHomeSongs();
  renderSearchAll();
  if (router.getCurrent() === 'favorites') renderFavoritesPage();
}

document.getElementById('playerLikeBtn')?.addEventListener('click', (e) => {
  if (state.currentSong) {
    toggleFavorite(state.currentSong.id, e);
  }
});

function renderFavoritesPage() {
  const container = document.getElementById('favoritesSongsList');
  const playBtn = document.getElementById('btnPlayAllFavorites');
  if (!container) return;

  if (!state.currentUser) {
    if (playBtn) playBtn.style.display = 'none';
    container.innerHTML = `
      <div style="text-align:center; padding:48px 20px; background:rgba(255,255,255,0.03); border:1px dashed rgba(255,255,255,0.12); border-radius:16px">
        <div style="font-size:46px; margin-bottom:12px">🔒</div>
        <h3 style="font-size:18px; font-weight:700; margin-bottom:8px; color:#fff">Đăng nhập để sử dụng Bài hát yêu thích</h3>
        <p style="color:var(--muted2); font-size:13px; margin-bottom:18px">Mỗi tài khoản có bộ sưu tập bài hát thả tim riêng biệt. Hãy đăng nhập để lưu giai điệu của bạn!</p>
        <button class="btn-hero-play" onclick="openAuthModal('login')">
          <span>✦ Đăng nhập ngay</span>
        </button>
      </div>
    `;
    return;
  }

  if (playBtn) playBtn.style.display = '';
  const favSongs = state.songs.filter(s => state.favorites.includes(s.id));
  if (favSongs.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px; color:var(--muted2)">
        <p style="font-size:32px; margin-bottom:12px">💔</p>
        <p>Bạn chưa có bài hát yêu thích nào. Hãy bấm biểu tượng trái tim để lưu bài hát!</p>
      </div>
    `;
    return;
  }
  container.innerHTML = favSongs.map((s, idx) => createSongRowHTML(s, idx + 1)).join('');
}

document.getElementById('btnPlayAllFavorites')?.addEventListener('click', () => {
  if (!state.currentUser) {
    showToast('🔒 Vui lòng đăng nhập để phát bài hát yêu thích!', true);
    openAuthModal('login');
    return;
  }
  const favSongs = state.songs.filter(s => state.favorites.includes(s.id));
  if (favSongs.length > 0) {
    state.currentPlaylistQueue = [...favSongs];
    setPlayerSong(favSongs[0], true);
    showToast(`Bắt đầu phát ${favSongs.length} bài hát yêu thích`);
  } else {
    showToast('Danh sách yêu thích của bạn đang trống!', true);
  }
});

// ── 9. SEARCH FEATURE (KẾT NỐI SEARCHCONTROLLER /api/search & LỌC ĐA TIÊU CHÍ) ──
const searchInput = document.getElementById('searchInput');
const globalSearch = document.getElementById('globalSearch');
const searchClear = document.getElementById('searchClear');
let searchDebounceTimer = null;

function renderSearchMatchedAlbumsAndArtists(albumsList, singersList) {
  const section = document.getElementById('searchAlbumsArtistsSection');
  const albWrap = document.getElementById('searchMatchedAlbumsWrap');
  const albGrid = document.getElementById('searchMatchedAlbumsGrid');
  const artWrap = document.getElementById('searchMatchedArtistsWrap');
  const artGrid = document.getElementById('searchMatchedArtistsGrid');
  if (!section) return;

  if ((!albumsList || albumsList.length === 0) && (!singersList || singersList.length === 0)) {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';

  if (albumsList && albumsList.length > 0 && albWrap && albGrid) {
    albWrap.style.display = 'block';
    albGrid.innerHTML = albumsList.map(a => {
      const aid = a.id ?? a.Id;
      const aname = a.albumName ?? a.AlbumName ?? 'Album';
      const acover = a.coverUrl ?? a.CoverUrl ?? 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';
      const asinger = a.singerName ?? a.SingerName ?? 'Nghệ sĩ';
      return `
        <div class="album-card" style="cursor:pointer" onclick="openAlbumDetail(${aid}, false)">
          <div class="ac-cover" style="position:relative; border-radius:12px; overflow:hidden; aspect-ratio:1">
            <img src="${acover}" alt="${aname}" style="width:100%; height:100%; object-fit:cover"/>
            <div class="ac-play-overlay">
              <button class="ac-play-btn" title="Phát toàn bộ Album" onclick="event.stopPropagation(); openAlbumDetail(${aid}, true)">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>
              </button>
            </div>
          </div>
          <div class="ac-info" style="margin-top:10px">
            <h4 style="font-weight:700; font-size:15px; color:#fff">${aname}</h4>
            <p style="font-size:13px; color:var(--muted2)">${asinger}</p>
          </div>
        </div>
      `;
    }).join('');
  } else if (albWrap) {
    albWrap.style.display = 'none';
  }

  if (singersList && singersList.length > 0 && artWrap && artGrid) {
    artWrap.style.display = 'block';
    artGrid.innerHTML = singersList.map(art => {
      const name = art.name ?? art.Name;
      const avatar = art.avatar ?? art.Avatar ?? 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';
      return `
        <div class="artist-card" style="cursor:pointer; text-align:center" onclick="filterByArtist('${name}')">
          <div class="art-avatar-wrap" style="width:100px; height:100px; margin:0 auto 10px; border-radius:50%; overflow:hidden; border:2px solid rgba(4,255,36,0.3)">
            <img src="${avatar}" alt="${name}" style="width:100%; height:100%; object-fit:cover"/>
          </div>
          <h4 style="font-weight:700; font-size:14px; color:#fff">${name}</h4>
          <p style="font-size:11px; color:var(--green)">Xem bài hát →</p>
        </div>
      `;
    }).join('');
  } else if (artWrap) {
    artWrap.style.display = 'none';
  }
}

function handleSearch(query) {
  const q = query.trim().toLowerCase();
  const heading = document.getElementById('searchResultsHeading');
  const count = document.getElementById('searchResultsCount');
  const list = document.getElementById('searchResultsList');

  if (!q) {
    renderSearchMatchedAlbumsAndArtists([], []);
    heading.textContent = 'Tất Cả Bài Hát';
    count.textContent = `Hiển thị ${state.songs.length} bài hát`;
    list.innerHTML = state.songs.map((s, idx) => createSongRowHTML(s, idx + 1)).join('');
    return;
  }

  const matches = state.songs.filter(s =>
    (s.title && s.title.toLowerCase().includes(q)) ||
    (s.singerName && s.singerName.toLowerCase().includes(q)) ||
    (s.albumName && s.albumName.toLowerCase().includes(q)) ||
    (s.typeName && s.typeName.toLowerCase().includes(q))
  );

  const matchedAlbums = state.albums.filter(a =>
    ((a.albumName ?? a.AlbumName ?? '').toLowerCase().includes(q)) ||
    ((a.singerName ?? a.SingerName ?? '').toLowerCase().includes(q))
  );
  const matchedSingers = state.singers.filter(s =>
    ((s.name ?? s.Name ?? '').toLowerCase().includes(q))
  );
  renderSearchMatchedAlbumsAndArtists(matchedAlbums, matchedSingers);

  heading.textContent = `Kết quả bài hát cho "${query}"`;
  count.textContent = `Tìm thấy ${matches.length} bài hát phù hợp`;

  if (matches.length === 0) {
    list.innerHTML = `
      <div style="text-align:center; padding:40px; color:var(--muted2)">
        <p style="font-size:32px; margin-bottom:10px">🔍</p>
        <p>Không tìm thấy bài hát nào khớp với từ khóa "<strong>${query}</strong>". Thử tìm MCK, Obito hoặc Wxrdie!</p>
      </div>
    `;
  } else {
    list.innerHTML = matches.map((s, idx) => createSongRowHTML(s, idx + 1)).join('');
  }

  // Gọi đồng bộ tới SearchController: GET /api/search?keyword=...
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(async () => {
    try {
      const res = await fetch(`${API_BASE}/search?keyword=${encodeURIComponent(query.trim())}`);
      if (res && res.ok) {
        const currentInput = (searchInput ? searchInput.value : query).trim().toLowerCase();
        if (currentInput !== q) return;

        const apiData = await res.json();
        const apiAlbums = apiData.albums ?? apiData.Albums ?? [];
        const apiSingers = apiData.singers ?? apiData.Singers ?? [];
        const apiSongsRaw = apiData.songs ?? apiData.Songs ?? [];

        if (apiAlbums.length > 0 || apiSingers.length > 0) {
          renderSearchMatchedAlbumsAndArtists(
            apiAlbums.length > 0 ? apiAlbums : matchedAlbums,
            apiSingers.length > 0 ? apiSingers : matchedSingers
          );
        }

        if (Array.isArray(apiSongsRaw) && apiSongsRaw.length > 0) {
          const enrichedApiSongs = apiSongsRaw.map(enrichSongMetadata);
          enrichedApiSongs.forEach(s => {
            if (s.id && !state.songs.some(existing => existing.id === s.id)) {
              state.songs.push(s);
            }
          });

          const seenIds = new Set(matches.map(s => s.id));
          const mergedSongs = [...matches];
          enrichedApiSongs.forEach(s => {
            if (s.id && !seenIds.has(s.id)) {
              seenIds.add(s.id);
              mergedSongs.push(s);
            }
          });

          count.textContent = `Tìm thấy ${mergedSongs.length} bài hát phù hợp`;
          list.innerHTML = mergedSongs.map((s, idx) => createSongRowHTML(s, idx + 1)).join('');
        }
      }
    } catch (_) { }
  }, 250);
}

function renderSearchAll() {
  handleSearch(searchInput ? searchInput.value : '');
}

searchInput?.addEventListener('input', e => handleSearch(e.target.value));
searchClear?.addEventListener('click', () => {
  if (searchInput) {
    searchInput.value = '';
    handleSearch('');
    searchInput.focus();
  }
});

globalSearch?.addEventListener('input', e => {
  router.go('search');
  if (searchInput) {
    searchInput.value = e.target.value;
    handleSearch(e.target.value);
  }
});

// Shortcut Ctrl+K
window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    router.go('search');
    searchInput?.focus();
  }
});

// Quick tags
document.querySelectorAll('#searchQuickTags .rtag').forEach(tag => {
  tag.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = tag.textContent;
      handleSearch(tag.textContent);
    }
  });
});

function filterByGenre(genreName) {
  router.go('search');
  if (searchInput) {
    searchInput.value = genreName;
    handleSearch(genreName);
  }
}

function filterByArtist(artistName) {
  router.go('search');
  if (searchInput) {
    searchInput.value = artistName;
    handleSearch(artistName);
  }
}

// ── 10. PLAYLIST MANAGEMENT (YÊU CẦU ĐĂNG NHẬP) ──

function requireUserLoginForPlaylist(actionDesc = 'sử dụng tính năng Playlist') {
  if (!state.currentUser) {
    showToast(`🔒 Vui lòng đăng nhập để ${actionDesc}!`, true);
    openAuthModal('login');
    return false;
  }
  return true;
}

function getPlaylistSongCount(pl) {
  if (!pl) return 0;
  const idsLen = Array.isArray(pl.songIds) ? pl.songIds.length : 0;
  const tot = Number(pl.totalSongs ?? pl.TotalSongs ?? 0);
  return Math.max(idsLen, tot);
}

async function loadUserPlaylistsFromApi(userId) {
  if (!userId) return;
  try {
    const res = await safeFetch(`${API_BASE}/playlists/user/${userId}`);
    if (res && res.ok) {
      state.apiConnected = true;
      const list = await res.json();
      if (Array.isArray(list)) {
        // Gọi tiếp GET /api/playlists/{id} của PlaylistsController để lấy danh sách bài hát từng playlist
        const detailed = await Promise.all(list.map(async (p) => {
          const pid = p.id ?? p.Id;
          let songIds = [];
          try {
            const dRes = await safeFetch(`${API_BASE}/playlists/${pid}`);
            if (dRes && dRes.ok) {
              const dData = await dRes.json();
              const songsArr = dData.songs ?? dData.Songs ?? [];
              songIds = songsArr.map(s => s.id ?? s.Id);
              // Bổ sung bài hát vào state.songs nếu chưa có
              songsArr.forEach(rawS => {
                const sid = rawS.id ?? rawS.Id;
                if (sid && !state.songs.some(existing => existing.id === sid)) {
                  state.songs.push(enrichSongMetadata(rawS));
                }
              });
            }
          } catch (_) { }
          const totalSongs = Math.max(songIds.length, Number(p.totalSongs ?? p.TotalSongs ?? 0));
          return {
            id: pid,
            name: p.name ?? p.Name,
            userId: userId,
            totalSongs,
            createdAt: p.createdAt ?? p.CreatedAt,
            songIds
          };
        }));
        const others = state.playlists.filter(p => p.userId !== userId);
        state.playlists = [...others, ...detailed];
      }
    }
  } catch (e) {
    // Offline fallback uses state.playlists
  }
}

function getCurrentUserPlaylists() {
  if (!state.currentUser) return [];
  return state.playlists.filter(p => p.userId === state.currentUser.id);
}

function renderSidebarPlaylists() {
  const container = document.getElementById('sidebarPlaylistsList');
  if (!container) return;
  if (!state.currentUser) {
    container.innerHTML = `
      <div style="padding:10px 14px; font-size:12px; color:var(--muted2); background:rgba(255,255,255,0.03); border-radius:8px; margin-top:4px; cursor:pointer" onclick="openAuthModal('login')">
        🔒 Đăng nhập để tạo & xem Playlist
      </div>
    `;
    return;
  }
  const userPlaylists = getCurrentUserPlaylists();
  if (userPlaylists.length === 0) {
    container.innerHTML = `<div style="padding:8px 14px; font-size:12px; color:var(--muted2)">Chưa có playlist cá nhân</div>`;
    return;
  }
  container.innerHTML = userPlaylists.map(pl => `
    <a class="nav-item playlist-item" style="cursor:pointer" onclick="openPlaylistDetail(${pl.id})">
      <span class="pl-dot" style="background:linear-gradient(135deg,#155BC9,#04FF24)"></span>
      <span class="nav-text">${pl.name}</span>
      <span class="pl-count">${getPlaylistSongCount(pl)}</span>
    </a>
  `).join('');
}

function showLibraryList() {
  document.getElementById('libraryListView').style.display = 'block';
  document.getElementById('libraryDetailView').style.display = 'none';

  const grid = document.getElementById('libraryPlaylistsGrid');
  const countEl = document.getElementById('libPlaylistsCount');
  if (!grid) return;

  if (!state.currentUser) {
    if (countEl) countEl.textContent = 'Yêu cầu đăng nhập';
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:48px 20px; background:rgba(255,255,255,0.03); border:1px dashed rgba(255,255,255,0.12); border-radius:16px">
        <div style="font-size:46px; margin-bottom:12px">🔒</div>
        <h3 style="font-size:18px; font-weight:700; margin-bottom:8px; color:#fff">Đăng nhập để sử dụng Thư viện Playlist</h3>
        <p style="color:var(--muted2); font-size:13px; margin-bottom:18px">Bạn cần đăng nhập tài khoản để tạo playlist mới và thêm bài hát vào danh sách phát cá nhân.</p>
        <button class="btn-hero-play" onclick="openAuthModal('login')">
          <span>✦ Đăng nhập ngay</span>
        </button>
      </div>
    `;
    return;
  }

  const userPlaylists = getCurrentUserPlaylists();
  if (countEl) countEl.textContent = `${userPlaylists.length} playlist`;

  if (userPlaylists.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted2); grid-column:1/-1; padding:20px 0">Bạn chưa có playlist nào. Hãy bấm "+ Tạo Playlist Mới" để bắt đầu!</p>`;
    return;
  }

  grid.innerHTML = userPlaylists.map(pl => `
    <div class="album-card" style="cursor:pointer" onclick="openPlaylistDetail(${pl.id})">
      <div class="ac-cover" style="aspect-ratio:1; border-radius:14px; background:linear-gradient(135deg, rgba(21,91,201,0.6), rgba(4,255,36,0.3)); display:flex; align-items:center; justify-content:center; font-size:40px; box-shadow:0 8px 20px rgba(0,0,0,0.4)">
        💿
      </div>
      <div class="ac-info" style="margin-top:10px">
        <h4 style="font-weight:700; font-size:15px; color:#fff">${pl.name}</h4>
        <p style="font-size:13px; color:var(--muted2)">${getPlaylistSongCount(pl)} bài hát</p>
      </div>
    </div>
  `).join('');
}

let activeDetailPlaylist = null;

async function openPlaylistDetail(playlistId) {
  if (!requireUserLoginForPlaylist('xem chi tiết Playlist')) return;
  router.go('library');
  const playlist = state.playlists.find(p => p.id === playlistId);
  if (!playlist) return;

  let directSongs = null;
  // Đồng bộ chi tiết bài hát của Playlist từ PlaylistsController (GET /api/playlists/{id})
  try {
    const res = await safeFetch(`${API_BASE}/playlists/${playlistId}`);
    if (res && res.ok) {
      const detail = await res.json();
      const apiSongs = detail.songs ?? detail.Songs;
      if (Array.isArray(apiSongs)) {
        directSongs = apiSongs.map(enrichSongMetadata);
        playlist.songIds = directSongs.map(s => s.id);
        playlist.totalSongs = directSongs.length;
        directSongs.forEach(ds => {
          if (!state.songs.some(existing => existing.id === ds.id)) {
            state.songs.push(ds);
          }
        });
      }
    }
  } catch (e) { }

  activeDetailPlaylist = playlist;

  document.getElementById('libraryListView').style.display = 'none';
  document.getElementById('libraryDetailView').style.display = 'block';

  const songs = directSongs || state.songs.filter(s => (playlist.songIds || []).includes(s.id));
  document.getElementById('detailPlaylistName').textContent = playlist.name;
  document.getElementById('detailPlaylistMeta').textContent = `Tạo bởi ${state.currentUser.fullName || state.currentUser.username} • ${songs.length} bài hát`;
  renderSidebarPlaylists();

  const container = document.getElementById('detailPlaylistSongsList');

  if (songs.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:30px; color:var(--muted2)">
        <p>Danh sách phát này hiện đang trống. Hãy duyệt bài hát và bấm menu "Thêm vào Playlist"!</p>
      </div>
    `;
  } else {
    container.innerHTML = songs.map((s, idx) => {
      const isCurrent = state.currentSong && state.currentSong.id === s.id;
      const isPlayingThis = isCurrent && state.isPlaying;
      return `
        <div class="track-row ${isCurrent ? 'is-current-playing' : ''}" id="plSongRow-${s.id}" data-song-row-id="${s.id}">
          <span class="tr-num">${String(idx + 1).padStart(2, '0')}</span>
          <div class="tr-cover" onclick="playPlaylistSongById(${s.id})" style="position:relative; width:44px; height:44px; border-radius:8px; overflow:hidden; cursor:pointer">
            <img src="${s.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'}" style="width:100%; height:100%; object-fit:cover"/>
            <div class="tr-play" style="display:${isPlayingThis ? 'none' : 'flex'}">
              <svg width="14" height="14" fill="#030407" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>
            </div>
          </div>
          <div class="tr-info" style="cursor:pointer" onclick="playPlaylistSongById(${s.id})">
            <p class="tr-title">${s.title}</p>
            <p class="tr-artist">${s.singerName || 'Nghệ sĩ'}</p>
          </div>
          <div class="tr-wave ${isPlayingThis ? 'playing' : ''}"><span></span><span></span><span></span><span></span><span></span></div>
          <span class="tr-dur">${formatDuration(s.duration || 180)}</span>
          <button class="btn-admin-action secondary" style="padding:4px 10px; font-size:12px; color:#ef4444" onclick="removeSongFromPlaylist(${playlist.id}, ${s.id})" title="Gỡ khỏi Playlist">
            Gỡ bài
          </button>
        </div>
      `;
    }).join('');
  }
}

function playPlaylistSongById(songId) {
  if (activeDetailPlaylist) {
    const plSongs = state.songs.filter(s => (activeDetailPlaylist.songIds || []).includes(s.id));
    if (plSongs.length > 0) {
      state.currentPlaylistQueue = [...plSongs];
    }
  }
  playSongById(songId);
}

document.getElementById('btnBackToPlaylistsList')?.addEventListener('click', showLibraryList);

document.getElementById('btnPlayFullPlaylist')?.addEventListener('click', () => {
  if (!activeDetailPlaylist) return;
  const songs = state.songs.filter(s => (activeDetailPlaylist.songIds || []).includes(s.id));
  if (songs.length > 0) {
    state.currentPlaylistQueue = [...songs];
    setPlayerSong(songs[0], true);
    showToast(`Phát toàn bộ: ${activeDetailPlaylist.name}`);
  }
});

document.getElementById('btnDeleteCurrentPlaylist')?.addEventListener('click', async () => {
  if (!activeDetailPlaylist) return;
  if (!confirm(`Bạn có chắc chắn muốn xóa playlist "${activeDetailPlaylist.name}"?`)) return;

  const id = activeDetailPlaylist.id;
  try {
    await safeFetch(`${API_BASE}/playlists/${id}`, { method: 'DELETE' });
  } catch (e) { }

  state.playlists = state.playlists.filter(p => p.id !== id);
  renderSidebarPlaylists();
  showLibraryList();
  showToast('Đã xóa playlist thành công');
});

async function removeSongFromPlaylist(playlistId, songId) {
  const pl = state.playlists.find(p => p.id === playlistId);
  if (!pl) return;
  try {
    const res = await safeFetch(`${API_BASE}/playlists/${playlistId}/songs/${songId}`, { method: 'DELETE' });
    if (res && !res.ok) return;
  } catch (e) { }

  pl.songIds = (pl.songIds || []).filter(id => id !== songId);
  pl.totalSongs = pl.songIds.length;
  renderSidebarPlaylists();
  openPlaylistDetail(playlistId);
  showToast('Đã gỡ bài hát khỏi playlist');
}

// ── CHI TIẾT ALBUM & PHÁT TOÀN BỘ ALBUM (GỌI TRỰC TIẾP GET /api/albums/{id}/songs) ──
let activeDetailAlbum = null;
let activeDetailAlbumSongs = [];

async function fetchAlbumSongsList(albumId) {
  const alb = state.albums.find(a => (a.id ?? a.Id) === albumId)
    || SEED_DATA.albums.find(a => a.id === albumId);
  const albName = alb ? (alb.albumName ?? alb.AlbumName) : '';
  const albCover = alb ? (alb.coverUrl ?? alb.CoverUrl) : '';
  let albumSongs = [];

  try {
    const res = await safeFetch(`${API_BASE}/albums/${albumId}/songs`);
    if (res && res.ok) {
      const apiSongs = await res.json();
      if (Array.isArray(apiSongs) && apiSongs.length > 0) {
        albumSongs = apiSongs.map(s => enrichSongMetadata({
          ...s,
          albumId,
          albumName: albName,
          coverUrl: (s.coverUrl ?? s.CoverUrl) || albCover
        }));
      }
    }
  } catch (e) { }

  if (albumSongs.length === 0) {
    albumSongs = state.songs.filter(s => s.albumId === albumId || (albName && s.albumName === albName));
  }
  if (albumSongs.length === 0) {
    albumSongs = SEED_DATA.songs.filter(s => s.albumId === albumId).map(enrichSongMetadata);
  }

  // Đồng bộ ngược vào state.songs để các bài hát luôn có đủ albumId & albumName
  albumSongs.forEach(as => {
    const existing = state.songs.find(s => s.id === as.id);
    if (existing) {
      existing.albumId = albumId;
      existing.albumName = albName || existing.albumName;
    } else {
      state.songs.push(as);
    }
  });

  return { alb, albumSongs };
}

async function openAlbumDetail(albumId, autoPlay = false) {
  router.go('album');
  const { alb, albumSongs } = await fetchAlbumSongsList(albumId);
  activeDetailAlbum = alb;
  activeDetailAlbumSongs = albumSongs;

  const albName = alb ? (alb.albumName ?? alb.AlbumName) : `Album #${albumId}`;
  const albSinger = alb ? (alb.singerName ?? alb.SingerName) : 'Nghệ sĩ';
  const albCover = alb ? (alb.coverUrl ?? alb.CoverUrl) : 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';

  const coverEl = document.getElementById('detailAlbumCover');
  const nameEl = document.getElementById('detailAlbumName');
  const metaEl = document.getElementById('detailAlbumMeta');
  const countLabelEl = document.getElementById('detailAlbumSongsCountLabel');
  const listEl = document.getElementById('detailAlbumSongsList');

  if (coverEl) coverEl.src = albCover;
  if (nameEl) nameEl.textContent = albName;
  if (metaEl) metaEl.textContent = `Nghệ sĩ: ${albSinger} • ${albumSongs.length} bài hát`;
  if (countLabelEl) countLabelEl.textContent = `${albumSongs.length} bài hát`;

  if (listEl) {
    if (albumSongs.length === 0) {
      listEl.innerHTML = `<div style="text-align:center; padding:30px; color:var(--muted2)">Album này hiện chưa có bài hát nào.</div>`;
    } else {
      listEl.innerHTML = albumSongs.map((s, idx) => createSongRowHTML(s, idx + 1, 'album')).join('');
    }
  }

  if (autoPlay && albumSongs.length > 0) {
    state.currentPlaylistQueue = [...albumSongs];
    setPlayerSong(albumSongs[0], true);
    showToast(`💿 Đang phát Album "${albName}" (${albumSongs.length} bài hát)`);
  }
}

function playAlbumSongById(songId) {
  if (activeDetailAlbumSongs && activeDetailAlbumSongs.length > 0) {
    state.currentPlaylistQueue = [...activeDetailAlbumSongs];
  }
  playSongById(songId);
}

document.getElementById('btnPlayFullAlbum')?.addEventListener('click', () => {
  if (activeDetailAlbumSongs && activeDetailAlbumSongs.length > 0) {
    state.currentPlaylistQueue = [...activeDetailAlbumSongs];
    setPlayerSong(activeDetailAlbumSongs[0], true);
    const albName = activeDetailAlbum ? (activeDetailAlbum.albumName ?? activeDetailAlbum.AlbumName) : 'Album';
    showToast(`💿 Đang phát toàn bộ Album "${albName}" (${activeDetailAlbumSongs.length} bài hát)`);
  }
});

async function playAlbumTracks(albumId) {
  await openAlbumDetail(albumId, true);
}

// ── 11. AUTHENTICATION & PROFILE ──

function updateUserUI() {
  const user = state.currentUser;
  const sidebarName = document.getElementById('sidebarUserName');
  const sidebarPlan = document.getElementById('sidebarUserPlan');
  const sidebarAva = document.getElementById('sidebarUserAvatar');
  const topbarAva = document.getElementById('topbarUserAva');
  const topAuthBtn = document.getElementById('btnTopAuth');
  const adminTopbarName = document.getElementById('adminTopbarName');

  if (user) {
    const initials = (user.fullName || user.username).substring(0, 2).toUpperCase();
    if (sidebarName) sidebarName.textContent = user.fullName || user.username;
    if (sidebarPlan) sidebarPlan.innerHTML = `<span class="plan-dot"></span>${user.level === 1 ? 'Quản Trị Viên (Level 1)' : 'Thành viên (Level 0)'}`;
    if (sidebarAva) sidebarAva.textContent = initials;
    if (topbarAva) topbarAva.textContent = initials;

    if (user.avatar && user.avatar.startsWith('http')) {
      if (sidebarAva) {
        sidebarAva.style.backgroundImage = `url('${user.avatar}')`;
        sidebarAva.style.backgroundSize = 'cover';
      }
      if (topbarAva) {
        topbarAva.style.backgroundImage = `url('${user.avatar}')`;
        topbarAva.style.backgroundSize = 'cover';
      }
    }

    if (topAuthBtn) {
      topAuthBtn.textContent = 'Đăng xuất';
      topAuthBtn.classList.add('secondary');
    }
    
    if (user.level === 1) {
      if (audio && !audio.paused) {
        audio.pause();
        onPlayPause();
      }
      document.body.classList.add('admin-mode');
      if (adminTopbarName) adminTopbarName.textContent = user.fullName || user.username;
      renderAdminDashboard();
      switchAdminSection(currentAdminSection || 'dashboard');
    } else {
      document.body.classList.remove('admin-mode');
    }
  } else {
    document.body.classList.remove('admin-mode');
    if (sidebarName) sidebarName.textContent = 'Khách vãng lai';
    if (sidebarPlan) sidebarPlan.innerHTML = `<span class="plan-dot"></span>Chưa đăng nhập`;
    if (sidebarAva) {
      sidebarAva.textContent = 'VN';
      sidebarAva.style.backgroundImage = '';
    }
    if (topbarAva) {
      topbarAva.textContent = 'VN';
      topbarAva.style.backgroundImage = '';
    }
    if (topAuthBtn) {
      topAuthBtn.textContent = '✦ Đăng nhập';
      topAuthBtn.classList.remove('secondary');
    }
  }
  renderSidebarPlaylists();
}

function handleLogout() {
  state.currentUser = null;
  localStorage.removeItem('sw_user');
  localStorage.removeItem('sw_token');
  document.body.classList.remove('admin-mode');
  syncCurrentUserFavorites();
  updateUserUI();
  if (router.getCurrent() === 'library') showLibraryList();
  router.go('home');
  showToast('Đã đăng xuất tài khoản');
}

function openAuthModal(tab = 'login', autoFillAdmin = false) {
  const modal = document.getElementById('modalAuth');
  if (modal) {
    modal.classList.add('show', 'active');
  }
  switchAuthTab(tab);
  if (autoFillAdmin) fillQuickAdmin();
}

function closeAuthModal() {
  const modal = document.getElementById('modalAuth');
  if (modal) {
    modal.classList.remove('show', 'active');
  }
}

function switchAuthTab(tab) {
  const isLogged = !!state.currentUser;
  const tabMap = {
    login: { btn: 'tabAuthLogin', pane: 'authPaneLogin', visible: !isLogged },
    register: { btn: 'tabAuthRegister', pane: 'authPaneRegister', visible: !isLogged },
    profile: { btn: 'tabAuthProfile', pane: 'authPaneProfile', visible: isLogged },
    changepass: { btn: 'tabAuthChangePass', pane: 'authPaneChangePass', visible: isLogged }
  };

  // Nếu tab yêu cầu không hợp lệ với trạng thái đăng nhập, tự điều chỉnh hợp lý
  if (isLogged && (tab === 'login' || tab === 'register')) tab = 'profile';
  if (!isLogged && (tab === 'profile' || tab === 'changepass')) tab = 'login';

  Object.entries(tabMap).forEach(([key, cfg]) => {
    const btn = document.getElementById(cfg.btn);
    const pane = document.getElementById(cfg.pane);
    if (btn) {
      btn.style.display = cfg.visible ? 'inline-block' : 'none';
      btn.classList.toggle('active', key === tab);
    }
    if (pane) {
      pane.style.display = (key === tab) ? 'block' : 'none';
    }
  });

  if (tab === 'profile' && isLogged) {
    loadAndRenderUserProfile();
  }
}

async function loadAndRenderUserProfile() {
  const user = state.currentUser;
  if (!user) return;

  const avaEl = document.getElementById('profileModalAvatar');
  const badgeEl = document.getElementById('profileModalBadge');
  const nameEl = document.getElementById('profileModalFullName');
  const userEl = document.getElementById('profileModalUsername');
  const metaEl = document.getElementById('profileModalMeta');
  const statsEl = document.getElementById('profileModalStats');
  const plSection = document.getElementById('profilePlaylistsSection');
  const plListEl = document.getElementById('profileModalPlaylistsList');

  const applyProfileView = (u, playlistsArr) => {
    const initials = (u.fullName || u.username || 'VN').substring(0, 2).toUpperCase();
    if (avaEl) {
      if (u.avatar && u.avatar.startsWith('http')) {
        avaEl.textContent = '';
        avaEl.style.backgroundImage = `url('${u.avatar}')`;
      } else {
        avaEl.style.backgroundImage = '';
        avaEl.textContent = initials;
      }
    }
    if (badgeEl) {
      badgeEl.textContent = u.level === 1 ? '👑 Quản trị viên (Level 1)' : '🎵 Thành viên (Level 0)';
    }
    if (nameEl) nameEl.textContent = u.fullName || u.username;
    if (userEl) userEl.textContent = `@${u.username}`;
    const createdStr = u.createdAt ? String(u.createdAt).split('T')[0] : '2026-11-24';
    if (metaEl) metaEl.textContent = `#ID ${u.id} • ${createdStr}`;

    if (u.level === 1) {
      if (statsEl) statsEl.textContent = 'Toàn quyền Quản trị hệ thống';
      if (plSection) plSection.style.display = 'none';
    } else {
      if (plSection) plSection.style.display = 'block';
      if (statsEl) statsEl.textContent = `${playlistsArr.length} Playlist • ${state.favorites.length} Yêu thích`;
      if (plListEl) {
        if (playlistsArr.length === 0) {
          plListEl.innerHTML = `<div style="font-size:12px; color:var(--muted2); padding:8px 0">Bạn chưa tạo playlist nào.</div>`;
        } else {
          plListEl.innerHTML = playlistsArr.map(p => {
            const pid = p.id ?? p.Id;
            const pname = p.name ?? p.Name;
            // Lấy số lượng bài hát chuẩn từ state.playlists (đã đồng bộ qua PlaylistsController) vì AuthController.GetProfile không Include(PlaylistSongs) nên trả về TotalSongs = 0
            const syncedPl = state.playlists.find(sp => sp.id === pid);
            const syncedCount = syncedPl ? (Array.isArray(syncedPl.songIds) && syncedPl.songIds.length > 0 ? syncedPl.songIds.length : (syncedPl.totalSongs || 0)) : 0;
            const apiCount = p.totalSongs ?? p.TotalSongs ?? (Array.isArray(p.songIds) ? p.songIds.length : 0);
            const count = Math.max(syncedCount, apiCount);
            return `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:rgba(255,255,255,0.04); border-radius:8px; cursor:pointer" onclick="closeAuthModal(); openPlaylistDetail(${pid})">
                <span style="font-size:13px; font-weight:600; color:#fff">💿 ${pname}</span>
                <span style="font-size:11px; color:var(--green)">${count} bài hát →</span>
              </div>
            `;
          }).join('');
        }
      }
    }
  };

  // Hiển thị tức thì từ state hiện tại
  applyProfileView(user, getCurrentUserPlaylists());

  // Đảm bảo đã đồng bộ danh sách Playlist & số bài hát thực tế từ PlaylistsController
  if (user.level !== 1) {
    await loadUserPlaylistsFromApi(user.id);
    applyProfileView(user, getCurrentUserPlaylists());
  }

  // Đồng bộ thông tin hồ sơ từ AuthController: GET /api/auth/profile/{id} (UC11)
  try {
    const res = await safeFetch(`${API_BASE}/auth/profile/${user.id}`);
    if (res && res.ok) {
      const data = await res.json();
      const syncedUser = normalizeUserPayload(data);
      state.currentUser = { ...user, ...syncedUser };
      localStorage.setItem('sw_user', JSON.stringify(state.currentUser));
      // Ưu tiên danh sách playlist từ PlaylistsController (có đủ songIds & totalSongs thật)
      const userPls = getCurrentUserPlaylists();
      const apiPlaylists = userPls.length > 0 ? userPls : (data.playlists ?? data.Playlists ?? []);
      applyProfileView(state.currentUser, apiPlaylists);
    }
  } catch (e) { }
}

function fillQuickAccount(username, password) {
  const u = document.getElementById('loginUsername');
  const p = document.getElementById('loginPassword');
  if (u) u.value = username;
  if (p) p.value = password;
}

function fillQuickAdmin() {
  fillQuickAccount('admin', '123456');
}

document.getElementById('btnTopAuth')?.addEventListener('click', () => {
  if (state.currentUser) {
    handleLogout();
  } else {
    openAuthModal('login');
  }
});

document.getElementById('sidebarUserBox')?.addEventListener('click', () => {
  if (state.currentUser) {
    openAuthModal('profile');
  } else {
    openAuthModal('login');
  }
});

document.getElementById('topbarUserAva')?.addEventListener('click', () => {
  if (state.currentUser) {
    openAuthModal('profile');
  } else {
    openAuthModal('login');
  }
});

function normalizeUserPayload(u) {
  if (!u) return null;
  return {
    id: u.id ?? u.Id,
    username: u.username ?? u.Username,
    fullName: u.fullName ?? u.FullName ?? u.username ?? u.Username,
    avatar: u.avatar ?? u.Avatar ?? '',
    level: Number(u.level ?? u.Level ?? 0),
    createdAt: u.createdAt ?? u.CreatedAt
  };
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  try {
    const res = await safeFetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (res) {
      state.apiConnected = true;
      if (res.ok) {
        const data = await res.json();
        const loggedUser = normalizeUserPayload(data.user || data);
        state.currentUser = loggedUser;
        localStorage.setItem('sw_user', JSON.stringify(loggedUser));
        if (data.token) localStorage.setItem('sw_token', data.token);
        syncCurrentUserFavorites();
        closeAuthModal();
        if (loggedUser.level === 1) {
          await loadAdminDataFromApi();
          currentAdminSection = 'dashboard';
          updateUserUI();
          showToast(`👑 Đăng nhập Quản trị viên thành công! Xin chào ${loggedUser.fullName}`);
          router.go('admin');
        } else {
          await loadUserPlaylistsFromApi(loggedUser.id);
          updateUserUI();
          if (router.getCurrent() === 'library') showLibraryList();
          showToast(`🎵 Đăng nhập thành công! Chào mừng ${loggedUser.fullName}`);
          router.go('home');
        }
        return;
      } else {
        // Khi Backend đang online và trả về 401/400 -> chặn ngay, không dùng fallback vượt mật khẩu đã đổi
        if (res.status !== 400 && res.status < 500) {
          const errData = await res.json().catch(() => null);
          showToast(errData?.message || 'Tên đăng nhập hoặc mật khẩu không chính xác!', true);
        }
        return;
      }
    }
  } catch (err) {
    console.log('Login API offline, falling back to local verification.');
  }

  // Fallback chỉ chạy khi mất kết nối hoàn toàn tới máy chủ Backend
  const found = state.users.find(u => u.username.toLowerCase() === username.toLowerCase())
    || SEED_DATA.users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (found && password === '123456') {
    state.currentUser = found;
    localStorage.setItem('sw_user', JSON.stringify(found));
    syncCurrentUserFavorites();
    closeAuthModal();
    if (found.level === 1) {
      await loadAdminDataFromApi();
      currentAdminSection = 'dashboard';
      updateUserUI();
      showToast(`👑 Đăng nhập Quản trị viên (Offline)! Xin chào ${found.fullName}`);
      router.go('admin');
    } else {
      await loadUserPlaylistsFromApi(found.id);
      updateUserUI();
      if (router.getCurrent() === 'library') showLibraryList();
      showToast(`🎵 Đăng nhập thành công (Offline)! Chào mừng ${found.fullName}`);
      router.go('home');
    }
  } else {
    showToast('Tên đăng nhập hoặc mật khẩu không chính xác', true);
  }
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const username = document.getElementById('regUsername').value.trim();
  const fullNameInput = document.getElementById('regFullName').value.trim();
  const fullName = fullNameInput || username;
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirmPassword').value;

  if (password !== confirm) {
    showToast('Mật khẩu xác nhận không khớp!', true);
    return;
  }

  try {
    const res = await safeFetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, fullName, password })
    });
    if (res && res.ok) {
      const data = await res.json();
      const regUser = normalizeUserPayload(data.user || data);
      state.currentUser = regUser;
      localStorage.setItem('sw_user', JSON.stringify(regUser));
      if (data.token) localStorage.setItem('sw_token', data.token);
      syncCurrentUserFavorites();
      await loadUserPlaylistsFromApi(regUser.id);
      updateUserUI();
      closeAuthModal();
      showToast('Đăng ký tài khoản thành công!');
      return;
    } else if (res && !res.ok) {
      if (res.status !== 400 && res.status < 500) {
        const errData = await res.json().catch(() => null);
        showToast(errData?.message || 'Đăng ký không thành công!', true);
      }
      return;
    }
  } catch (err) {
    showToast('Không thể kết nối máy chủ để đăng ký tài khoản!', true);
  }
}

async function handleChangePasswordSubmit(e) {
  e.preventDefault();
  const oldPass = document.getElementById('chgOldPassword').value;
  const newPass = document.getElementById('chgNewPassword').value;
  const confirm = document.getElementById('chgConfirmPassword').value;

  if (newPass.length < 6) {
    showToast('Mật khẩu mới phải có tối thiểu 6 ký tự!', true);
    return;
  }

  if (newPass !== confirm) {
    showToast('Mật khẩu mới xác nhận không khớp!', true);
    return;
  }

  if (!state.currentUser) {
    showToast('Vui lòng đăng nhập trước', true);
    return;
  }

  try {
    const res = await safeFetch(`${API_BASE}/auth/change-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: state.currentUser.id, oldPassword: oldPass, newPassword: newPass })
    });
    if (res) {
      if (res.ok) {
        document.getElementById('formChangePassword')?.reset();
        closeAuthModal();
        showToast('Đổi mật khẩu thành công!');
      }
      return;
    }
  } catch (err) {
    showToast('Không thể kết nối máy chủ để đổi mật khẩu!', true);
  }
}

// ── 12. SONG OPTIONS MENU & ADD TO PLAYLIST MODAL ──
let songIdToAddToPlaylist = null;

function toggleSongMenu(songId, event) {
  if (event) event.stopPropagation();
  // Close all other dropdowns
  document.querySelectorAll('.song-menu-dropdown').forEach(d => {
    if (d.id !== `songMenu-${songId}`) d.classList.remove('show');
  });
  const menu = document.getElementById(`songMenu-${songId}`);
  if (menu) menu.classList.toggle('show');
}

window.addEventListener('click', () => {
  document.querySelectorAll('.song-menu-dropdown').forEach(d => d.classList.remove('show'));
});

function openAddToPlaylistModal(songId) {
  if (!requireUserLoginForPlaylist('thêm bài hát vào Playlist')) return;

  songIdToAddToPlaylist = songId;
  const song = state.songs.find(s => s.id === songId);
  document.getElementById('addToPlSongTitle').textContent = song ? `"${song.title}"` : '';

  const userPlaylists = getCurrentUserPlaylists();
  const listContainer = document.getElementById('addToPlaylistOptionsList');
  if (userPlaylists.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align:center; padding:16px; background:rgba(255,255,255,0.03); border-radius:10px">
        <p style="color:var(--muted2); font-size:13px; margin-bottom:12px">Bạn chưa có playlist cá nhân nào. Hãy tạo playlist trước!</p>
        <button type="button" class="btn-admin-action primary" onclick="closeModal('modalAddToPlaylist'); openCreatePlaylistModalWithAuth()">+ Tạo Playlist Mới Ngay</button>
      </div>
    `;
  } else {
    listContainer.innerHTML = userPlaylists.map(pl => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:10px 14px; border-radius:10px; cursor:pointer" onclick="executeAddSongToPlaylist(${pl.id})">
        <span style="font-size:14px; font-weight:600">${pl.name} <span style="font-size:12px; color:var(--muted2)">(${getPlaylistSongCount(pl)} bài)</span></span>
        <button class="btn-admin-action primary" style="padding:4px 10px; font-size:11px">+ Thêm vào đây</button>
      </div>
    `).join('');
  }

  document.getElementById('modalAddToPlaylist').classList.add('show', 'active');
}

async function executeAddSongToPlaylist(playlistId) {
  if (!requireUserLoginForPlaylist('thêm bài hát vào Playlist')) return;
  if (!songIdToAddToPlaylist) return;
  const pl = state.playlists.find(p => p.id === playlistId);
  if (!pl) return;

  if ((pl.songIds || []).includes(songIdToAddToPlaylist)) {
    showToast('Bài hát này đã có trong playlist rồi!', true);
    closeModal('modalAddToPlaylist');
    return;
  }

  try {
    const res = await safeFetch(`${API_BASE}/playlists/${playlistId}/songs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ songId: songIdToAddToPlaylist })
    });
    if (res && !res.ok) {
      return;
    }
  } catch (e) { }

  if (!pl.songIds) pl.songIds = [];
  pl.songIds.push(songIdToAddToPlaylist);
  pl.totalSongs = pl.songIds.length;
  renderSidebarPlaylists();
  if (router.getCurrent() === 'library') showLibraryList();
  closeModal('modalAddToPlaylist');
  showToast(`Đã thêm bài hát vào playlist "${pl.name}"!`);
}

// Modal open/close helpers
function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove('show', 'active');
}

let editingPlaylistId = null;

function openCreatePlaylistModalWithAuth() {
  if (!requireUserLoginForPlaylist('tạo Playlist mới')) return;
  editingPlaylistId = null;
  const titleEl = document.querySelector('#modalAddPlaylist .sw-modal-title');
  const submitBtn = document.querySelector('#formCreatePlaylist button[type="submit"]');
  if (titleEl) titleEl.textContent = 'Tạo Playlist Mới';
  if (submitBtn) submitBtn.textContent = 'Tạo Playlist';
  document.getElementById('inpPlaylistTitle').value = '';
  document.getElementById('modalAddPlaylist').classList.add('show', 'active');
}

function openEditCurrentPlaylistModal() {
  if (!requireUserLoginForPlaylist('sửa Playlist')) return;
  if (!activeDetailPlaylist) return;
  editingPlaylistId = activeDetailPlaylist.id;
  const titleEl = document.querySelector('#modalAddPlaylist .sw-modal-title');
  const submitBtn = document.querySelector('#formCreatePlaylist button[type="submit"]');
  if (titleEl) titleEl.textContent = 'Đổi Tên Playlist (UC08)';
  if (submitBtn) submitBtn.textContent = 'Lưu Tên Mới';
  document.getElementById('inpPlaylistTitle').value = activeDetailPlaylist.name || '';
  document.getElementById('modalAddPlaylist').classList.add('show', 'active');
}

document.getElementById('btnSidebarCreatePlaylist')?.addEventListener('click', (e) => {
  e.preventDefault();
  openCreatePlaylistModalWithAuth();
});
document.getElementById('btnOpenCreatePlaylistModal')?.addEventListener('click', (e) => {
  e.preventDefault();
  openCreatePlaylistModalWithAuth();
});

async function handleCreatePlaylistSubmit(e) {
  e.preventDefault();
  if (!requireUserLoginForPlaylist('quản lý Playlist')) {
    closeModal('modalAddPlaylist');
    return;
  }

  const name = document.getElementById('inpPlaylistTitle').value.trim();
  if (!name) return;

  // Chế độ Sửa tên Playlist (PUT /api/playlists/{id} - UC08)
  if (editingPlaylistId) {
    try {
      const res = await safeFetch(`${API_BASE}/playlists/${editingPlaylistId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });
      if (res && !res.ok) return;
    } catch (err) { }

    const pl = state.playlists.find(p => p.id === editingPlaylistId);
    if (pl) pl.name = name;
    if (activeDetailPlaylist && activeDetailPlaylist.id === editingPlaylistId) {
      activeDetailPlaylist.name = name;
      const dName = document.getElementById('detailPlaylistName');
      if (dName) dName.textContent = name;
    }
    editingPlaylistId = null;
    renderSidebarPlaylists();
    closeModal('modalAddPlaylist');
    showToast(`Đã đổi tên playlist thành "${name}"!`);
    return;
  }

  const userId = state.currentUser.id;
  const newPl = {
    id: Date.now(),
    name,
    userId,
    songIds: []
  };

  try {
    const res = await safeFetch(`${API_BASE}/playlists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, userId })
    });
    if (res && res.ok) {
      const data = await res.json();
      const created = data.playlist ?? data;
      if (created && (created.id ?? created.Id)) {
        newPl.id = created.id ?? created.Id;
      }
    } else if (res && !res.ok) {
      return;
    }
  } catch (err) { }

  state.playlists.push(newPl);
  renderSidebarPlaylists();
  if (router.getCurrent() === 'library') showLibraryList();
  closeModal('modalAddPlaylist');
  document.getElementById('inpPlaylistTitle').value = '';
  showToast(`Đã tạo playlist "${name}" thành công!`);
}

// ── 13. ADMIN DASHBOARD & CRUD (GIAO DIỆN RIÊNG BIỆT - TRỎ ĐẦY ĐỦ CONTROLLER) ──

let currentAdminSection = 'dashboard';

async function loadAdminDataFromApi() {
  try {
    const [resSongs, resUsers, resSingers, resAlbums, resTypes] = await Promise.all([
      safeFetch(`${API_BASE}/songs?page=1&pageSize=50`).catch(() => null),
      safeFetch(`${API_BASE}/auth/users`).catch(() => null),
      safeFetch(`${API_BASE}/singers`).catch(() => null),
      safeFetch(`${API_BASE}/albums`).catch(() => null),
      safeFetch(`${API_BASE}/types`).catch(() => null)
    ]);

    if (resAlbums && resAlbums.ok) {
      const aList = await resAlbums.json();
      if (Array.isArray(aList) && aList.length > 0) state.albums = aList;
    }
    if (resSongs && resSongs.ok) {
      state.apiConnected = true;
      const d = await resSongs.json();
      let rawSongs = [];
      if (Array.isArray(d) && d.length > 0) rawSongs = d;
      else if (d && Array.isArray(d.data) && d.data.length > 0) rawSongs = d.data;
      if (rawSongs.length > 0) {
        state.songs = rawSongs.map(enrichSongMetadata);
      }
    }
    if (resUsers && resUsers.ok) {
      state.apiConnected = true;
      const uList = await resUsers.json();
      if (Array.isArray(uList) && uList.length > 0) {
        state.users = uList.map(normalizeUserPayload);
      }
    }
    if (resSingers && resSingers.ok) {
      const sList = await resSingers.json();
      if (Array.isArray(sList) && sList.length > 0) state.singers = sList;
    }
    if (resTypes && resTypes.ok) {
      const tList = await resTypes.json();
      if (Array.isArray(tList) && tList.length > 0) state.types = tList;
    }
  } catch (e) {
    console.log('Admin API sync using fallback seed data');
  }
  populateSongFormSelects();
  renderAdminDashboard();
}

function switchAdminSection(section) {
  currentAdminSection = section;
  const sections = ['dashboard', 'songs', 'singers', 'albums', 'types', 'users'];
  sections.forEach(s => {
    const pane = document.getElementById('adminTab' + s.charAt(0).toUpperCase() + s.slice(1));
    if (pane) {
      const isMatch = (s === section);
      pane.classList.toggle('active', isMatch);
      pane.style.display = isMatch ? 'block' : 'none';
      pane.style.opacity = isMatch ? '1' : '0';
    }
  });

  // Chỉ hiển thị lưới thẻ thống kê tổng quan ở màn hình Dashboard
  const metricsSection = document.getElementById('adminMetricsSection');
  if (metricsSection) {
    metricsSection.style.display = (section === 'dashboard') ? 'grid' : 'none';
  }

  // Highlight mục đang chọn ở Sidebar Admin
  document.querySelectorAll('#adminAppShell .admin-nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.adminSection === section);
  });

  // Cập nhật tiêu đề Topbar Admin
  const headings = {
    dashboard: 'Dashboard',
    songs: 'Quản lý Nhạc',
    users: 'Quản lý Tài khoản',
    singers: 'Quản lý Ca sĩ',
    types: 'Quản lý Thể loại',
    albums: 'Quản lý Album'
  };
  const headingEl = document.getElementById('adminPageHeading');
  if (headingEl) headingEl.textContent = headings[section] || 'Dashboard';
}

// Giữ alias tương thích ngược
function switchAdminTab(tabName) {
  switchAdminSection(tabName);
}

function renderAdminDashboard() {
  // Cập nhật trạng thái kết nối Controller
  const apiBadge = document.getElementById('adminApiStatusBadge');
  if (apiBadge) {
    if (state.apiConnected) {
      apiBadge.textContent = '🟢 Đã kết nối API Controller';
      apiBadge.style.color = 'var(--green)';
      apiBadge.style.borderColor = 'rgba(4,255,36,0.35)';
      apiBadge.style.background = 'rgba(4,255,36,0.1)';
    } else {
      apiBadge.textContent = '🟡 Chế độ dữ liệu mẫu (Offline)';
      apiBadge.style.color = '#facc15';
      apiBadge.style.borderColor = 'rgba(250,204,21,0.35)';
      apiBadge.style.background = 'rgba(250,204,21,0.1)';
    }
  }

  // Counters
  const elSongs = document.getElementById('adminCountSongs');
  const elSingers = document.getElementById('adminCountSingers');
  const elAlbums = document.getElementById('adminCountAlbums');
  const elTypes = document.getElementById('adminCountTypes');
  const elUsers = document.getElementById('adminCountUsers');
  if (elSongs) elSongs.textContent = state.songs.length;
  if (elSingers) elSingers.textContent = state.singers.length;
  if (elAlbums) elAlbums.textContent = state.albums.length;
  if (elTypes) elTypes.textContent = state.types.length;
  if (elUsers) elUsers.textContent = state.users.length;

  // Bảng "Bài hát mới nhất" ngay tại trang Dashboard
  const previewBody = document.getElementById('adminDashboardSongsPreviewBody');
  if (previewBody) {
    const latestSongs = [...state.songs].sort((a, b) => b.id - a.id).slice(0, 8);
    previewBody.innerHTML = latestSongs.map(s => `
      <tr>
        <td>${s.id}</td>
        <td style="font-weight:600; color:#fff">${s.title}</td>
        <td>${s.singerName || 'Chưa rõ'}</td>
        <td>${s.typeName || 'Chưa rõ'}</td>
        <td style="color:var(--green)">${(s.plays || 0).toLocaleString()}</td>
      </tr>
    `).join('');
  }

  // Tables
  renderAdminSongsTable();
  renderAdminSingersTable();
  renderAdminAlbumsTable();
  renderAdminTypesTable();
  renderAdminUsersTable();
}

function renderAdminSongsTable(filterText = '') {
  const tbody = document.getElementById('adminSongsTableBody');
  if (!tbody) return;

  let list = state.songs;
  if (filterText) {
    const f = filterText.toLowerCase();
    list = list.filter(s => s.title.toLowerCase().includes(f) || (s.singerName && s.singerName.toLowerCase().includes(f)));
  }

  tbody.innerHTML = list.map(s => {
    const albName = s.albumName || (s.albumId ? (state.albums.find(a => a.id === s.albumId)?.albumName || 'Đĩa đơn') : 'Đĩa đơn');
    return `
      <tr>
        <td>${s.id}</td>
        <td>
          <img src="${s.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'}" style="width:36px; height:36px; border-radius:6px; object-fit:cover"/>
        </td>
        <td style="font-weight:600; color:#fff">${s.title}</td>
        <td>${s.singerName || 'Chưa rõ'}</td>
        <td><span class="btn-admin-pill" style="font-size:11px">${s.typeName || 'Hip-Hop'}</span></td>
        <td>${albName}</td>
        <td style="color:var(--green)">${(s.plays || 0).toLocaleString()}</td>
        <td style="text-align:right; white-space:nowrap">
          <button class="btn-admin-action secondary" style="padding:4px 10px; font-size:11px; color:#60a5fa; margin-right:4px" onclick="adminOpenEditSongModal(${s.id})">✏️ Sửa</button>
          <button class="btn-admin-action secondary" style="padding:4px 10px; font-size:11px; color:#ef4444" onclick="adminDeleteSong(${s.id})">🗑 Xóa</button>
        </td>
      </tr>
    `;
  }).join('');
}

document.getElementById('adminSongFilterInp')?.addEventListener('input', e => {
  renderAdminSongsTable(e.target.value);
});

async function adminDeleteSong(id) {
  if (!confirm(`Bạn có chắc muốn xóa bài hát ID ${id}?`)) return;
  try {
    const res = await safeFetch(`${API_BASE}/songs/${id}`, { method: 'DELETE' });
    if (res && !res.ok) {
      return;
    }
  } catch (e) { }

  state.songs = state.songs.filter(s => s.id !== id);
  state.favorites = state.favorites.filter(fid => fid !== id);
  state.playlists.forEach(pl => {
    if (Array.isArray(pl.songIds)) {
      pl.songIds = pl.songIds.filter(sid => sid !== id);
      pl.totalSongs = pl.songIds.length;
    }
  });
  renderAdminDashboard();
  renderHomeSongs();
  renderSearchAll();
  showToast(`Đã xóa bài hát ID ${id}`);
}

function renderAdminSingersTable() {
  const tbody = document.getElementById('adminSingersTableBody');
  if (!tbody) return;
  tbody.innerHTML = state.singers.map(art => `
    <tr>
      <td>${art.id}</td>
      <td>
        <img src="${art.avatar || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'}" style="width:36px; height:36px; border-radius:50%; object-fit:cover"/>
      </td>
      <td style="font-weight:600; color:#fff">${art.name}</td>
      <td style="font-size:12px; color:var(--muted2); max-width:300px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${art.bio || ''}</td>
      <td style="text-align:right; white-space:nowrap">
        <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#60a5fa; margin-right:4px" onclick="adminOpenEditSingerModal(${art.id})">✏️ Sửa</button>
        <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#ef4444" onclick="adminDeleteSinger(${art.id})">🗑 Xóa</button>
      </td>
    </tr>
  `).join('');
}

async function adminDeleteSinger(id) {
  const singer = state.singers.find(s => s.id === id);
  const songsOfSinger = state.songs.filter(s => s.singerId === id || (singer && s.singerName === singer.name));
  if (songsOfSinger.length > 0) {
    showToast(`Không thể xóa ca sĩ "${singer ? singer.name : id}" vì đang có ${songsOfSinger.length} bài hát thuộc ca sĩ này! Vui lòng xóa bài hát trước.`, true);
    return;
  }
  if (!confirm(`Bạn có chắc muốn xóa ca sĩ ID ${id}?`)) return;
  try {
    const res = await safeFetch(`${API_BASE}/singers/${id}`, { method: 'DELETE' });
    if (res && !res.ok) {
      return;
    }
  } catch (e) { }
  state.singers = state.singers.filter(s => s.id !== id);
  renderAdminDashboard();
  renderHomeArtists();
  populateSongFormSelects();
  showToast(`Đã xóa ca sĩ ID ${id}`);
}

function renderAdminAlbumsTable() {
  const tbody = document.getElementById('adminAlbumsTableBody');
  if (!tbody) return;
  tbody.innerHTML = state.albums.map(alb => {
    const dateStr = alb.createdAt ? String(alb.createdAt).split('T')[0] : '2024';
    return `
      <tr>
        <td>${alb.id}</td>
        <td>
          <img src="${alb.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'}" style="width:36px; height:36px; border-radius:6px; object-fit:cover"/>
        </td>
        <td style="font-weight:600; color:#fff">${alb.albumName}</td>
        <td>${alb.singerName || 'Ca sĩ'}</td>
        <td style="color:var(--muted2); font-size:12px">${dateStr}</td>
        <td style="text-align:right; white-space:nowrap">
          <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#60a5fa; margin-right:4px" onclick="adminOpenEditAlbumModal(${alb.id})">✏️ Sửa</button>
          <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#ef4444" onclick="adminDeleteAlbum(${alb.id})">🗑 Xóa</button>
        </td>
      </tr>
    `;
  }).join('');
}

async function adminDeleteAlbum(id) {
  if (!confirm(`Bạn có chắc muốn xóa album ID ${id}?`)) return;
  try {
    const res = await safeFetch(`${API_BASE}/albums/${id}`, { method: 'DELETE' });
    if (res && !res.ok) {
      return;
    }
  } catch (e) { }
  state.albums = state.albums.filter(a => a.id !== id);
  state.songs.forEach(s => {
    if (s.albumId === id) {
      s.albumId = null;
      s.albumName = null;
    }
  });
  renderAdminDashboard();
  renderHomeAlbums();
  populateSongFormSelects();
  showToast(`Đã xóa album ID ${id}`);
}

function renderAdminTypesTable() {
  const tbody = document.getElementById('adminTypesTableBody');
  if (!tbody) return;
  tbody.innerHTML = state.types.map(t => {
    const tid = t.id ?? t.Id;
    const tname = t.typeName ?? t.TypeName;
    const count = t.totalSongs ?? t.TotalSongs ?? state.songs.filter(s => s.typeId === tid || s.typeName === tname).length;
    return `
      <tr>
        <td>${tid}</td>
        <td>
          <img src="${t.imageUrl ?? t.ImageUrl ?? 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad'}" style="width:36px; height:36px; border-radius:6px; object-fit:cover"/>
        </td>
        <td style="font-weight:600; color:#fff">${tname} <span style="font-size:11px; color:var(--muted2); font-weight:400">(${count} bài hát)</span></td>
        <td style="text-align:right; white-space:nowrap">
          <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#60a5fa; margin-right:4px" onclick="adminOpenEditTypeModal(${tid})">✏️ Sửa</button>
          <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#ef4444" onclick="adminDeleteType(${tid})">🗑 Xóa</button>
        </td>
      </tr>
    `;
  }).join('');
}

async function adminDeleteType(id) {
  const typeObj = state.types.find(t => (t.id ?? t.Id) === id);
  const tname = typeObj ? (typeObj.typeName ?? typeObj.TypeName) : '';
  const songsOfType = state.songs.filter(s => s.typeId === id || (tname && s.typeName === tname));
  if (songsOfType.length > 0) {
    showToast(`Không thể xóa thể loại "${tname || id}" vì đang có ${songsOfType.length} bài hát thuộc thể loại này!`, true);
    return;
  }
  if (!confirm(`Bạn có chắc muốn xóa thể loại ID ${id}?`)) return;
  try {
    const res = await safeFetch(`${API_BASE}/types/${id}`, { method: 'DELETE' });
    if (res && !res.ok) return;
  } catch (e) { }
  state.types = state.types.filter(t => (t.id ?? t.Id) !== id);
  renderAdminDashboard();
  renderHomeGenres();
  populateSongFormSelects();
  showToast(`Đã xóa thể loại ID ${id}`);
}

function renderAdminUsersTable() {
  const tbody = document.getElementById('adminUsersTableBody');
  if (!tbody) return;
  tbody.innerHTML = state.users.map(u => {
    const dateStr = u.createdAt ? String(u.createdAt).split('T')[0] : '2026-11-24';
    return `
      <tr>
        <td>${u.id}</td>
        <td style="font-weight:600; color:#fff">${u.username}</td>
        <td>${u.fullName || ''}</td>
        <td>
          <span class="btn-admin-pill" style="${u.level === 1 ? 'border-color:var(--green); color:var(--green)' : ''}">
            ${u.level === 1 ? 'Admin (Level 1)' : 'Thành viên (Level 0)'}
          </span>
        </td>
        <td style="color:var(--muted2); font-size:12px">${dateStr}</td>
        <td style="text-align:right">
          ${u.username !== 'admin' && u.level !== 1 ? `
            <button class="btn-admin-action secondary" style="padding:4px 8px; font-size:11px; color:#ef4444" onclick="adminDeleteUser(${u.id})">🗑 Xóa</button>
          ` : '<span style="font-size:11px; color:var(--muted)">Quản trị hệ thống</span>'}
        </td>
      </tr>
    `;
  }).join('');
}

async function adminDeleteUser(id) {
  if (!confirm(`Bạn có chắc muốn xóa tài khoản người dùng ID ${id}?`)) return;
  try {
    const res = await safeFetch(`${API_BASE}/auth/users/${id}`, { method: 'DELETE' });
    if (res && !res.ok) {
      const err = await res.json().catch(() => null);
      showToast(err?.message || 'Không thể xóa tài khoản này!', true);
      return;
    }
  } catch (e) { }
  state.users = state.users.filter(u => u.id !== id);
  renderAdminDashboard();
  showToast(`Đã xóa tài khoản ID ${id}`);
}

// ── 14. ADMIN MODAL ACTIONS ──

function populateSongFormSelects() {
  const singerSelect = document.getElementById('inpSongSinger');
  const typeSelect = document.getElementById('inpSongType');
  const albumSelect = document.getElementById('inpSongAlbum');
  const albSingerSelect = document.getElementById('inpAlbumSinger');

  if (singerSelect) {
    singerSelect.innerHTML = state.singers.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  }
  if (typeSelect) {
    typeSelect.innerHTML = state.types.map(t => `<option value="${t.id}">${t.typeName}</option>`).join('');
  }
  if (albumSelect) {
    albumSelect.innerHTML = '<option value="">-- Đĩa Đơn (Single - Không có Album) --</option>' +
      state.albums.map(a => `<option value="${a.id}">${a.albumName}</option>`).join('');
  }
  if (albSingerSelect) {
    albSingerSelect.innerHTML = state.singers.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  }
}

let editingSongId = null;
let editingSingerId = null;
let editingAlbumId = null;
let editingTypeId = null;

// Open modals (Chế độ Thêm Mới)
document.getElementById('btnAdminQuickAddSong')?.addEventListener('click', () => {
  editingSongId = null;
  populateSongFormSelects();
  document.getElementById('formAddSong')?.reset();
  const titleEl = document.querySelector('#modalAddSong .sw-modal-title');
  if (titleEl) titleEl.textContent = 'Thêm Bài Hát Mới (Upload Audio MP3)';
  document.getElementById('btnSubmitSongUpload').textContent = '🚀 Tải Lên & Lưu Vào CSDL';
  document.getElementById('modalAddSong').classList.add('show', 'active');
});
document.getElementById('btnOpenAddSongModalFromTab')?.addEventListener('click', () => {
  editingSongId = null;
  populateSongFormSelects();
  document.getElementById('formAddSong')?.reset();
  const titleEl = document.querySelector('#modalAddSong .sw-modal-title');
  if (titleEl) titleEl.textContent = 'Thêm Bài Hát Mới (Upload Audio MP3)';
  document.getElementById('btnSubmitSongUpload').textContent = '🚀 Tải Lên & Lưu Vào CSDL';
  document.getElementById('modalAddSong').classList.add('show', 'active');
});
document.getElementById('btnAdminAddSinger')?.addEventListener('click', () => {
  editingSingerId = null;
  document.getElementById('formAddArtist')?.reset();
  const titleEl = document.querySelector('#modalAddArtist .sw-modal-title');
  if (titleEl) titleEl.textContent = 'Thêm Ca Sĩ / Nghệ Sĩ Mới';
  document.getElementById('modalAddArtist').classList.add('show', 'active');
});
document.getElementById('btnAdminAddAlbum')?.addEventListener('click', () => {
  editingAlbumId = null;
  populateSongFormSelects();
  document.getElementById('formAddAlbum')?.reset();
  const titleEl = document.querySelector('#modalAddAlbum .sw-modal-title');
  if (titleEl) titleEl.textContent = 'Tạo Album Mới';
  document.getElementById('modalAddAlbum').classList.add('show', 'active');
});
document.getElementById('btnAdminAddType')?.addEventListener('click', () => {
  editingTypeId = null;
  document.getElementById('formAddType')?.reset();
  const titleEl = document.querySelector('#modalAddType .sw-modal-title');
  if (titleEl) titleEl.textContent = 'Thêm Thể Loại Nhạc Mới';
  document.getElementById('modalAddType').classList.add('show', 'active');
});

// Open modals (Chế độ Sửa - PUT)
function adminOpenEditSongModal(id) {
  const song = state.songs.find(s => s.id === id);
  if (!song) return;
  editingSongId = id;
  populateSongFormSelects();
  const titleEl = document.querySelector('#modalAddSong .sw-modal-title');
  if (titleEl) titleEl.textContent = `Chỉnh Sửa Bài Hát #${id} (UC13)`;
  document.getElementById('inpSongTitle').value = song.title || '';
  if (song.singerId) document.getElementById('inpSongSinger').value = song.singerId;
  if (song.typeId) document.getElementById('inpSongType').value = song.typeId;
  document.getElementById('inpSongAlbum').value = song.albumId || '';
  document.getElementById('inpSongDuration').value = song.duration || 180;
  if (document.getElementById('inpSongAudioUrl')) document.getElementById('inpSongAudioUrl').value = song.audioUrl || '';
  if (document.getElementById('inpSongCoverUrl')) document.getElementById('inpSongCoverUrl').value = song.coverUrl || '';
  document.getElementById('btnSubmitSongUpload').textContent = '💾 Lưu Cập Nhật Bài Hát';
  document.getElementById('modalAddSong').classList.add('show', 'active');
}

function adminOpenEditSingerModal(id) {
  const singer = state.singers.find(s => (s.id ?? s.Id) === id);
  if (!singer) return;
  editingSingerId = id;
  const titleEl = document.querySelector('#modalAddArtist .sw-modal-title');
  if (titleEl) titleEl.textContent = `Chỉnh Sửa Ca Sĩ #${id} (UC19)`;
  document.getElementById('inpArtistName').value = singer.name ?? singer.Name ?? '';
  document.getElementById('inpArtistAvatar').value = singer.avatar ?? singer.Avatar ?? '';
  document.getElementById('inpArtistBio').value = singer.bio ?? singer.Bio ?? '';
  document.getElementById('modalAddArtist').classList.add('show', 'active');
}

function adminOpenEditAlbumModal(id) {
  const alb = state.albums.find(a => (a.id ?? a.Id) === id);
  if (!alb) return;
  editingAlbumId = id;
  populateSongFormSelects();
  const titleEl = document.querySelector('#modalAddAlbum .sw-modal-title');
  if (titleEl) titleEl.textContent = `Chỉnh Sửa Album #${id}`;
  document.getElementById('inpAlbumName').value = alb.albumName ?? alb.AlbumName ?? '';
  if (alb.singerId ?? alb.SingerId) document.getElementById('inpAlbumSinger').value = alb.singerId ?? alb.SingerId;
  document.getElementById('inpAlbumCoverUrl').value = alb.coverUrl ?? alb.CoverUrl ?? '';
  document.getElementById('modalAddAlbum').classList.add('show', 'active');
}

function adminOpenEditTypeModal(id) {
  const t = state.types.find(x => (x.id ?? x.Id) === id);
  if (!t) return;
  editingTypeId = id;
  const titleEl = document.querySelector('#modalAddType .sw-modal-title');
  if (titleEl) titleEl.textContent = `Chỉnh Sửa Thể Loại #${id} (UC16)`;
  document.getElementById('inpTypeName').value = t.typeName ?? t.TypeName ?? '';
  document.getElementById('inpTypeImageUrl').value = t.imageUrl ?? t.ImageUrl ?? '';
  document.getElementById('modalAddType').classList.add('show', 'active');
}

// Submit Add / Edit Song Form
async function handleAddSongSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('inpSongTitle').value.trim();
  const singerId = parseInt(document.getElementById('inpSongSinger').value);
  const typeId = parseInt(document.getElementById('inpSongType').value);
  const albumVal = document.getElementById('inpSongAlbum').value;
  const albumId = albumVal ? parseInt(albumVal) : null;
  const duration = parseInt(document.getElementById('inpSongDuration').value) || 180;
  const fileAudio = document.getElementById('inpSongAudioFile').files[0];
  const fileCover = document.getElementById('inpSongCoverFile').files[0];
  const inputAudioUrl = document.getElementById('inpSongAudioUrl')?.value.trim() || '';
  const inputCoverUrl = document.getElementById('inpSongCoverUrl')?.value.trim() || '';

  const singer = state.singers.find(s => (s.id ?? s.Id) === singerId);
  const type = state.types.find(t => (t.id ?? t.Id) === typeId);
  const album = albumId ? state.albums.find(a => (a.id ?? a.Id) === albumId) : null;
  const fallbackCover = inputCoverUrl || (album ? (album.coverUrl ?? album.CoverUrl) : 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4');

  // Chế độ Sửa bài hát (PUT /api/songs/{id} hoặc PUT /api/songs/{id}/upload - UC13)
  if (editingSongId) {
    const existing = state.songs.find(s => s.id === editingSongId);
    const updatePayload = {
      title,
      singerId,
      typeId,
      albumId,
      duration,
      audioUrl: inputAudioUrl || existing?.audioUrl || SEED_DATA.songs[0].audioUrl,
      coverUrl: inputCoverUrl || existing?.coverUrl || fallbackCover
    };

    const btnEdit = document.getElementById('btnSubmitSongUpload');
    if (btnEdit) {
      btnEdit.disabled = true;
      btnEdit.textContent = '⏳ Đang cập nhật bài hát...';
    }

    let savedSong = null;
    try {
      let res = null;
      if (fileAudio || fileCover) {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('singerId', singerId);
        formData.append('typeId', typeId);
        if (albumId) formData.append('albumId', albumId);
        formData.append('duration', duration);
        formData.append('audioUrl', updatePayload.audioUrl);
        formData.append('coverUrl', updatePayload.coverUrl);
        if (fileAudio) formData.append('fileAudio', fileAudio);
        if (fileCover) formData.append('fileCover', fileCover);

        res = await safeFetch(`${API_BASE}/songs/${editingSongId}/upload`, {
          method: 'PUT',
          body: formData
        });
      } else {
        res = await safeFetch(`${API_BASE}/songs/${editingSongId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatePayload)
        });
      }

      if (res && !res.ok) return;
      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        savedSong = data?.song ?? data;
      }
    } catch (err) {
      return;
    } finally {
      if (btnEdit) {
        btnEdit.disabled = false;
        btnEdit.textContent = '💾 Lưu Cập Nhật Bài Hát';
      }
    }

    if (existing) {
      existing.title = title;
      existing.singerId = singerId;
      existing.singerName = singer ? (singer.name ?? singer.Name) : existing.singerName;
      existing.typeId = typeId;
      existing.typeName = type ? (type.typeName ?? type.TypeName) : existing.typeName;
      existing.albumId = albumId;
      existing.albumName = album ? (album.albumName ?? album.AlbumName) : null;
      existing.duration = duration;
      existing.audioUrl = savedSong?.audioUrl ?? savedSong?.AudioUrl ?? updatePayload.audioUrl;
      existing.coverUrl = savedSong?.coverUrl ?? savedSong?.CoverUrl ?? updatePayload.coverUrl;
    }
    editingSongId = null;
    closeModal('modalAddSong');
    document.getElementById('formAddSong').reset();
    renderAdminDashboard();
    renderHomeSongs();
    renderSearchAll();
    showToast(`Đã cập nhật thông tin bài hát "${title}"!`);
    return;
  }

  if (!fileAudio && !inputAudioUrl) {
    showToast('Vui lòng chọn file nhạc MP3 hoặc nhập link URL nhạc!', true);
    return;
  }

  const btnSubmit = document.getElementById('btnSubmitSongUpload');
  btnSubmit.disabled = true;
  btnSubmit.textContent = '⏳ Đang lưu vào CSDL...';

  let newSong = {
    id: Date.now(),
    title,
    duration,
    plays: 0,
    singerId,
    singerName: singer ? singer.name : 'Chưa rõ',
    typeId,
    typeName: type ? type.typeName : 'Chưa rõ',
    albumId,
    albumName: album ? album.albumName : null,
    audioUrl: fileAudio ? URL.createObjectURL(fileAudio) : inputAudioUrl,
    coverUrl: fileCover ? URL.createObjectURL(fileCover) : fallbackCover
  };

  try {
    let res = null;
    if (fileAudio) {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('singerId', singerId);
      formData.append('typeId', typeId);
      if (albumId) formData.append('albumId', albumId);
      formData.append('duration', duration);
      formData.append('fileAudio', fileAudio);
      if (fileCover) formData.append('fileCover', fileCover);

      // Thử upload Multipart lên Supabase/Local trước; nếu lỗi thì lưu bản ghi qua endpoint JSON của SongsController
      const uploadHeaders = {};
      const uploadToken = localStorage.getItem('sw_token');
      if (uploadToken) uploadHeaders['Authorization'] = `Bearer ${uploadToken}`;
      res = await fetch(`${API_BASE}/songs`, {
        method: 'POST',
        headers: uploadHeaders,
        body: formData
      });
      if (!res.ok) {
        const fallbackPayload = {
          title,
          singerId,
          typeId,
          duration,
          audioUrl: inputAudioUrl || SEED_DATA.songs[0].audioUrl,
          coverUrl: fallbackCover
        };
        if (albumId && albumId >= 1) fallbackPayload.albumId = albumId;
        res = await safeFetch(`${API_BASE}/songs/json`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(fallbackPayload)
        });
      }
    } else {
      const payload = {
        title,
        singerId,
        typeId,
        duration,
        audioUrl: inputAudioUrl,
        coverUrl: fallbackCover
      };
      if (albumId && albumId >= 1) payload.albumId = albumId;

      res = await safeFetch(`${API_BASE}/songs/json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }

    if (res && res.ok) {
      const data = await res.json();
      const saved = data.song ?? data;
      if (saved) {
        newSong = {
          ...newSong,
          id: saved.id ?? saved.Id ?? newSong.id,
          audioUrl: saved.audioUrl ?? saved.AudioUrl ?? newSong.audioUrl,
          coverUrl: saved.coverUrl ?? saved.CoverUrl ?? newSong.coverUrl
        };
      }
    } else if (res && !res.ok) {
      btnSubmit.disabled = false;
      btnSubmit.textContent = '🚀 Tải Lên & Lưu Vào CSDL';
      return;
    }
  } catch (err) {
    console.log('API upload error, saved into memory session.');
  }

  btnSubmit.disabled = false;
  btnSubmit.textContent = '🚀 Tải Lên & Lưu Vào CSDL';

  state.songs.unshift(newSong);
  closeModal('modalAddSong');
  document.getElementById('formAddSong').reset();
  renderAdminDashboard();
  renderHomeSongs();
  renderSearchAll();
  showToast(`Đã thêm thành công bài hát "${title}"!`);
}

// Submit Add / Edit Artist Form
async function handleAddArtistSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('inpArtistName').value.trim();
  const avatar = document.getElementById('inpArtistAvatar').value.trim() || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';
  const bio = document.getElementById('inpArtistBio').value.trim();

  if (editingSingerId) {
    try {
      const res = await safeFetch(`${API_BASE}/singers/${editingSingerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, avatar, bio })
      });
      if (res && !res.ok) return;
    } catch (err) { }

    const existing = state.singers.find(s => (s.id ?? s.Id) === editingSingerId);
    if (existing) {
      existing.name = name;
      existing.avatar = avatar;
      existing.bio = bio;
    }
    state.songs.forEach(s => { if (s.singerId === editingSingerId) s.singerName = name; });
    state.albums.forEach(a => { if ((a.singerId ?? a.SingerId) === editingSingerId) a.singerName = name; });
    editingSingerId = null;
    closeModal('modalAddArtist');
    document.getElementById('formAddArtist').reset();
    renderAdminDashboard();
    renderHomeArtists();
    renderHomeAlbums();
    renderHomeSongs();
    populateSongFormSelects();
    showToast(`Đã cập nhật thông tin ca sĩ "${name}"!`);
    return;
  }

  const newSinger = {
    id: Date.now(),
    name,
    avatar,
    bio
  };

  try {
    const res = await safeFetch(`${API_BASE}/singers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, avatar, bio })
    });
    if (res && res.ok) {
      const data = await res.json();
      const created = data.singer ?? data;
      if (created && (created.id ?? created.Id)) {
        newSinger.id = created.id ?? created.Id;
      }
    } else if (res && !res.ok) {
      return;
    }
  } catch (err) { }

  state.singers.push(newSinger);
  closeModal('modalAddArtist');
  document.getElementById('formAddArtist').reset();
  renderAdminDashboard();
  renderHomeArtists();
  populateSongFormSelects();
  showToast(`Đã thêm nghệ sĩ "${name}" thành công!`);
}

// Submit Add / Edit Album Form
async function handleAddAlbumSubmit(e) {
  e.preventDefault();
  const albumName = document.getElementById('inpAlbumName').value.trim();
  const singerId = parseInt(document.getElementById('inpAlbumSinger').value);
  const coverUrl = document.getElementById('inpAlbumCoverUrl').value.trim() || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4';
  const singer = state.singers.find(s => (s.id ?? s.Id) === singerId);

  if (editingAlbumId) {
    try {
      const res = await safeFetch(`${API_BASE}/albums/${editingAlbumId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ albumName, singerId, coverUrl })
      });
      if (res && !res.ok) return;
    } catch (err) { }

    const existing = state.albums.find(a => (a.id ?? a.Id) === editingAlbumId);
    if (existing) {
      existing.albumName = albumName;
      existing.singerId = singerId;
      existing.singerName = singer ? (singer.name ?? singer.Name) : existing.singerName;
      existing.coverUrl = coverUrl;
    }
    state.songs.forEach(s => { if (s.albumId === editingAlbumId) s.albumName = albumName; });
    editingAlbumId = null;
    closeModal('modalAddAlbum');
    document.getElementById('formAddAlbum').reset();
    renderAdminDashboard();
    renderHomeAlbums();
    populateSongFormSelects();
    showToast(`Đã cập nhật Album "${albumName}"!`);
    return;
  }

  const newAlbum = {
    id: Date.now(),
    albumName,
    singerId,
    singerName: singer ? singer.name : 'Ca sĩ',
    coverUrl,
    createdAt: new Date().toISOString().split('T')[0]
  };

  try {
    const res = await safeFetch(`${API_BASE}/albums`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ albumName, singerId, coverUrl })
    });
    if (res && res.ok) {
      const data = await res.json();
      const created = data.album ?? data;
      if (created && (created.id ?? created.Id)) {
        newAlbum.id = created.id ?? created.Id;
      }
    } else if (res && !res.ok) {
      return;
    }
  } catch (err) { }

  state.albums.push(newAlbum);
  closeModal('modalAddAlbum');
  document.getElementById('formAddAlbum').reset();
  renderAdminDashboard();
  renderHomeAlbums();
  populateSongFormSelects();
  showToast(`Đã xuất bản Album "${albumName}"!`);
}

// Submit Add / Edit Type Form (TypesController: POST / PUT /api/types)
async function handleAddTypeSubmit(e) {
  e.preventDefault();
  const typeName = document.getElementById('inpTypeName').value.trim();
  const imageUrl = document.getElementById('inpTypeImageUrl').value.trim() || 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad';
  if (!typeName) return;

  if (editingTypeId) {
    try {
      const res = await safeFetch(`${API_BASE}/types/${editingTypeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ typeName, imageUrl })
      });
      if (res && !res.ok) return;
    } catch (err) { }

    const existing = state.types.find(t => (t.id ?? t.Id) === editingTypeId);
    if (existing) {
      existing.typeName = typeName;
      existing.imageUrl = imageUrl;
    }
    state.songs.forEach(s => { if (s.typeId === editingTypeId) s.typeName = typeName; });
    editingTypeId = null;
    closeModal('modalAddType');
    document.getElementById('formAddType').reset();
    renderAdminDashboard();
    renderHomeGenres();
    populateSongFormSelects();
    showToast(`Đã cập nhật thể loại "${typeName}"!`);
    return;
  }

  const newType = {
    id: Date.now(),
    typeName,
    imageUrl
  };

  try {
    const res = await safeFetch(`${API_BASE}/types`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ typeName, imageUrl })
    });
    if (res && res.ok) {
      const data = await res.json();
      const created = data.type ?? data;
      if (created && (created.id ?? created.Id)) {
        newType.id = created.id ?? created.Id;
      }
    } else if (res && !res.ok) {
      const err = await res.json().catch(() => null);
      showToast(err?.message || 'Không thể thêm thể loại mới!', true);
      return;
    }
  } catch (err) { }

  state.types.push(newType);
  closeModal('modalAddType');
  document.getElementById('formAddType').reset();
  renderAdminDashboard();
  renderHomeGenres();
  populateSongFormSelects();
  showToast(`Đã thêm thể loại "${typeName}" thành công!`);
}

// ── 15. UTILITIES ──
function formatDuration(sec) {
  const s = Math.floor(sec || 0);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

// Chặn truy cập trái phép nếu gõ trực tiếp #admin trên thanh địa chỉ URL
function checkUrlAdminGuard() {
  if (window.location.hash.toLowerCase().includes('admin')) {
    if (!state.currentUser || state.currentUser.level !== 1) {
      history.replaceState(null, '', window.location.pathname);
      document.body.classList.remove('admin-mode');
      showToast('🔒 Vui lòng đăng nhập tài khoản Quản trị viên (Level 1) để truy cập!', true);
      openAuthModal('login', true);
    } else {
      router.go('admin');
    }
  }
}

window.addEventListener('hashchange', checkUrlAdminGuard);

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', async () => {
  await loadInitialData();
  checkUrlAdminGuard();

  // Đóng modal khi click ra ngoài backdrop
  document.querySelectorAll('.sw-modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('show', 'active');
      }
    });
  });
});
