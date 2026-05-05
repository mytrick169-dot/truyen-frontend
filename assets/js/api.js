/* FILE: assets/js/api.js */
const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:5000/api'
    : 'https://truyen-backend.onrender.com/api';

const getToken = () => {
    try { return JSON.parse(localStorage.getItem('currentUser'))?.token || ''; }
    catch { return ''; }
};

const authHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
});

const comicAPI = {
    // ===== TRUYỆN =====
    getAll: async (category='') => {
        try {
            const url = category && category!=='All'
                ? `${API_BASE}/comics?category=${encodeURIComponent(category)}`
                : `${API_BASE}/comics`;
            const r = await (await fetch(url, { headers: authHeaders() })).json();
            return r.success ? r.data : [];
        } catch { return []; }
    },
    getOne: async (id) => {
        try {
            const r = await (await fetch(`${API_BASE}/comics/${id}`, { headers: authHeaders() })).json();
            return r.success ? r.data : null;
        } catch { return null; }
    },
    getChapters: async (id) => {
        try {
            const r = await (await fetch(`${API_BASE}/comics/${id}/chapters`, { headers: authHeaders() })).json();
            return r.success ? r.data : [];
        } catch { return []; }
    },

    // ===== VIEWS — mỗi lần xem chi tiết tính 1 lượt =====
    addView: async (id) => {
        try { await fetch(`${API_BASE}/comics/${id}/view`, { method: 'POST', headers: authHeaders() }); }
        catch {}
    },

    // ===== COMMENTS =====
    getComments: async (id) => {
        try {
            const r = await (await fetch(`${API_BASE}/comics/${id}/comments`, { headers: authHeaders() })).json();
            return r.success ? r.data : [];
        } catch { return []; }
    },
    postComment: async (id, content, parentId=null) => {
        try {
            return await (await fetch(`${API_BASE}/comics/${id}/comments`, {
                method: 'POST',
                headers: authHeaders(),
                body: JSON.stringify({ content, parentId })
            })).json();
        } catch { return null; }
    },

    // ===== FOLLOW =====
    follow: async (id) => {
        try { return await (await fetch(`${API_BASE}/comics/${id}/follow`, { method:'POST', headers: authHeaders() })).json(); }
        catch { return null; }
    },
    unfollow: async (id) => {
        try { return await (await fetch(`${API_BASE}/comics/${id}/follow`, { method:'DELETE', headers: authHeaders() })).json(); }
        catch { return null; }
    },
    getFollowStatus: async (id) => {
        try {
            const r = await (await fetch(`${API_BASE}/comics/${id}/follow-status`, { headers: authHeaders() })).json();
            return r.success ? r.data : { is_following: false, followers_count: 0 };
        } catch { return { is_following: false, followers_count: 0 }; }
    },
    getMyFollows: async () => {
        try {
            const r = await (await fetch(`${API_BASE}/auth/follows`, { headers: authHeaders() })).json();
            return r.success ? r.data : [];
        } catch { return []; }
    },

    // ===== LỊCH SỬ =====
    getMyHistory: async () => {
        try {
            const r = await (await fetch(`${API_BASE}/auth/history`, { headers: authHeaders() })).json();
            return r.success ? r.data : [];
        } catch { return []; }
    },
    saveHistory: async (comicId, chapter) => {
        if (!getToken()) return;
        try {
            await fetch(`${API_BASE}/auth/history`, {
                method:'POST', headers: authHeaders(), body: JSON.stringify({ comicId, chapter })
            });
        } catch {}
    }
};