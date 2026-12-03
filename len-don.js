/*!
 * MODULE "LÊN ĐƠN" cho app chấm công – gửi đơn nháp về app bán hàng CuaTung Lighting · TA
 * Cách dùng:
 *   <div id="lenDon"></div>
 *   <script src="len-don.js"></script>
 *   <script>
 *     LenDon.mount(document.getElementById('lenDon'), {
 *       callApi: (action, data) => api(action, data)   // hàm gọi máy chủ sẵn có của app chấm công, trả về data
 *     });
 *   </script>
 */
(function () {
  const CSS = `
  .ld{--p:var(--navy,#0b2748);--p2:var(--green,#2e9b5f);--bd:var(--line,#d9e2ed);--soft:#eef3f9;--mut:var(--muted,#718096);--red:#d93636;font-family:inherit;color:inherit}
  .ld *{box-sizing:border-box}.ld button{font:inherit;cursor:pointer;border:0;border-radius:.6rem;padding:.6rem .9rem;background:var(--p);color:#fff;font-weight:700;touch-action:manipulation}
  .ld button.s{background:var(--soft);color:inherit;border:1px solid var(--bd)}.ld button:disabled{opacity:.5}
  .ld input,.ld textarea{font:inherit;width:100%;padding:.6rem .7rem;border:1px solid var(--bd);border-radius:.6rem;background:#fff;color:#111}
  .ld .tabs{display:flex;gap:.3rem;background:var(--soft);padding:.25rem;border-radius:.7rem;margin-bottom:.6rem}.ld .tabs button{flex:1;background:transparent;color:var(--mut)}.ld .tabs button.on{background:#fff;color:#111}
  .ld .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin-top:.5rem}
  .ld .pc{border:1px solid var(--bd);border-radius:14px;padding:.7rem;background:#fff;position:relative;cursor:pointer;min-height:5.2rem;box-shadow:0 4px 14px rgba(18,55,95,.06)}
  .ld .pc.on{border-color:var(--p2);box-shadow:0 0 0 2px var(--p2)}
  .ld select{font:inherit;padding:.45rem .5rem;border:1px solid var(--bd);border-radius:.6rem;background:#fff;color:#111;max-width:7.5rem}
  .ld .big{font-size:1.05rem;padding:.85rem 1rem}.ld #ldSend{background:var(--p2)}
  .ld .pc b{display:block;line-height:1.25}.ld .pc .m{font-size:.8rem;color:var(--mut)}.ld .pc .q{position:absolute;top:-.4rem;right:-.3rem;background:var(--p2);color:#fff;border-radius:99px;padding:0 .45rem;font-weight:800;font-size:.85rem;line-height:1.6rem;min-width:1.6rem;text-align:center}
  .ld .ln{display:flex;align-items:center;gap:.5rem;padding:.55rem 0;border-bottom:1px solid var(--bd)}.ld .ln .n{flex:1;min-width:0}
  .ld .st{display:flex;align-items:center;border:1px solid var(--bd);border-radius:.6rem;overflow:hidden}.ld .st button{background:var(--soft);color:#111;padding:.3rem .6rem;border-radius:0}.ld .st input{width:3.6rem;border:0;text-align:center;padding:.3rem;border-radius:0}
  .ld .mut{color:var(--mut);font-size:.85rem}.ld .row{display:flex;gap:.5rem;align-items:center;margin-top:.5rem}.ld .row>*{flex:1}
  .ld .msg{padding:.6rem;border-radius:.6rem;margin:.5rem 0;background:#e7f7ee;color:#14532d}.ld .msg.err{background:#fde8e8;color:var(--red)}
  .ld .sug{border:1px solid var(--bd);border-radius:.6rem;max-height:14rem;overflow:auto;margin-top:.3rem;background:#fff}.ld .sug div{padding:.5rem .7rem;border-bottom:1px solid var(--bd);cursor:pointer}`;
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => Math.round(Number(n) || 0).toLocaleString('vi-VN');
  const UNITS = ['Cái', 'M', 'Ống', 'Kg', 'Bộ'];
  function mount(el, opt) {
    if (!document.getElementById('ld-css')) { const st = document.createElement('style'); st.id = 'ld-css'; st.textContent = CSS; document.head.appendChild(st); }
    const S = { cat: null, cart: [], kh: null, newKh: null, tab: 'pick', q: '', editId: '' };
    try { const c = JSON.parse(localStorage.getItem('ld_cat') || 'null'); if (c) S.cat = c; const d = JSON.parse(localStorage.getItem('ld_cart') || '[]');
      if (Array.isArray(d)) S.cart = d; else { S.cart = d.cart || []; S.editId = d.editId || ''; S.kh = d.kh || null; S.newKh = d.newKh || null; S.note = d.note || ''; } } catch (e) {}
    const save = () => { try { localStorage.setItem('ld_cart', JSON.stringify({ cart: S.cart, editId: S.editId, kh: S.kh, newKh: S.newKh, note: S.note })); } catch (e) {} };
    const call = async (a, d) => opt.callApi(a, d);
    el.classList.add('ld');
    const msg = (t, err) => { const m = el.querySelector('#ldMsg'); if (m) { m.className = 'msg' + (err ? ' err' : ''); m.textContent = t; m.style.display = t ? '' : 'none'; } };
        function render() {
      const n = S.cart.length;
      el.innerHTML = `<div class="tabs"><button data-t="pick" class="${S.tab === 'pick' ? 'on' : ''}">Chọn hàng</button><button data-t="cart" class="${S.tab === 'cart' ? 'on' : ''}">Đơn (${n})</button><button data-t="mine" class="${S.tab === 'mine' ? 'on' : ''}">Đơn đã gửi</button></div>
        <div id="ldMsg" class="msg" style="display:none"></div><div id="ldBody"></div>`;
      el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { S.tab = b.dataset.t; render(); });
      const body = el.querySelector('#ldBody');
      if (S.tab === 'pick') renderPick(body); else if (S.tab === 'cart') renderCart(body); else renderMine(body);
    }
    function renderPick(body) {
      if (!S.cat) { body.innerHTML = '<div class="mut">Đang tải danh mục hàng…</div>'; return; }
      body.innerHTML = `<input id="ldQ" placeholder="Tìm tên hàng, mã, hãng…" value="${esc(S.q)}"><div class="grid" id="ldGrid"></div>
        <div class="row"><button class="s" id="ldNew">+ Hàng chưa có</button><button id="ldGo">Xem đơn (${S.cart.length}) ›</button></div>`;
      const draw = () => {
        const q = norm(S.q).split(/\s+/).filter(Boolean);
        const list = S.cat.products.filter(p => { const h = norm([p.MaSP, p.TenSP, p.NhomHang, p.ThuongHieu, p.MaVach].join(' ')); return q.every(t => h.includes(t)); }).slice(0, 60);
        body.querySelector('#ldGrid').innerHTML = list.map(p => { const inq = S.cart.filter(l => l.MaSP === p.MaSP).reduce((s, l) => s + l.SoLuong, 0);
          return `<div class="pc${inq ? ' on' : ''}" data-ma="${esc(p.MaSP)}">${inq ? `<span class="q">${inq}</span>` : ''}<b>${esc(p.TenSP)}</b><div class="m">${esc(p.ThuongHieu || p.NhomHang || '')}</div>
            <div class="m">ĐVT: ${esc(p.DonVi)}${p.TonKho != null ? ' · tồn ' + p.TonKho : ''}</div></div>`; }).join('') || '<div class="mut">Không tìm thấy.</div>';
        body.querySelectorAll('.pc').forEach(c => c.onclick = () => { const p = S.cat.products.find(x => x.MaSP === c.dataset.ma); add(p); draw(); });
      };
      const qi = body.querySelector('#ldQ'); qi.oninput = () => { S.q = qi.value; draw(); };
      body.querySelector('#ldNew').onclick = () => { const t = prompt('Tên hàng chưa có trong danh mục:', S.q); if (!t) return; const u = prompt('Đơn vị tính (Cái, M, Ống, Kg, Bộ…):', 'Cái') || 'Cái';
        S.cart.push({ MaSP: '', TenSP: t.trim(), DonVi: u.trim(), SoLuong: 1 }); save(); msg('Đã thêm “' + t + '”'); render(); };
      body.querySelector('#ldGo').onclick = () => { S.tab = 'cart'; render(); };
      draw();
    }
    function add(p) {
      const ex = S.cart.find(l => l.MaSP === p.MaSP); if (ex) ex.SoLuong += 1; else S.cart.push({ MaSP: p.MaSP, TenSP: p.TenSP, DonVi: p.DonVi, SoLuong: 1 });
      save(); msg('+1 ' + p.DonVi + ' ' + p.TenSP);
    }
    function renderCart(body) {
      const kh = S.kh ? `${esc(S.kh.TenKH)} · ${esc(S.kh.SoDienThoai || '')}` : S.newKh ? `Khách mới: ${esc(S.newKh.ten)} ${esc(S.newKh.sdt || '')}` : 'Khách lẻ';
      body.innerHTML = `<div class="mut">Khách hàng</div><div class="row"><div><b>${kh}</b></div><button class="s" id="ldKh" style="flex:0 0 auto">Chọn / thêm khách</button></div><div id="ldKhBox"></div>
        ${S.editId ? `<div class="msg">✎ Đang sửa đơn <b>${esc(S.editId)}</b> – thêm/bớt hàng rồi bấm Cập nhật. <a href="#" id="ldStop">Bỏ sửa</a></div>` : ''}
        <div style="margin-top:.6rem">${S.cart.map((l, i) => { const base = (S.cat && S.cat.products.find(p => p.MaSP === l.MaSP) || {}).DonVi, opts = [...new Set([base, l.DonVi, ...UNITS].filter(Boolean))];
          return `<div class="ln"><div class="n"><b>${esc(l.TenSP)}</b><div class="mut">${l.MaSP ? '' : 'Hàng mới · '}ĐVT: <select data-u="${i}">${opts.map(u => `<option ${u === l.DonVi ? 'selected' : ''}>${esc(u)}</option>`).join('')}<option value="__">Khác…</option></select></div></div>
          <div class="st"><button data-d="-1" data-i="${i}">−</button><input data-i="${i}" type="number" inputmode="decimal" step="any" value="${l.SoLuong}"><button data-d="1" data-i="${i}">+</button></div></div>`; }).join('') || '<div class="mut">Chưa có hàng.</div>'}</div>
        <textarea id="ldNote" rows="2" placeholder="Ghi chú (giao hàng, công trình…)" style="margin-top:.6rem">${esc(S.note || '')}</textarea>
        <div class="row"><button class="s" id="ldClr">Xoá đơn</button><button id="ldSend" class="big" ${S.cart.length ? '' : 'disabled'}>${S.editId ? 'Cập nhật đơn' : 'Gửi đơn về cửa hàng'}</button></div>`;
      if (S.editId) body.querySelector('#ldStop').onclick = e => { e.preventDefault(); S.editId = ''; S.cart = []; S.kh = S.newKh = null; S.note = ''; save(); render(); };
      body.querySelectorAll('.st button').forEach(b => b.onclick = () => { const l = S.cart[b.dataset.i]; l.SoLuong = Math.round((l.SoLuong + Number(b.dataset.d)) * 1000) / 1000;
        if (l.SoLuong <= 0) S.cart.splice(b.dataset.i, 1); save(); render(); });
      body.querySelectorAll('.st input').forEach(inp => inp.onchange = () => { const v = Number(String(inp.value).replace(',', '.')); if (v > 0) S.cart[inp.dataset.i].SoLuong = v; save(); });
      body.querySelectorAll('select[data-u]').forEach(sel => sel.onchange = () => { const l = S.cart[sel.dataset.u];
        if (sel.value === '__') { const u = (prompt('Nhập đơn vị tính:', '') || '').trim(); if (u) l.DonVi = u; } else l.DonVi = sel.value; save(); render(); });
      body.querySelector('#ldNote').oninput = e => { S.note = e.target.value; save(); };
      body.querySelector('#ldClr').onclick = () => { if (confirm('Xoá đơn đang lên?')) { S.cart = []; S.kh = S.newKh = null; S.note = ''; S.editId = ''; save(); render(); } };
      body.querySelector('#ldKh').onclick = () => pickKh(body.querySelector('#ldKhBox'));
      body.querySelector('#ldSend').onclick = send;
    }
    function pickKh(box) {
      box.innerHTML = `<input id="ldKq" placeholder="Tìm tên hoặc SĐT khách"><div class="sug" id="ldKs"></div>
        <div class="row"><input id="ldNt" placeholder="Tên khách mới"><input id="ldNs" placeholder="SĐT" inputmode="tel"></div><div class="row"><button class="s" id="ldLe">Khách lẻ</button><button id="ldNk">Dùng khách mới</button></div>`;
      const q = box.querySelector('#ldKq'), s = box.querySelector('#ldKs');
      const draw = () => { const t = norm(q.value), d = q.value.replace(/\D/g, '');
        const L = S.cat.customers.filter(c => (t && norm(c.TenKH).includes(t)) || (d.length >= 3 && String(c.SoDienThoai).includes(d))).slice(0, 20);
        s.innerHTML = L.map(c => `<div data-k="${esc(c.MaKH)}"><b>${esc(c.TenKH)}</b> <span class="mut">${esc(c.SoDienThoai)}</span></div>`).join('');
        s.querySelectorAll('div').forEach(x => x.onclick = () => { S.kh = S.cat.customers.find(c => c.MaKH === x.dataset.k); S.newKh = null; render(); }); };
      q.oninput = draw;
      box.querySelector('#ldLe').onclick = () => { S.kh = S.newKh = null; render(); };
      box.querySelector('#ldNk').onclick = () => { const ten = box.querySelector('#ldNt').value.trim(); if (!ten) return alert('Nhập tên khách mới');
        S.newKh = { ten, sdt: box.querySelector('#ldNs').value.trim() }; S.kh = null; render(); };
    }
    async function send() {
      const btn = el.querySelector('#ldSend'); btn.disabled = true; btn.textContent = 'Đang gửi…';
      try {
        const upd = !!S.editId;
        const r = await call('bhSaveDraft', { MaNhap: S.editId, MaKH: S.kh ? S.kh.MaKH : '', TenKhachMoi: S.newKh ? S.newKh.ten : '', SdtKhachMoi: S.newKh ? S.newKh.sdt : '',
          items: S.cart.map(l => ({ MaSP: l.MaSP, TenSP: l.TenSP, DonVi: l.DonVi, SoLuong: l.SoLuong })), GhiChu: S.note || '' });
        S.cart = []; S.kh = S.newKh = null; S.note = ''; S.editId = ''; save(); S.tab = 'mine'; render(); msg((upd ? '✅ Đã cập nhật đơn ' : '✅ Đã gửi đơn ') + r.MaNhap + ' về cửa hàng');
      } catch (e) { msg(e.message || String(e), true); btn.disabled = false; btn.textContent = S.editId ? 'Cập nhật đơn' : 'Gửi đơn về cửa hàng'; }
    }
    async function renderMine(body) {
      body.innerHTML = '<div class="mut">Đang tải…</div>';
      try { const L = await call('bhMyDrafts', {});
        body.innerHTML = (L.map((d, i) => `<div class="ln"><div class="n"><b>${esc(d.MaNhap)} · ${esc(d.TenKH)}</b><div class="mut">${d.SoDong} mặt hàng · ${new Date(d.CapNhat).toLocaleString('vi-VN')}</div>
          <div class="mut">${d.items.map(x => esc(x.TenSP) + ' ×' + x.SoLuong + ' ' + esc(x.DonVi || '')).join(', ')}</div></div>
          <button class="s" data-i="${i}" style="flex:0 0 auto">Sửa</button></div>`).join('') || '<div class="mut">Không còn đơn chờ. Đơn đã được cửa hàng xuất hoá đơn sẽ tự biến mất khỏi danh sách.</div>');
        body.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => {
          const d = L[b.dataset.i];
          if (S.cart.length && !S.editId && !confirm('Đơn đang lên dở sẽ bị thay bằng đơn ' + d.MaNhap + '. Tiếp tục?')) return;
          S.editId = d.MaNhap; S.cart = d.items.map(x => ({ MaSP: x.MaSP, TenSP: x.TenSP, DonVi: x.DonVi, SoLuong: x.SoLuong }));
          S.kh = d.MaKH && S.cat ? S.cat.customers.find(c => c.MaKH === d.MaKH) || null : null; S.newKh = null; S.note = d.GhiChu || '';
          save(); S.tab = 'cart'; render(); msg('Đang sửa đơn ' + d.MaNhap);
        });
      } catch (e) { body.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
    }
    render();
    call('bhCatalog', {}).then(c => { S.cat = c; try { localStorage.setItem('ld_cat', JSON.stringify(c)); } catch (e) {} if (S.tab === 'pick') render(); })
      .catch(e => { if (!S.cat) msg('Không tải được danh mục: ' + e.message, true); });
  }
  window.LenDon = { mount };
})();
