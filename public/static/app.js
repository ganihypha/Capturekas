/* CaptureKas SPA — Warm Film. Vanilla JS, no build. (CP-5/CP-6)
   Doctrine: Album bukan feed · No pressure · Capture-not-Generate · Privat by design. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (t, a = {}, ...kids) => {
    const n = document.createElement(t);
    for (const [k, v] of Object.entries(a)) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (v != null) n.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null) n.append(kid.nodeType ? kid : document.createTextNode(kid));
    return n;
  };
  const api = async (path, opts = {}) => {
    const res = await fetch('/api' + path, { credentials: 'same-origin', ...opts });
    let data = null;
    try { data = await res.json(); } catch {}
    if (!res.ok) throw new Error((data && data.error) || ('HTTP ' + res.status));
    return data;
  };
  const toast = (msg, kind = '') => {
    const t = el('div', { class: 'toast ' + kind }, msg);
    document.body.append(t);
    setTimeout(() => t.remove(), 2600);
  };
  const fmtDate = (ms) => {
    if (!ms) return '';
    const d = new Date(Number(ms));
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const app = $('#app');
  const state = { user: null, hobbies: [], view: 'login' };

  /* ---------- client-side resize ---------- */
  async function resizeImage(file, maxDim, quality) {
    const bmp = await createImageBitmap(file).catch(() => null);
    if (!bmp) throw new Error('Format gambar tidak didukung.');
    let { width, height } = bmp;
    if (Math.max(width, height) > maxDim) {
      const s = maxDim / Math.max(width, height);
      width = Math.round(width * s); height = Math.round(height * s);
    }
    const canvas = el('canvas'); canvas.width = width; canvas.height = height;
    canvas.getContext('2d').drawImage(bmp, 0, 0, width, height);
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', quality));
    return { blob, width, height };
  }

  /* ---------- views ---------- */
  function renderHeader() {
    return el('header', { class: 'app-header' },
      el('div', { class: 'brand', onclick: () => loadHome() },
        el('span', { class: 'logo' }, '📷'), 'CaptureKas'),
      state.user
        ? el('button', { class: 'btn btn-soft', style: 'padding:8px 14px;min-height:auto', onclick: logout }, 'Keluar')
        : null
    );
  }

  function shell(...children) {
    app.innerHTML = '';
    app.append(renderHeader(), el('main', { class: 'app-main' }, ...children));
  }

  /* --- Login --- */
  function renderLogin() {
    app.innerHTML = '';
    const pin = el('input', { class: 'input pin-input', type: 'password', inputmode: 'numeric', maxlength: '8', placeholder: '••••', autocomplete: 'off' });
    const submit = async () => {
      const v = pin.value.trim();
      if (!/^\d{4,8}$/.test(v)) { toast('PIN 4-8 digit.', 'err'); return; }
      try {
        const r = await api('/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pin: v }) });
        state.user = r.user; toast('Halo, ' + r.user.display_name + ' 👋', 'ok'); loadHome();
      } catch (e) { toast(e.message, 'err'); pin.value = ''; }
    };
    pin.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    app.append(el('div', { class: 'login-wrap' },
      el('div', { class: 'logo-big' }, '📷'),
      el('h1', {}, 'CaptureKas'),
      el('p', { class: 'tag' }, 'Setiap momen hobby, terabadikan dan tertata.'),
      el('div', { class: 'pin-box' },
        el('div', { class: 'field' }, el('label', {}, 'Masukkan PIN'), pin),
        el('button', { class: 'btn btn-primary btn-block', onclick: submit }, 'Masuk')
      )
    ));
    setTimeout(() => pin.focus(), 100);
  }

  /* --- Home: hobbies --- */
  async function loadHome() {
    state.view = 'home';
    shell(el('div', { class: 'center muted' }, el('span', { class: 'spin' })));
    try {
      const r = await api('/hobbies');
      state.hobbies = r.hobbies || [];
      renderHome();
    } catch (e) {
      if (String(e.message).includes('login') || String(e.message).includes('401')) { state.user = null; renderLogin(); }
      else toast(e.message, 'err');
    }
  }

  function renderHome() {
    const grid = state.hobbies.length
      ? el('div', { class: 'hobby-grid' }, ...state.hobbies.map(hobbyChip))
      : el('div', { class: 'empty' }, el('div', { class: 'ill' }, '🗂️'),
          el('div', {}, 'Belum ada hobi.'), el('div', { class: 'muted' }, 'Tambah hobi pertamamu lewat tombol +'));
    shell(
      el('div', { class: 'section-title' }, 'Hobi'),
      grid,
      el('button', { class: 'fab', title: 'Tambah hobi', onclick: openHobbySheet }, '+')
    );
  }

  function hobbyChip(h) {
    return el('div', { class: 'hobby-chip', style: `border-left:4px solid ${h.color_hex || '#D98E73'}`, onclick: () => loadHobby(h) },
      el('span', { class: 'emoji' }, h.emoji || '📔'),
      el('div', { class: 'meta' },
        el('span', { class: 'name' }, h.name),
        el('span', { class: 'count' }, (h.session_count || 0) + ' sesi'))
    );
  }

  /* --- Hobby detail: sessions --- */
  async function loadHobby(hobby) {
    state.view = 'hobby'; state.currentHobby = hobby;
    shell(el('div', { class: 'center muted' }, el('span', { class: 'spin' })));
    try {
      const r = await api('/hobbies'); // refresh counts
      const sess = await api('/sessions?hobby_id=' + encodeURIComponent(hobby.id)).catch(() => ({ sessions: [] }));
      renderHobby(hobby, sess.sessions || []);
    } catch (e) { toast(e.message, 'err'); renderHobby(hobby, []); }
  }

  function renderHobby(hobby, sessions) {
    const list = sessions.length
      ? el('div', {}, ...sessions.map(sessionItem))
      : el('div', { class: 'empty' }, el('div', { class: 'ill' }, '📸'),
          el('div', {}, 'Belum ada sesi.'), el('div', { class: 'muted' }, 'Mulai sesi baru untuk hobi ini.'));
    shell(
      el('div', { class: 'nav-row' },
        el('button', { class: 'back', onclick: loadHome }, '‹'),
        el('h2', { style: 'margin:0' }, (hobby.emoji || '📔') + ' ' + hobby.name)),
      el('div', { class: 'section-title' }, 'Sesi'),
      list,
      el('button', { class: 'fab', title: 'Sesi baru', onclick: () => openSessionSheet(hobby) }, '+')
    );
  }

  function sessionItem(s) {
    return el('div', { class: 'session-item', onclick: () => loadSession(s.id) },
      s.cover_photo_id
        ? el('img', { class: 'cover', src: `/api/img/thumb/${s.cover_photo_id}`, loading: 'lazy', alt: '' })
        : el('div', { class: 'cover' }),
      el('div', { class: 'info' },
        el('div', { class: 't' }, s.title),
        el('div', { class: 'm' }, fmtDate(s.started_at))),
      el('span', { class: 'badge ' + (s.status === 'open' ? 'open' : '') }, s.status === 'open' ? 'Terbuka' : 'Selesai')
    );
  }

  /* --- Session detail --- */
  async function loadSession(id) {
    state.view = 'session';
    shell(el('div', { class: 'center muted' }, el('span', { class: 'spin' })));
    try {
      const r = await api('/sessions/' + id);
      renderSession(r.session, r.photos || []);
    } catch (e) { toast(e.message, 'err'); }
  }

  function renderSession(s, photos) {
    const back = () => state.currentHobby ? loadHobby(state.currentHobby) : loadHome();
    const grid = photos.length
      ? el('div', { class: 'photo-grid' }, ...photos.map(photoCell))
      : el('div', { class: 'empty' }, el('div', { class: 'ill' }, '🖼️'), el('div', {}, 'Belum ada foto.'));

    const actions = el('div', { style: 'display:flex;gap:10px;margin:16px 0' });
    if (s.status === 'open') {
      actions.append(
        el('button', { class: 'btn btn-soft', style: 'flex:1', onclick: () => pickPhotos(s.id) }, '📤 Tambah Foto'),
        el('button', { class: 'btn btn-primary', style: 'flex:1', onclick: () => openCloseSheet(s, photos) }, '✓ Tutup Sesi')
      );
    } else {
      actions.append(el('div', { class: 'muted', style: 'flex:1' }, 'Sesi ditutup ' + fmtDate(s.ended_at)));
    }

    shell(
      el('div', { class: 'nav-row' },
        el('button', { class: 'back', onclick: back }, '‹'),
        el('h2', { style: 'margin:0;flex:1' }, s.title),
        el('span', { class: 'badge ' + (s.status === 'open' ? 'open' : '') }, s.status === 'open' ? 'Terbuka' : 'Selesai')),
      s.note_user ? el('p', { class: 'muted' }, s.note_user) : null,
      actions,
      el('div', { class: 'section-title' }, photos.length + ' Foto'),
      grid
    );
  }

  function photoCell(p) {
    const cap = p.caption_user || p.caption_ai;
    return el('div', { class: 'photo-cell' },
      el('img', { src: `/api/img/thumb/${p.id}`, loading: 'lazy', alt: cap || '' }),
      cap ? el('div', { class: 'cap' }, cap) : null);
  }

  /* ---------- sheets ---------- */
  function sheet(...children) {
    const bd = el('div', { class: 'sheet-backdrop', onclick: (e) => { if (e.target === bd) bd.remove(); } });
    const s = el('div', { class: 'sheet' }, el('div', { class: 'sheet-handle' }), ...children);
    bd.append(s); document.body.append(bd);
    return { close: () => bd.remove(), node: s };
  }

  const EMOJIS = ['☕','🚶','🍰','📷','🎨','🌱','🐱','🎸','📚','🏃','🍳','✈️','🌊','⛰️','🎮','🧶'];
  const COLORS = ['#D98E73','#8B6F47','#7A8B6F','#C99A4B','#B49A75','#B4564E'];

  function openHobbySheet() {
    let emoji = '📔', color = '#D98E73';
    const name = el('input', { class: 'input', placeholder: 'mis. Ngafé, Jalan pagi, Baking' });
    const emojiRow = el('div', { class: 'emoji-pick' }, ...EMOJIS.map((e) =>
      el('button', { class: e === emoji ? 'sel' : '', onclick: (ev) => { emoji = e; emojiRow.querySelectorAll('button').forEach(b => b.classList.remove('sel')); ev.currentTarget.classList.add('sel'); } }, e)));
    const colorRow = el('div', { class: 'emoji-pick' }, ...COLORS.map((cc) =>
      el('button', { class: cc === color ? 'sel' : '', style: `background:${cc}`, onclick: (ev) => { color = cc; colorRow.querySelectorAll('button').forEach(b => b.classList.remove('sel')); ev.currentTarget.classList.add('sel'); } }, '')));
    const sh = sheet(
      el('h2', {}, 'Hobi baru'),
      el('div', { class: 'field' }, el('label', {}, 'Nama'), name),
      el('div', { class: 'field' }, el('label', {}, 'Emoji'), emojiRow),
      el('div', { class: 'field' }, el('label', {}, 'Warna'), colorRow),
      el('button', { class: 'btn btn-primary btn-block', onclick: async () => {
        if (!name.value.trim()) { toast('Nama wajib diisi.', 'err'); return; }
        try { await api('/hobbies', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: name.value.trim(), emoji, color_hex: color }) });
          sh.close(); toast('Hobi ditambahkan ✓', 'ok'); loadHome();
        } catch (e) { toast(e.message, 'err'); }
      } }, 'Simpan')
    );
    setTimeout(() => name.focus(), 100);
  }

  function openSessionSheet(hobby) {
    const title = el('input', { class: 'input', placeholder: 'mis. Ngafé di Menoreh Coffee' });
    const note = el('textarea', { class: 'input', placeholder: 'Catatan bebas (opsional)' });
    const sh = sheet(
      el('h2', {}, 'Sesi baru'),
      el('div', { class: 'field' }, el('label', {}, 'Judul'), title),
      el('div', { class: 'field' }, el('label', {}, 'Catatan'), note),
      el('button', { class: 'btn btn-primary btn-block', onclick: async () => {
        if (!title.value.trim()) { toast('Judul wajib diisi.', 'err'); return; }
        try { const r = await api('/sessions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ hobby_id: hobby.id, title: title.value.trim(), note_user: note.value.trim() || null }) });
          sh.close(); toast('Sesi dibuat ✓', 'ok'); loadSession(r.id);
        } catch (e) { toast(e.message, 'err'); }
      } }, 'Mulai sesi')
    );
    setTimeout(() => title.focus(), 100);
  }

  /* --- upload --- */
  function pickPhotos(sessionId) {
    const inp = el('input', { type: 'file', accept: 'image/*', multiple: '' });
    inp.addEventListener('change', () => uploadPhotos(sessionId, Array.from(inp.files || [])));
    inp.click();
  }

  async function uploadPhotos(sessionId, files) {
    if (!files.length) return;
    const batch = files.slice(0, 10);
    if (files.length > 10) toast('Maksimal 10 foto sekali unggah.', 'err');
    const sh = sheet(el('h2', {}, 'Mengunggah…'), el('p', { class: 'center', id: 'upmsg' }, el('span', { class: 'spin' })));
    try {
      const fd = new FormData(); const meta = [];
      for (let i = 0; i < batch.length; i++) {
        $('#upmsg').textContent = `Memproses ${i + 1}/${batch.length}…`;
        const orig = await resizeImage(batch[i], 1600, 0.82);
        const thumb = await resizeImage(batch[i], 320, 0.7);
        fd.append('photos', orig.blob, `p${i}.jpg`);
        fd.append('thumbs', thumb.blob, `t${i}.jpg`);
        meta.push({ width: orig.width, height: orig.height });
      }
      fd.append('meta', JSON.stringify(meta));
      $('#upmsg').textContent = 'Menyimpan…';
      const r = await api(`/sessions/${sessionId}/photos`, { method: 'POST', body: fd });
      sh.close(); toast(`${r.uploaded} foto terunggah ✓`, 'ok'); loadSession(sessionId);
    } catch (e) { sh.close(); toast(e.message, 'err'); }
  }

  /* --- close ritual --- */
  function openCloseSheet(s, photos) {
    let cover = s.cover_photo_id || (photos[0] && photos[0].id) || null;
    const note = el('textarea', { class: 'input', placeholder: 'Bagaimana sesi ini? (opsional)' }, s.note_user || '');
    const coverGrid = el('div', { class: 'photo-grid' }, ...photos.map((p) => {
      const cell = el('div', { class: 'photo-cell', style: p.id === cover ? 'outline:3px solid var(--terra)' : '' },
        el('img', { src: `/api/img/thumb/${p.id}`, alt: '' }));
      cell.addEventListener('click', () => { cover = p.id; coverGrid.querySelectorAll('.photo-cell').forEach(c => c.style.outline = ''); cell.style.outline = '3px solid var(--terra)'; });
      return cell;
    }));
    const sh = sheet(
      el('h2', {}, 'Tutup sesi'),
      el('p', { class: 'muted' }, 'Pilih satu foto sampul, lalu simpan kenangan ini.'),
      photos.length ? el('div', { class: 'field' }, el('label', {}, 'Sampul'), coverGrid) : el('p', { class: 'muted' }, 'Belum ada foto di sesi ini.'),
      el('div', { class: 'field' }, el('label', {}, 'Catatan akhir'), note),
      el('button', { class: 'btn btn-primary btn-block', onclick: async () => {
        try { await api(`/sessions/${s.id}/close`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cover_photo_id: cover, note_user: note.value.trim() || null }) });
          sh.close(); toast('Sesi tersimpan ✓ Kenangan tertata.', 'ok'); loadSession(s.id);
        } catch (e) { toast(e.message, 'err'); }
      } }, '✓ Simpan & tutup')
    );
  }

  async function logout() {
    try { await api('/auth/logout', { method: 'POST' }); } catch {}
    state.user = null; renderLogin();
  }

  /* ---------- boot ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
  (async function init() {
    try {
      const r = await api('/auth/me');
      if (r && r.user) { state.user = r.user; loadHome(); }
      else renderLogin();
    } catch { renderLogin(); }
  })();
})();
