/* FILE: assets/js/app.js - FIXED HOÀN CHỈNH */

const COVER_MAP = {
    1:  'assets/images/daohaitac.jpg',
    2:  'assets/images/conan.jpg',
    3:  'assets/images/chuthuat.jpg',
    4:  'assets/images/kny.jpg',
    5:  'assets/images/onepuch.jpg',
    6:  'assets/images/toanchucphapsu.jpg',
    7:  'assets/images/lufy.webp',
    8:  'assets/images/onepuch.jpg',
    9:  'assets/images/chuthuat.jpg',
    10: 'assets/images/nguyenton.jpg',
    11: 'assets/images/solo.jpg',
    12: 'assets/images/conan.jpg',
    13: 'assets/images/chuthuat.jpg',
    14: 'assets/images/onepuch.jpg',
    15: 'assets/images/nguyenton.jpg',
    16: 'assets/images/yeuthanky.jpg',
    17: 'assets/images/chuthuat.jpg',
    18: 'assets/images/nguyenton.jpg',
    19: 'assets/images/bachluyen.jpg',
    20: 'assets/images/daohaitac.jpg',
    21: 'assets/images/solo.jpg',
    22: 'assets/images/nguyenton.jpg',
    23: 'assets/images/nguyenton.jpg',
    24: 'assets/images/conan.jpg',
    25: 'assets/images/dauphathuong.jpg',
    26: 'assets/images/nguyenton.jpg',
};

function getComicImage(comic) {
    const id = parseInt(comic.id);
    // Kiểm tra cả 'image' và 'cover' (DB dùng tên khác nhau)
    const dbImg = (comic.image || comic.cover || '').trim();

    // Ảnh từ DB là relative path /uploads/... → thêm backend URL
    if (dbImg.startsWith('/uploads/')) {
        return 'https://truyen-backend.onrender.com' + dbImg;
    }

    // Kiểm tra URL ảnh có hợp lệ không
    const isBadUrl = !dbImg ||
        dbImg.includes('localhost:5000') ||
        dbImg.includes('mangadex.org') ||
        dbImg.includes('otruyenapi.com') ||
        dbImg.includes('placehold.co') ||
        dbImg.startsWith('https://placehold');

    // Ảnh từ DB hợp lệ → dùng luôn
    if (!isBadUrl) return dbImg;

    // Fallback 1: COVER_MAP (truyện cũ id 1-26)
    if (COVER_MAP[id]) return COVER_MAP[id];

    // Fallback 2: comicsData local
    if (typeof comicsData !== 'undefined') {
        const local = comicsData.find(c => c.id == id);
        if (local && local.image && !local.image.includes('placehold') && !local.image.includes('localhost:5000')) {
            return local.image;
        }
    }

    // Fallback cuối: placeholder có tên truyện (đẹp hơn ảnh xám trắng)
    const title = encodeURIComponent((comic.title || 'No Image').substring(0, 15));
    return 'https://placehold.co/200x300/e63946/ffffff?text=' + title;
}

const App = {
    dataSource: 'local',
    _initDone: false,

    init: async function () {
        if (this._initDone) return;
        this._initDone = true;
        try {
            const ctrl = new AbortController();
            const t = setTimeout(() => ctrl.abort(), 2000);
            const res = await fetch('https://truyen-backend.onrender.com/api/comics', { signal: ctrl.signal });
            clearTimeout(t);
            if (res.ok) this.dataSource = 'api';
        } catch {
            this.dataSource = 'local';
        }
    },

    getComics: async function (category) {
        if (this.dataSource === 'api') {
            try {
                const url = (category && category !== 'All')
                    ? `https://truyen-backend.onrender.com/api/comics?category=${encodeURIComponent(category)}`
                    : `https://truyen-backend.onrender.com/api/comics`;
                const ctrl = new AbortController();
                const t = setTimeout(() => ctrl.abort(), 4000);
                const res = await fetch(url, { signal: ctrl.signal });
                clearTimeout(t);
                const r = await res.json();
                if (r.success && r.data && r.data.length > 0) {
                    return r.data.map(c => ({ ...c, image: getComicImage(c) }));
                }
            } catch {}
        }
        if (typeof comicsData !== 'undefined' && comicsData.length > 0) {
            if (category && category !== 'All') return comicsData.filter(c => c.category === category);
            return comicsData;
        }
        return [];
    },

    getComic: async function (id) {
        if (this.dataSource === 'api') {
            try {
                const res = await fetch(`https://truyen-backend.onrender.com/api/comics/${id}`);
                const r = await res.json();
                if (r.success && r.data) return { ...r.data, image: getComicImage(r.data) };
            } catch {}
        }
        return (typeof comicsData !== 'undefined') ? (comicsData.find(c => c.id == id) || null) : null;
    },

    getChapters: async function (id, totalChapters) {
        if (this.dataSource === 'api') {
            try {
                const res = await fetch(`https://truyen-backend.onrender.com/api/comics/${id}/chapters`);
                const r = await res.json();
                if (r.success && r.data && r.data.length > 0) return r.data;
            } catch {}
        }
        const n = totalChapters || 100;
        return Array.from({ length: n }, (_, i) => ({ chapter_number: n - i, created_at: null }));
    },

    getComments: async function (id) {
        if (this.dataSource === 'api') {
            try {
                const res = await fetch(`https://truyen-backend.onrender.com/api/comics/${id}/comments`);
                const r = await res.json();
                if (r.success) return r.data;
            } catch {}
        }
        return [];
    },

    postComment: async function (id, content) {
        const token = (function() { try { return JSON.parse(localStorage.getItem('currentUser'))?.token || ''; } catch { return ''; } })();
        if (this.dataSource === 'api') {
            try {
                const res = await fetch(`https://truyen-backend.onrender.com/api/comics/${id}/comments`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ content, parentId: null })
                });
                return await res.json();
            } catch {}
        }
        return { success: true };
    },

    deleteComic: async function (id) {
        if (this.dataSource === 'api') {
            try {
                const token = JSON.parse(localStorage.getItem('currentUser'))?.token || '';
                const res = await fetch(`https://truyen-backend.onrender.com/api/admin/comics/${id}`, {
                    method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
                });
                return await res.json();
            } catch {}
        }
        if (typeof comicsData !== 'undefined') {
            const idx = comicsData.findIndex(c => c.id == id);
            if (idx !== -1) comicsData.splice(idx, 1);
        }
        return { success: true };
    },

    addChapter: async function (comicId, chapterNumber, content) {
        if (this.dataSource === 'api') {
            try {
                const token = JSON.parse(localStorage.getItem('currentUser'))?.token || '';
                const res = await fetch(`https://truyen-backend.onrender.com/api/admin/comics/${comicId}/chapters`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ chapterNumber, content })
                });
                return await res.json();
            } catch {}
        }
        return { success: true };
    }
};