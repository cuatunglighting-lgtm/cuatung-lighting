/*!
 * MODULE "TẠO ĐƠN" cho app chấm công – gửi đơn nháp về app bán hàng CuaTung Lighting · TA
 * Giao diện giống màn Bán hàng nhưng KHÔNG có giá (giá do app bán hàng tự điền).
 *   LenDon.mount(el, { callApi: (action, data) => Promise<data> })
 */
(function () {
  const CSS = `
  .ld{--p:var(--navy,#0b2748);--p2:var(--green,#2e9b5f);--bd:var(--line,#d9e2ed);--soft:#eef3f9;--mut:var(--muted,#718096);--red:#d93636;font-family:inherit;color:inherit;padding-bottom:5.5rem}
  .ld *{box-sizing:border-box}
  .ld button,.ldm button{font:inherit;cursor:pointer;border:0;border-radius:.7rem;padding:.65rem .9rem;background:var(--p,#0b2748);color:#fff;font-weight:700;touch-action:manipulation}
  .ld button:active,.ldm button:active,.ld .pc:active{transform:scale(.97)}
  .ld button.s,.ldm button.s{background:#eef3f9;color:#0b2748;border:1px solid #d9e2ed}.ld button:disabled,.ldm button:disabled{opacity:.5}
  .ld input,.ld textarea,.ldm input{font:inherit;width:100%;padding:.7rem .8rem;border:1px solid #d9e2ed;border-radius:.7rem;background:#fff;color:#111;font-size:16px}
  .ld .kh{display:flex;align-items:center;gap:.7rem;background:#fff;border:1px solid var(--bd);border-radius:14px;padding:.6rem .75rem;cursor:pointer;box-shadow:0 4px 14px rgba(18,55,95,.06)}
  .ld .kh .av{width:2.6rem;height:2.6rem;border-radius:50%;background:var(--p);color:#fff;display:grid;place-items:center;font-weight:800;flex:0 0 auto}
  .ld .kh .n{flex:1;min-width:0}.ld .kh b{display:block}.ld .kh .ch{color:var(--p2);font-weight:800;font-size:1.08rem;white-space:nowrap;padding:.45rem .75rem;border-radius:12px;background:#eef6ff;border:1px solid #cfe3fb}.ld .kh b{font-size:1.1rem}
  .ld .tabs{display:flex;gap:.3rem;background:var(--soft);padding:.25rem;border-radius:.8rem;margin:.6rem 0}.ld .tabs button{flex:1;background:transparent;color:var(--mut);padding:.55rem .3rem}.ld .tabs button.on{background:#fff;color:#0b2748;box-shadow:0 1px 4px rgba(0,0,0,.08)}
  .ld .tabs .bd{display:inline-block;min-width:1.3rem;padding:0 .35rem;border-radius:99px;background:var(--red);color:#fff;font-size:.78rem;line-height:1.3rem;margin-left:.2rem}
  .ld .srch{position:relative}.ld .srch input{padding-left:2.5rem;min-height:3rem;border-radius:.9rem;box-shadow:0 4px 14px rgba(18,55,95,.06)}
  .ld .srch svg{position:absolute;left:.8rem;top:50%;transform:translateY(-50%);width:1.2rem;height:1.2rem;color:var(--mut)}
  .ld .srch .x{position:absolute;right:.35rem;top:50%;transform:translateY(-50%);background:var(--soft);color:var(--mut);padding:.3rem .55rem;border:0}
  .ld .sug{position:absolute;left:0;right:0;top:calc(100% + .3rem);z-index:20;background:#fff;border:1px solid var(--bd);border-radius:.9rem;box-shadow:0 14px 34px rgba(11,39,72,.2);max-height:60vh;overflow:auto;padding:.25rem}
  .ld .sug .it{display:flex;gap:.5rem;align-items:center;padding:.6rem .7rem;border-radius:.6rem;cursor:pointer}.ld .sug .it.on,.ld .sug .it:hover{background:var(--soft)}
  .ld .sug .t{font-weight:600;line-height:1.25}.ld .sug mark{background:none;color:var(--p2);font-weight:800}.ld .sug .d{font-size:.8rem;color:var(--mut)}
  .ld .sug .u{margin-left:auto;font-size:.8rem;color:var(--mut);white-space:nowrap}
  .ld .grp{display:flex;gap:.4rem;overflow-x:auto;padding:.55rem 0 .1rem;scrollbar-width:none}.ld .grp button{flex:0 0 auto;padding:.4rem .8rem;font-size:.9rem;white-space:nowrap}
  .ld .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(9.2rem,1fr));gap:.55rem;margin-top:.55rem}
  .ld .pc{border:1px solid var(--bd);border-radius:14px;padding:.7rem;background:#fff;position:relative;cursor:pointer;min-height:6rem;box-shadow:0 4px 14px rgba(18,55,95,.06);display:flex;flex-direction:column;gap:.15rem}
  .ld .pc.on{border-color:var(--p2);box-shadow:0 0 0 2px var(--p2)}
  .ld .pc b{line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ld .pc .m{font-size:.78rem;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ld .pc .u{margin-top:auto;font-size:.82rem;font-weight:700;color:var(--p)}.ld .pc .u i{font-style:normal;color:var(--p2)}
  .ld .pc .q{position:absolute;top:-.45rem;left:-.3rem;background:var(--p2);color:#fff;border-radius:99px;padding:0 .45rem;font-weight:800;font-size:.85rem;line-height:1.6rem;min-width:1.6rem;text-align:center}
  .ld .pc .ed{position:absolute;top:.35rem;right:.35rem;width:2rem;height:2rem;padding:0;border-radius:.55rem;background:var(--soft);color:var(--p);border:1px solid var(--bd);font-size:.9rem}
  .ld .pc b{padding-right:1.9rem}
  .ld .pc.add{border-style:dashed;align-items:center;justify-content:center;text-align:center;color:var(--mut)}.ld .pc.add .pl{font-size:1.6rem;line-height:1;color:var(--p2)}
  .ld .ln{display:flex;align-items:center;gap:.5rem;padding:.65rem 0;border-bottom:1px solid var(--bd)}.ld .ln .n{flex:1;min-width:0;cursor:pointer}.ld .ln .n b{display:block;line-height:1.25}
  .ld .ln .un{display:inline-block;margin-top:.2rem;padding:.1rem .5rem;border-radius:99px;background:var(--soft);font-size:.82rem;font-weight:700;color:var(--p)}
  .ld .st{display:flex;align-items:center;border:1px solid var(--bd);border-radius:.7rem;overflow:hidden;flex:0 0 auto}.ld .st button{background:var(--soft);color:#111;padding:.45rem .75rem;border-radius:0;font-size:1.15rem}
  .ld .st input{width:3.6rem;border:0;border-radius:0;text-align:center;font-weight:800;padding:.4rem .1rem}
  .ld .ln2{padding:.6rem 0 .7rem;border-bottom:1px solid var(--bd)}.ld .ln2 .h{display:flex;gap:.5rem;align-items:flex-start}.ld .ln2 .n{flex:1;min-width:0;cursor:pointer}.ld .ln2 .n b{line-height:1.25}
  .ld .ln2 .b{display:flex;gap:.5rem;align-items:center;margin-top:.45rem}
  .ld select{font:inherit;padding:.55rem .6rem;border:1px solid var(--bd);border-radius:.7rem;background:#fff;color:#0b2748;font-weight:700}
  .ld select.lu{flex:1;min-width:0;max-width:11rem}.ldm select.us{width:100%;font:inherit;font-size:1.05rem;font-weight:700;padding:.75rem .7rem;border:1px solid #d9e2ed;border-radius:.7rem;background:#fff;color:#0b2748}
  .ld .ln2 .x,.ld .ln .x{flex:0 0 auto;width:2.2rem;height:2.2rem;padding:0;border-radius:50%;background:#fff;color:var(--mut);border:1px solid var(--bd);font-size:1rem}
  .ld .ln .x:active{background:#fde8e8;color:var(--red)}
  .ld .mut{color:var(--mut);font-size:.85rem}.ld .row{display:flex;gap:.5rem;align-items:center;margin-top:.6rem}.ld .row>*{flex:1}
  .ld .msg{padding:.6rem .7rem;border-radius:.6rem;margin:.5rem 0;background:#e7f7ee;color:#14532d}.ld .msg.err{background:#fde8e8;color:var(--red)}
  .ld .un{display:inline-block;margin-top:.25rem;padding:.12rem .55rem;border-radius:99px;background:var(--soft);font-size:.85rem;font-weight:700;color:var(--p)}
  .ldbar{position:fixed;left:0;right:0;bottom:0;z-index:900;background:#fff;color:#111;border-top:1px solid #d9e2ed;padding:.6rem .9rem calc(.6rem + env(safe-area-inset-bottom));display:flex;gap:.6rem;align-items:center;box-shadow:0 -6px 20px rgba(11,39,72,.1);font-family:inherit}
  .ldbar .i{flex:1;min-width:0;line-height:1.3}.ldbar .i b{display:block}.ldbar .i span{color:#718096;font-size:.85rem}
  .ldbar button{flex:0 0 auto;font:inherit;font-weight:800;border:0;border-radius:.8rem;padding:.85rem 1.3rem;font-size:1rem;background:#2e9b5f;color:#fff;cursor:pointer}.ldbar button:disabled{opacity:.45}
  .ldm{position:fixed;inset:0;z-index:1000;background:rgba(6,20,38,.45);display:flex;align-items:flex-end;justify-content:center}
  .ldm .sh{background:#fff;color:#111;width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:1.2rem 1.2rem 0 0;padding:1rem 1rem calc(1rem + env(safe-area-inset-bottom));animation:ldUp .18s ease-out}
  @keyframes ldUp{from{transform:translateY(30px);opacity:.5}to{transform:none;opacity:1}}
  .ldm h3{margin:0 0 .2rem;font-size:1.1rem;line-height:1.3}.ldm label{display:block;margin:.8rem 0 .35rem;font-weight:700;font-size:.9rem;color:#4a5568}
  .ldm .mut{color:#718096;font-size:.85rem}
  .ldm .uc{display:flex;gap:.45rem;flex-wrap:wrap}.ldm .uc button{flex:1 1 4.5rem;min-height:3rem;font-size:1.05rem;background:#eef3f9;color:#0b2748;border:2px solid transparent}
  .ldm .uc button.on{background:#0b2748;color:#fff;border-color:#0b2748}
  .ldm .hint{margin-top:.4rem;font-size:.88rem;font-weight:700;color:#2e9b5f}
  .ldm .qt{display:flex;gap:.5rem}.ldm .qt button{min-width:3.8rem;font-size:1.6rem;background:#eef3f9;color:#0b2748;border:1px solid #d9e2ed}
  .ldm .qt input{text-align:center;font-size:1.7rem;font-weight:800;min-height:3.5rem}
  .ldm .qk{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.5rem}.ldm .qk button{flex:1 1 3rem;padding:.5rem;background:#eef3f9;color:#0b2748;border:1px solid #d9e2ed}
  .ldm .btns{display:flex;gap:.5rem;margin-top:1rem}.ldm .btns button{flex:1;padding:.85rem}.ldm .btns .ok{flex:2;background:#2e9b5f}.ldm .btns .del{background:#d93636}
  .ldm .li{display:flex;justify-content:space-between;gap:.5rem;padding:.65rem .3rem;border-bottom:1px solid #e5ebf2;cursor:pointer}.ldm .li:hover{background:#eef3f9}
  /* V11.0.18: giao diện gọn – phần trên thấp, thẻ hàng nhỏ, chạm hàng → chọn ĐVT + số lượng */
  .ld .kh{padding:.45rem .6rem;gap:.55rem;border-radius:12px}.ld .kh .av{width:2.2rem;height:2.2rem;font-size:.85rem}
  .ld .kh b{font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ld .kh .mut{font-size:.78rem;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ld .kh .ch{font-size:.98rem;padding:.4rem .65rem}
  .ld .tabs{margin:.5rem 0 .45rem;padding:.2rem}.ld .tabs button{padding:.42rem .2rem;font-size:.92rem}
  .ld .srch input{min-height:2.7rem;padding-top:.5rem;padding-bottom:.5rem}
  .ld .grp{padding:.45rem 0 0;gap:.3rem}.ld .grp button{padding:.3rem .65rem;font-size:.82rem;border-radius:99px}
  .ld .grid{grid-template-columns:repeat(auto-fill,minmax(8.6rem,1fr));gap:.45rem;margin-top:.45rem}
  .ld .pc{min-height:3.7rem;padding:.55rem .6rem;border-radius:11px;justify-content:center;box-shadow:0 2px 8px rgba(18,55,95,.05)}
  .ld .pc b{font-size:.93rem;font-weight:700;padding-right:0}.ld .pc .ok{margin-top:.25rem;font-size:.8rem;font-weight:800;color:var(--p2)}
  .ld .pc.add{min-height:3.7rem}.ld .pc.add .pl{font-size:1.2rem}
  .ldtop{display:flex;align-items:center;gap:.6rem;margin:.1rem 0 .55rem}.ldtop .ldback{flex:0 0 auto;width:2.6rem;height:2.6rem;border-radius:.8rem;border:1px solid #d9e2ed;background:#fff;color:#0b2748;font-size:1.3rem;font-weight:800;display:grid;place-items:center;padding:0;box-shadow:0 2px 8px rgba(18,55,95,.08)}
  .ldtop b{font-size:1.25rem;letter-spacing:.02em;color:#0b2748}.ldtop span{color:#718096;font-size:.82rem;margin-left:auto;text-align:right;line-height:1.2}
  /* V11.0.20: hộp thư đi */
  .ld .sd.out{border-left-color:#94a3b8;background:#f8fafc}.ld .sd.err{border-left-color:#d93636;background:#fff7f7}
  .sd-st.out{background:#eef2f7;color:#334155}.sd-st.err{background:#fde8e8;color:#b91c1c}
  .sd-st .spin{display:inline-block;width:.7rem;height:.7rem;border:2px solid #94a3b8;border-top-color:transparent;border-radius:50%;margin-right:.3rem;vertical-align:-1px;animation:ldSpin .8s linear infinite}
  @keyframes ldSpin{to{transform:rotate(360deg)}}
  /* V11.0.19: Đơn đã gửi */
  .ld .sd-bar{display:flex;align-items:center;justify-content:space-between;margin:.2rem 0 .4rem}.ld .sd-bar button{padding:.45rem .8rem;font-size:.9rem}
  .ld .sd-sec{font-weight:800;color:#0b2748;margin:.9rem 0 .45rem;font-size:1rem}.ld .sd-sec span{display:inline-block;min-width:1.4rem;text-align:center;border-radius:99px;background:#eef3f9;padding:0 .4rem;font-size:.85rem;margin-left:.2rem}
  .ld .sd{background:#fff;border:1px solid var(--bd);border-left:5px solid #f0b429;border-radius:14px;padding:.7rem .8rem;margin-bottom:.55rem;cursor:pointer;box-shadow:0 4px 14px rgba(18,55,95,.06)}
  .ld .sd.seen{border-left-color:#3b82f6}.ld .sd.done{border-left-color:#2e9b5f;opacity:.92}.ld .sd:active{transform:scale(.99)}
  .ld .sd-top{display:flex;gap:.5rem;align-items:center;justify-content:space-between}.ld .sd-top b{font-size:1.05rem;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .sd-st{flex:0 0 auto;font-size:.78rem;font-weight:800;padding:.15rem .55rem;border-radius:99px;background:#fff4d6;color:#8a5a00}.sd-st.seen{background:#e3eeff;color:#1d4ed8}.sd-st.done{background:#e7f7ee;color:#166534}
  .ld .sd-li{margin-top:.3rem;font-size:.9rem;line-height:1.4;color:#334155}.ld .sd-li b{color:#0b2748}
  .ld .sd-act{margin-top:.35rem;font-size:.82rem;font-weight:800;color:#b7791f}
  .ld .empty-sd{text-align:center;color:var(--mut);padding:2rem 1rem;line-height:1.6}
  .ldm .sd-h h3{margin-bottom:.35rem}.ldm .sd-h .sd-st{display:inline-block;font-size:.85rem;margin-bottom:.3rem}
  .ldm .sd-note{background:#f7f9fc;border-radius:.6rem;padding:.5rem .65rem;margin:.5rem 0;font-size:.92rem}
  .ldm .sd-items{margin:.6rem 0;border:1px solid #e3e9f1;border-radius:.8rem;overflow:hidden}
  .ldm .sd-it{display:flex;gap:.55rem;align-items:center;padding:.6rem .7rem;border-top:1px solid #eef2f7}.ldm .sd-it:first-child{border-top:0}
  .ldm .sd-it .i{flex:0 0 1.5rem;height:1.5rem;border-radius:50%;background:#eef3f9;color:#0b2748;font-size:.78rem;font-weight:800;display:grid;place-items:center}
  .ldm .sd-it .t{flex:1;min-width:0;line-height:1.3}.ldm .sd-it b{white-space:nowrap;color:#0b2748;font-size:1.02rem}
  .ldm .sd-lock{background:#f1f5f9;border-radius:.7rem;padding:.65rem .75rem;font-size:.92rem;font-weight:600;color:#334155;margin:.4rem 0}
  .ldm .row{display:flex;gap:.5rem;margin-top:.6rem}.ldm .row>*{flex:1}.ldm button.dl{color:#d93636;border-color:#f3c4c4;background:#fff5f5}
`;
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = n => (Math.round(Number(n) * 1000) / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 3 });
  const UNITS = ['Cái', 'M', 'Ống', 'Kg', 'Lạng', 'Bộ', 'Con'];
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  // Chỉ mục tìm kiếm: không dấu, từng từ, chữ cái đầu ("Ống PVC Bình Minh 27" -> "opbm27")
  function idx(p) { const n = norm(p.TenSP), w = n.split(/[^a-z0-9]+/).filter(Boolean);
    return Object.assign({}, p, { _n: n, _w: w, _i: w.map(x => /^\d/.test(x) ? x : x[0]).join(''), _s: norm([p.MaSP, p.TenSP, p.NhomHang, p.ThuongHieu, p.MaVach].join(' ')) }); }
  const units = p => p ? [p.DonVi, ...(p.DonViQD && Number(p.TiLeQD) > 0 ? [p.DonViQD] : [])].filter(Boolean) : [];
  // Ô xổ ĐVT: ĐVT của hàng trước (kèm quy đổi), rồi ĐVT thông dụng, cuối cùng "Khác…"
  // Ô xổ ĐVT: chỉ ĐVT của mặt hàng (ĐVT chính + quy đổi nếu có) + "Khác…" để tự nhập; hàng mới thì ĐVT thông dụng
  function uOpts(p, cur) {
    const own = p ? units(p) : UNITS.slice();
    if (cur && !own.some(u => norm(u) === norm(cur))) own.push(cur);
    return own.map(u => `<option value="${esc(u)}" ${norm(u) === norm(cur) ? 'selected' : ''}>${esc(u)}</option>`).join('') + '<option value="__">Khác… (tự nhập)</option>';
  }
  const isQD = (p, u) => !!(p && p.DonViQD && Number(p.TiLeQD) > 0 && norm(u) === norm(p.DonViQD) && norm(u) !== norm(p.DonVi));
  function rank(raw, list, freq, limit) {
    const qn = norm(raw).trim(), q = qn.split(/\s+/).filter(Boolean), qc = qn.replace(/\s+/g, '');
    if (!q.length) return list.slice().sort((a, b) => (freq[b.MaSP] || 0) - (freq[a.MaSP] || 0) || a._n.localeCompare(b._n)).slice(0, limit);
    const out = [];
    for (const p of list) {
      let sc = 0;
      if (String(p.MaVach) === raw.trim() || norm(p.MaSP) === qn) sc = 1000;
      else if (p._n.startsWith(qn)) sc = 500;
      else if (q.every(t => p._w.some(w => w.startsWith(t)))) sc = 300 + (p._w[0] && p._w[0].startsWith(q[0]) ? 50 : 0);
      else if (qc.length >= 2 && p._i.startsWith(qc)) sc = 260;
      else if (qc.length >= 2 && p._i.includes(qc)) sc = 200;
      else if (q.every(t => p._s.includes(t))) sc = 120;
      else continue;
      out.push([sc + Math.min(40, (freq[p.MaSP] || 0) * 4) - p._n.length / 100, p]);
    }
    return out.sort((a, b) => b[0] - a[0]).slice(0, limit).map(x => x[1]);
  }
  const hl = (name, raw) => { const q = norm(raw).trim().split(/\s+/).filter(Boolean); if (!q.length) return esc(name);
    return name.split(/(\s+)/).map(w => { const t = q.find(x => norm(w).startsWith(x)); return t ? `<mark>${esc(w.slice(0, t.length))}</mark>${esc(w.slice(t.length))}` : esc(w); }).join(''); };

  /* ===== V11.0.20 HỘP THƯ ĐI: bấm Gửi là xong ngay, đơn tự chuyển về cửa hàng ở nền (mạng chậm/mất vẫn không mất đơn, không trùng – ReqId) ===== */
  const OB_KEY = 'ld_outbox';
  let obApi = null, obBusy = false, obTimer = 0;
  const obGet = () => { try { return JSON.parse(localStorage.getItem(OB_KEY) || '[]') || []; } catch (e) { return []; } };
  const obSet = a => { try { localStorage.setItem(OB_KEY, JSON.stringify(a)); } catch (e) {} window.dispatchEvent(new CustomEvent('ld-outbox')); };
  const obTransient = e => !!(e && (e.transient || /quá thời gian|kết nối|Không gọi được|không phản hồi đúng|đang bận|Failed to fetch|network|timeout/i.test(e.message || String(e))));
  async function flush(callApi) {
    if (callApi) obApi = callApi; if (!obApi || obBusy) return; obBusy = true; clearTimeout(obTimer);
    try {
      for (;;) {
        const q = obGet().filter(x => !x.err); if (!q.length) break;
        const it = q[0];
        try {
          const r = await obApi('bhSaveDraft', it.p);
          obSet(obGet().filter(x => x.id !== it.id));
          window.dispatchEvent(new CustomEvent('ld-sent', { detail: { ok: true, MaNhap: r && r.MaNhap, upd: !!it.p.MaNhap } }));
        } catch (e) {
          if (obTransient(e)) { obTimer = setTimeout(() => flush(), 15000); break; } // mạng/máy chủ chập chờn → thử lại sau
          obSet(obGet().map(x => x.id === it.id ? Object.assign({}, x, { err: e.message || String(e) }) : x));
          window.dispatchEvent(new CustomEvent('ld-sent', { detail: { ok: false, err: e.message || String(e) } }));
        }
      }
    } finally { obBusy = false; }
  }
  window.addEventListener('online', () => flush());
  function mount(el, opt) {
    if (!document.getElementById('ld-css')) { const st = document.createElement('style'); st.id = 'ld-css'; st.textContent = CSS; document.head.appendChild(st); }
    const S = { cat: null, P: [], cart: [], kh: null, newKh: null, tab: 'pick', q: '', grp: '', editId: '', note: '', freq: {}, sugI: 0, sug: [] };
    try { const c = JSON.parse(localStorage.getItem('ld_cat') || 'null'); if (c) setCat(c);
      const d = JSON.parse(localStorage.getItem('ld_cart') || '[]');
      if (Array.isArray(d)) S.cart = d; else { S.cart = d.cart || []; S.editId = d.editId || ''; S.kh = d.kh || null; S.newKh = d.newKh || null; S.note = d.note || ''; }
      S.freq = JSON.parse(localStorage.getItem('ld_freq') || '{}') || {}; } catch (e) {}
    function setCat(c) { S.cat = c; S.P = (c.products || []).map(idx); }
    const save = () => { try { localStorage.setItem('ld_cart', JSON.stringify({ cart: S.cart, editId: S.editId, kh: S.kh, newKh: S.newKh, note: S.note })); } catch (e) {} };
    const call = async (a, d) => opt.callApi(a, d);
    const prod = ma => S.P.find(p => p.MaSP === ma);
    const inCart = ma => S.cart.filter(l => l.MaSP === ma).reduce((s, l) => s + l.SoLuong, 0);
    el.classList.add('ld');
    const msg = (t, err) => { const m = el.querySelector('#ldMsg'); if (m) { m.className = 'msg' + (err ? ' err' : ''); m.textContent = t; m.style.display = t ? '' : 'none'; } };
    const khName = () => S.kh ? S.kh.TenKH : S.newKh ? 'Khách mới: ' + S.newKh.ten : 'Khách lẻ';
    const khSub = () => S.kh ? (S.kh.SoDienThoai || 'Khách quen') : S.newKh ? (S.newKh.sdt || 'khách mới') : 'Mặc định';
    const khAv = () => { const n = S.kh ? S.kh.TenKH : S.newKh ? S.newKh.ten : ''; return n ? n.trim().split(/\s+/).slice(-2).map(w => w[0]).join('').toUpperCase() : 'KL'; };

    function render() {
      const n = S.cart.length;
      el.innerHTML = `<div class="kh" id="ldKh"><div class="av">${esc(khAv())}</div><div class="n"><b>${esc(khName())}</b><span class="mut">${esc(khSub())}</span></div><span class="ch">${S.kh || S.newKh ? 'Đổi khách ›' : 'Chọn khách ›'}</span></div>
        ${S.editId ? `<div class="msg">✎ Đang sửa đơn <b>${esc(S.editId)}</b>. <a href="#" id="ldStop">Bỏ sửa</a></div>` : ''}
        <div class="tabs"><button data-t="pick" class="${S.tab === 'pick' ? 'on' : ''}">Chọn hàng</button><button data-t="cart" class="${S.tab === 'cart' ? 'on' : ''}">Đơn hàng${n ? `<span class="bd">${n}</span>` : ''}</button><button data-t="mine" class="${S.tab === 'mine' ? 'on' : ''}">Đã gửi</button></div>
        <div id="ldMsg" class="msg" style="display:none"></div><div id="ldBody"></div>`;
      el.querySelector('#ldKh').onclick = pickKh;
      if (S.editId) el.querySelector('#ldStop').onclick = e => { e.preventDefault(); reset(); render(); };
      el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { S.tab = b.dataset.t; render(); window.scrollTo({ top: 0 }); });
      const body = el.querySelector('#ldBody');
      if (S.tab === 'pick') renderPick(body); else if (S.tab === 'cart') renderCart(body); else renderMine(body);
      renderBar();
    }
    // Thanh dưới cùng gắn vào <body> (tránh bị khung trang có hiệu ứng chuyển cảnh cắt mất)
    function barEl() { let b = document.getElementById('ldBar'); if (!b) { b = document.createElement('div'); b.id = 'ldBar'; b.className = 'ldbar'; document.body.appendChild(b);
        const t = setInterval(() => { if (!document.body.contains(el) || !el.classList.contains('ld')) { b.remove(); clearInterval(t); } }, 700); } return b; }
    function renderBar() {
      const bar = barEl();
      const n = S.cart.length, label = S.editId ? 'Cập nhật đơn' : 'Gửi đơn';
      if (S.tab === 'mine') { bar.style.display = 'none'; return; } bar.style.display = '';
      bar.innerHTML = S.tab === 'pick'
        ? `<div class="i"><b>${n ? n + ' mặt hàng' : 'Chưa chọn hàng'}</b><span>${esc(khName())}</span></div><button id="ldGo" ${n ? '' : 'disabled'}>Xem đơn ›</button>`
        : `<div class="i"><b>${n} mặt hàng</b><span>Giá do cửa hàng điền</span></div><button id="ldSend" ${n ? '' : 'disabled'}>${label}</button>`;
      const go = bar.querySelector('#ldGo'); if (go) go.onclick = () => { S.tab = 'cart'; render(); window.scrollTo({ top: 0 }); };
      const sd = bar.querySelector('#ldSend'); if (sd) sd.onclick = send;
    }
    function renderPick(body) {
      if (!S.cat) { body.innerHTML = '<div class="mut">Đang tải danh mục hàng…</div>'; return; }
      const gs = [...new Set(S.P.map(p => p.NhomHang).filter(Boolean))].sort();
      body.innerHTML = `<div class="srch">${ICON}<input id="ldQ" placeholder="Gõ tên hàng, mã, hãng… (VD: opbm)" value="${esc(S.q)}" autocomplete="off" enterkeyhint="search"><button class="x" id="ldX" style="${S.q ? '' : 'display:none'}">✕</button><div class="sug" id="ldSug" style="display:none"></div></div>
        ${gs.length ? `<div class="grp">${['', ...gs].map((g, i) => `<button data-g="${i}" class="${S.grp === g ? '' : 's'}">${g ? esc(g) : 'Tất cả'}</button>`).join('')}</div>` : ''}
        <div class="grid" id="ldGrid"></div>`;
      const qi = body.querySelector('#ldQ'), sug = body.querySelector('#ldSug'), x = body.querySelector('#ldX');
      body.querySelectorAll('.grp button').forEach(b => b.onclick = () => { S.grp = +b.dataset.g ? gs[b.dataset.g - 1] : ''; renderPick(body); });
      const draw = () => {
        const list = rank(S.q, S.P.filter(p => !S.grp || p.NhomHang === S.grp), S.freq, 80);
        body.querySelector('#ldGrid').innerHTML = list.map(p => { const n = inCart(p.MaSP);
          const got = S.cart.filter(l => l.MaSP === p.MaSP).map(l => qs(l.SoLuong) + ' ' + l.DonVi).join(' + ');
          return `<div class="pc${n ? ' on' : ''}" data-ma="${esc(p.MaSP)}"><b>${esc(p.TenSP)}</b>${got ? `<div class="ok">✓ ${esc(got)}</div>` : ''}</div>`; }).join('') +
          `<div class="pc add" id="ldNew"><div class="pl">＋</div><div class="m">${S.q ? 'Hàng “' + esc(S.q) + '”' : 'Hàng chưa có'}</div></div>`;
        // Chạm hàng → bảng chọn ĐVT + số lượng (giống app bán hàng)
        body.querySelectorAll('.pc[data-ma]').forEach(c => c.onclick = () => openItem(prod(c.dataset.ma)));
        body.querySelector('#ldNew').onclick = () => openCustom(S.q);
      };
      const drawSug = () => {
        if (!S.q.trim() || document.activeElement !== qi) { sug.style.display = 'none'; S.sug = []; return; }
        S.sug = rank(S.q, S.P, S.freq, 8); if (S.sugI >= S.sug.length) S.sugI = 0;
        sug.innerHTML = S.sug.map((p, i) => `<div class="it${i === S.sugI ? ' on' : ''}" data-i="${i}"><div><div class="t">${hl(p.TenSP, S.q)}</div><div class="d">${esc([p.MaSP, p.ThuongHieu].filter(Boolean).join(' · '))}${inCart(p.MaSP) ? ' · <b style="color:#2e9b5f">đã chọn ' + qs(inCart(p.MaSP)) + '</b>' : ''}</div></div><div class="u">${esc(units(p).join(' / '))}</div></div>`).join('') +
          `<div class="it" data-new="1"><div class="t">＋ Hàng chưa có: “${esc(S.q.trim())}”</div></div>`;
        sug.style.display = '';
        sug.querySelectorAll('.it').forEach(it => { it.onmousedown = e => e.preventDefault(); it.onclick = () => { sug.style.display = 'none'; qi.blur();
          if (it.dataset.new) return openCustom(S.q); const p = S.sug[it.dataset.i]; S.q = ''; qi.value = ''; x.style.display = 'none'; draw(); openItem(p); }; });
      };
      let t; qi.oninput = () => { S.q = qi.value; S.sugI = 0; x.style.display = S.q ? '' : 'none'; drawSug(); clearTimeout(t); t = setTimeout(draw, 120); };
      qi.onfocus = drawSug; qi.onblur = () => setTimeout(() => { sug.style.display = 'none'; }, 180);
      qi.onkeydown = e => {
        const n = S.sug.length;
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) { e.preventDefault(); S.sugI = (S.sugI + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; drawSug(); }
        else if (e.key === 'Enter') { const bc = S.P.find(p => String(p.MaVach) === qi.value.trim()), p = bc || S.sug[S.sugI]; if (p) { e.preventDefault(); sug.style.display = 'none'; S.q = ''; qi.value = ''; qi.blur(); draw(); if (bc) quickAdd(p); else openItem(p); } }
        else if (e.key === 'Escape') sug.style.display = 'none';
      };
      x.onclick = () => { S.q = ''; qi.value = ''; x.style.display = 'none'; draw(); qi.focus(); };
      draw();
    }
    /* Chạm 1 lần: thêm ngay 1 ĐVT chính; sửa ĐVT / số lượng ở danh sách đơn hoặc nút ✎ */
    function quickAdd(p) {
      if (!p) return; const ex = S.cart.find(l => l.MaSP === p.MaSP && norm(l.DonVi) === norm(p.DonVi));
      if (ex) ex.SoLuong = Math.round((ex.SoLuong + 1) * 1000) / 1000; else S.cart.push({ MaSP: p.MaSP, TenSP: p.TenSP, DonVi: p.DonVi, SoLuong: 1 });
      S.freq[p.MaSP] = (S.freq[p.MaSP] || 0) + 1; try { localStorage.setItem('ld_freq', JSON.stringify(S.freq)); } catch (e) {}
      save(); renderBar(); const t = el.querySelector('.tabs button[data-t="cart"]'); if (t) t.innerHTML = 'Đơn hàng<span class="bd">' + S.cart.length + '</span>';
      msg('+1 ' + p.DonVi + ' ' + p.TenSP);
    }
    /* Bảng chọn ĐVT + số lượng (giống app bán hàng) */
    function sheet(html) {
      closeSheet(); const m = document.createElement('div'); m.className = 'ldm'; m.id = 'ldModal';
      m.innerHTML = `<div class="sh">${html}</div>`; m.onclick = e => { if (e.target === m) closeSheet(); };
      document.body.appendChild(m); return m;
    }
    function closeSheet() { const m = document.getElementById('ldModal'); if (m) m.remove(); }
    function openItem(p, li) {
      if (!p && li === undefined) return;
      const line = li !== undefined ? S.cart[li] : null; p = p || (line && prod(line.MaSP)) || null;
      const cur = line ? line.DonVi : (p ? p.DonVi : 'Cái');
      const m = sheet(`<h3>${esc(line ? line.TenSP : p.TenSP)}</h3><div class="mut">${p ? esc([p.MaSP, p.ThuongHieu].filter(Boolean).join(' · ')) + (p.TonKho != null ? ' · tồn ' + qs(p.TonKho) + ' ' + esc(p.DonVi) : '') : 'Hàng mới – cửa hàng sẽ tạo mã'}</div>
        <label>Đơn vị tính</label><select id="ldU" class="us">${uOpts(p, cur)}</select>
        <input id="ldUx" value="${p && !units(p).some(x => norm(x) === norm(cur)) ? esc(cur) : ''}" placeholder="Nhập đơn vị khác (VD: Cuộn, Hộp, Cây)" style="margin-top:.45rem;display:none">
        <div class="hint" id="ldHint"></div>
        <label>Số lượng</label><div class="qt"><button type="button" data-d="-1">−</button><input id="ldQty" type="number" inputmode="decimal" step="any" min="0" value="${line ? line.SoLuong : 1}"><button type="button" data-d="1">+</button></div>
        <div class="qk" id="ldQk"></div>
        <div class="btns">${line ? '<button class="del" id="ldDel">Xoá</button>' : '<button class="s" id="ldCancel">Huỷ</button>'}<button class="ok" id="ldOk">${line ? 'Cập nhật' : 'Thêm vào đơn'}</button></div>`);
      const sel = m.querySelector('#ldU'); let unit = sel.value;
      const q = m.querySelector('#ldQty'), ux = m.querySelector('#ldUx');
      const getU = () => unit === '__' ? (ux.value.trim() || 'Cái') : unit;
      const upd = () => {
        const v = Number(String(q.value).replace(',', '.')) || 0, u = getU();
        ux.style.display = unit === '__' ? '' : 'none';
        let h = '';
        if (p && p.DonViQD && Number(p.TiLeQD) > 0) {
          if (isQD(p, u)) h = `1 ${esc(p.DonVi)} = ${qs(p.TiLeQD)} ${esc(p.DonViQD)}${v > 0 ? ` · ${qs(v)} ${esc(u)} = ${qs(v / p.TiLeQD)} ${esc(p.DonVi)}` : ''}`;
          else if (norm(u) === norm(p.DonVi)) h = `1 ${esc(p.DonVi)} = ${qs(p.TiLeQD)} ${esc(p.DonViQD)}${v > 0 ? ` · ${qs(v)} ${esc(u)} = ${qs(v * p.TiLeQD)} ${esc(p.DonViQD)}` : ''}`;
        }
        m.querySelector('#ldHint').innerHTML = ''; // hệ thống tự quy đổi, không hiện ghi chú
        const quick = isQD(p, u) ? [1, 2, 4, 6, 8, 10, 20, 50] : [1, 2, 5, 10, 20, 50, 100];
        m.querySelector('#ldQk').innerHTML = quick.map(n => `<button type="button" data-n="${n}">${n}</button>`).join('');
        m.querySelectorAll('#ldQk button').forEach(b => b.onclick = () => { q.value = b.dataset.n; upd(); });
        m.querySelector('#ldOk').disabled = !(v > 0);
      };
      sel.onchange = () => { unit = sel.value; upd(); if (unit === '__') ux.focus(); };
      m.querySelectorAll('.qt button').forEach(b => b.onclick = () => { q.value = Math.max(0, Math.round(((Number(q.value) || 0) + Number(b.dataset.d)) * 1000) / 1000); upd(); });
      q.oninput = upd; ux.oninput = upd; q.onfocus = () => q.select();
      m.querySelector('#ldOk').onclick = () => {
        const v = Math.round((Number(String(q.value).replace(',', '.')) || 0) * 1000) / 1000, u = getU(); if (!(v > 0)) return;
        if (line) Object.assign(line, { SoLuong: v, DonVi: u });
        else { const ex = S.cart.find(l => l.MaSP === p.MaSP && norm(l.DonVi) === norm(u));
          if (ex) ex.SoLuong = Math.round((ex.SoLuong + v) * 1000) / 1000; else S.cart.push({ MaSP: p.MaSP, TenSP: p.TenSP, DonVi: u, SoLuong: v });
          S.freq[p.MaSP] = (S.freq[p.MaSP] || 0) + 1; try { localStorage.setItem('ld_freq', JSON.stringify(S.freq)); } catch (e) {} }
        save(); closeSheet(); const keepQ = S.q; render(); S.q = keepQ; msg((line ? 'Đã sửa: ' : '+ ') + qs(v) + ' ' + u + ' ' + (line ? line.TenSP : p.TenSP));
      };
      const del = m.querySelector('#ldDel'); if (del) del.onclick = () => { S.cart.splice(li, 1); save(); closeSheet(); render(); };
      const cc = m.querySelector('#ldCancel'); if (cc) cc.onclick = closeSheet;
      upd(); setTimeout(() => q.focus(), 60);
    }
    function openCustom(name) {
      const m = sheet(`<h3>Hàng chưa có trong danh mục</h3><div class="mut">Cửa hàng sẽ tạo mã và điền giá khi xuất hoá đơn.</div>
        <label>Tên hàng</label><input id="ldCn" value="${esc(name || '')}" placeholder="VD: Van khoá 21 inox">
        <label>Đơn vị tính</label><select id="ldU" class="us">${uOpts(null, 'Cái')}</select>
        <input id="ldUx" placeholder="Nhập đơn vị khác" style="margin-top:.45rem;display:none">
        <label>Số lượng</label><div class="qt"><button type="button" data-d="-1">−</button><input id="ldQty" type="number" inputmode="decimal" step="any" value="1"><button type="button" data-d="1">+</button></div>
        <div class="btns"><button class="s" id="ldCancel">Huỷ</button><button class="ok" id="ldOk">Thêm vào đơn</button></div>`);
      let unit = 'Cái'; const ux = m.querySelector('#ldUx'), q = m.querySelector('#ldQty');
      m.querySelector('#ldU').onchange = e => { unit = e.target.value; ux.style.display = unit === '__' ? '' : 'none'; if (unit === '__') ux.focus(); };
      m.querySelectorAll('.qt button').forEach(b => b.onclick = () => { q.value = Math.max(0, (Number(q.value) || 0) + Number(b.dataset.d)); });
      m.querySelector('#ldCancel').onclick = closeSheet;
      m.querySelector('#ldOk').onclick = () => { const t = m.querySelector('#ldCn').value.trim(), v = Number(String(q.value).replace(',', '.')) || 0, u = unit === '__' ? (ux.value.trim() || 'Cái') : unit;
        if (!t || !(v > 0)) return alert('Nhập tên hàng và số lượng');
        const same = S.P.find(p => p._n.trim() === norm(t).trim());
        S.cart.push(same ? { MaSP: same.MaSP, TenSP: same.TenSP, DonVi: u, SoLuong: v } : { MaSP: '', TenSP: t, DonVi: u, SoLuong: v });
        save(); closeSheet(); S.q = ''; render(); msg('+ ' + qs(v) + ' ' + u + ' ' + t); };
      setTimeout(() => m.querySelector('#ldCn').focus(), 60);
    }
    function renderCart(body) {
      body.innerHTML = `<div>${S.cart.map((l, i) => `<div class="ln2"><div class="h"><div class="n" data-e="${i}"><b>${i + 1}. ${esc(l.TenSP)}</b>${l.MaSP ? '' : ' <span class="mut">· hàng mới</span>'}</div>
          <button class="x" data-x="${i}" title="Xoá hàng này">✕</button></div>
          <div class="b"><select class="lu" data-u="${i}">${uOpts(l.MaSP ? prod(l.MaSP) : null, l.DonVi, true)}</select>
          <div class="st"><button data-d="-1" data-i="${i}">−</button><input data-q="${i}" type="number" inputmode="decimal" step="any" min="0" value="${l.SoLuong}"><button data-d="1" data-i="${i}">+</button></div></div></div>`).join('') || '<div class="mut" style="padding:1rem 0">Chưa có hàng. Sang thẻ <b>Chọn hàng</b> để thêm.</div>'}</div>
        <textarea id="ldNote" rows="2" placeholder="Ghi chú (giao hàng, công trình…)" style="margin-top:.7rem">${esc(S.note || '')}</textarea>
        ${S.cart.length ? '<div class="row"><button class="s" id="ldClr">Xoá cả đơn</button></div>' : ''}`;
      body.querySelectorAll('.st button').forEach(b => b.onclick = () => { const l = S.cart[b.dataset.i]; const v = Math.round((l.SoLuong + Number(b.dataset.d)) * 1000) / 1000;
        if (v <= 0) { if (!confirm('Bỏ “' + l.TenSP + '” khỏi đơn?')) return; S.cart.splice(b.dataset.i, 1); } else l.SoLuong = v; save(); render(); });
      body.querySelectorAll('input[data-q]').forEach(inp => { inp.onfocus = () => inp.select(); inp.onchange = () => { const v = Math.round((Number(String(inp.value).replace(',', '.')) || 0) * 1000) / 1000;
        if (v > 0) { S.cart[inp.dataset.q].SoLuong = v; save(); } else msg('Số lượng phải lớn hơn 0 – bấm ✕ để xoá hàng', true); render(); S.tab = 'cart'; }; });
      body.querySelectorAll('select[data-u]').forEach(s => s.onchange = () => { const l = S.cart[s.dataset.u]; let u = s.value;
        if (u === '__') { // ô nhập ĐVT tự do ngay tại chỗ (sửa được)
          const cur = units(l.MaSP ? prod(l.MaSP) : null).some(x => norm(x) === norm(l.DonVi)) ? '' : l.DonVi;
          const inp = document.createElement('input'); inp.className = 'lu'; inp.value = cur; inp.placeholder = 'Nhập ĐVT'; let done = false;
          const fin = ok => { if (done) return; done = true; const v = inp.value.trim(); if (ok && v) { l.DonVi = v; save(); } render(); };
          inp.onkeydown = e => { if (e.key === 'Enter') fin(true); else if (e.key === 'Escape') fin(false); }; inp.onblur = () => fin(true);
          s.replaceWith(inp); inp.focus(); return;
        }
        l.DonVi = u; const d = S.cart.findIndex((x, j) => j !== +s.dataset.u && x.MaSP && x.MaSP === l.MaSP && norm(x.DonVi) === norm(u));
        if (d >= 0) { S.cart[d].SoLuong = Math.round((S.cart[d].SoLuong + l.SoLuong) * 1000) / 1000; S.cart.splice(+s.dataset.u, 1); }
        save(); render(); });
      body.querySelectorAll('button[data-x]').forEach(b => b.onclick = () => { const l = S.cart.splice(b.dataset.x, 1)[0]; save(); render(); msg('Đã xoá “' + l.TenSP + '”'); });
      body.querySelectorAll('[data-e]').forEach(n => n.onclick = () => { const l = S.cart[n.dataset.e]; openItem(l.MaSP ? prod(l.MaSP) : null, +n.dataset.e); });
      body.querySelector('#ldNote').oninput = e => { S.note = e.target.value; save(); };
      const clr = body.querySelector('#ldClr'); if (clr) clr.onclick = () => { if (confirm('Xoá đơn đang lên?')) { reset(); render(); } };
    }
    function reset() { S.cart = []; S.kh = S.newKh = null; S.note = ''; S.editId = ''; save(); }
    function pickKh() {
      if (!S.cat) return;
      const m = sheet(`<h3>Chọn khách hàng</h3><div class="mut">Không chọn = <b>Khách lẻ</b></div>
        <input id="ldKq" placeholder="Tìm tên hoặc số điện thoại" style="margin-top:.6rem" autocomplete="off"><div id="ldKs" style="max-height:40vh;overflow:auto;margin-top:.3rem"></div>
        <label>Hoặc thêm khách mới</label><div style="display:flex;gap:.5rem"><input id="ldNt" placeholder="Tên khách mới"><input id="ldNs" placeholder="SĐT" inputmode="tel" style="max-width:9rem"></div>
        <div class="btns"><button class="s" id="ldLe">Khách lẻ</button><button class="ok" id="ldNk">Dùng khách mới</button></div>`);
      const q = m.querySelector('#ldKq'), s = m.querySelector('#ldKs');
      const draw = () => { const t = norm(q.value).trim().split(/\s+/).filter(Boolean), d = q.value.replace(/\D/g, '');
        // Tìm thông minh: tên không dấu / đầu từ / chữ cái đầu, SĐT (đầu, cuối, giữa)
        const qn = t.join(' '), qc = t.join(''), only = d.length >= 3 && d.length === qc.length;
        const L = S.cat.customers.map(c => { const n = norm(c.TenKH), w = n.split(/[^a-z0-9]+/).filter(Boolean), ph = String(c.SoDienThoai || '');
            let sc = !t.length ? 1 : only && ph ? (ph.endsWith(d) ? 7 : ph.startsWith(d) ? 6 : ph.includes(d) ? 4 : 0) : 0;
            if (!sc && t.length) sc = n.startsWith(qn) ? 6 : t.every(x => w.some(y => y.startsWith(x))) ? 5 : qc.length >= 2 && w.map(y => y[0]).join('').startsWith(qc) ? 4 : t.every(x => n.includes(x)) ? 2 : 0;
            return [sc, c]; }).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].TenKH.localeCompare(b[1].TenKH)).map(x => x[1]).slice(0, 40);
        s.innerHTML = L.map(c => `<div class="li" data-k="${esc(c.MaKH)}"><div><b>${esc(c.TenKH)}</b><div class="mut">${esc(c.SoDienThoai || '')}</div></div></div>`).join('') || '<div class="mut" style="padding:.6rem">Không tìm thấy – thêm khách mới bên dưới.</div>';
        s.querySelectorAll('.li').forEach(x => x.onclick = () => { S.kh = S.cat.customers.find(c => c.MaKH === x.dataset.k); S.newKh = null; save(); closeSheet(); render(); }); };
      q.oninput = draw; q.onkeydown = e => { if (e.key === 'Enter') { const f = s.querySelector('.li'); if (f) f.click(); } }; draw(); setTimeout(() => q.focus(), 60);
      m.querySelector('#ldLe').onclick = () => { S.kh = S.newKh = null; save(); closeSheet(); render(); };
      m.querySelector('#ldNk').onclick = () => { const ten = m.querySelector('#ldNt').value.trim(); if (!ten) return alert('Nhập tên khách mới');
        S.newKh = { ten, sdt: m.querySelector('#ldNs').value.trim() }; S.kh = null; save(); closeSheet(); render(); };
    }
    function send() {
      if (!S.cart.length) return;
      const upd = !!S.editId, id = 'cc' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const p = { ReqId: id, MaNhap: S.editId, MaKH: S.kh ? S.kh.MaKH : '', TenKhachMoi: S.newKh ? S.newKh.ten : '', SdtKhachMoi: S.newKh ? S.newKh.sdt : '',
        items: S.cart.map(l => ({ MaSP: l.MaSP, TenSP: l.TenSP, DonVi: l.DonVi, SoLuong: l.SoLuong })), GhiChu: S.note || '' };
      obSet(obGet().concat([{ id, p, at: Date.now(), kh: khName() }]));
      reset(); S.tab = 'mine'; render(); window.scrollTo({ top: 0 });
      msg(upd ? '📤 Đã gửi bản sửa – đang chuyển về cửa hàng…' : '📤 Đã gửi đơn – đang chuyển về cửa hàng…');
      flush(call);
    }
    function reopenOut(o) {
      if (S.cart.length && !confirm('Đơn đang lên dở sẽ bị thay. Tiếp tục?')) return;
      closeSheet(); const p = o.p;
      S.editId = p.MaNhap || ''; S.cart = p.items.map(x => Object.assign({}, x));
      S.kh = p.MaKH && S.cat ? S.cat.customers.find(c => c.MaKH === p.MaKH) || null : null;
      S.newKh = p.TenKhachMoi ? { ten: p.TenKhachMoi, sdt: p.SdtKhachMoi || '' } : null; S.note = p.GhiChu || '';
      obSet(obGet().filter(x => x.id !== o.id)); save(); S.tab = 'cart'; render(); msg('Sửa lại rồi bấm ' + (S.editId ? 'Cập nhật đơn' : 'Gửi đơn'));
    }
    function openOut(o) {
      sheet(`<div class="sd-h"><h3>${esc(o.kh || 'Đơn')}</h3><span class="sd-st ${o.err ? 'err' : 'wait'}">${o.err ? '⚠ Chưa gửi được' : '📤 Đang gửi về cửa hàng…'}</span></div>
        ${o.err ? `<div class="sd-lock" style="background:#fde8e8;color:#b91c1c">${esc(o.err)}</div>` : '<div class="mut">Đơn đã lưu trên máy, tự gửi khi có mạng. Có thể thoát app.</div>'}
        <div class="sd-items">${o.p.items.map((x, i) => `<div class="sd-it"><span class="i">${i + 1}</span><span class="t">${esc(x.TenSP)}</span><b>${qs(x.SoLuong)} ${esc(x.DonVi || '')}</b></div>`).join('')}</div>
        <div class="row">${o.err ? '<button class="s dl" id="obDrop">Bỏ đơn</button><button id="obEdit" style="flex:2">✎ Mở lại để sửa</button>' : '<button id="obRetry" style="flex:2">⟳ Gửi lại ngay</button>'}</div>
        <div class="row"><button class="s" id="ldClose">Đóng</button></div>`);
      document.getElementById('ldClose').onclick = closeSheet;
      const e = document.getElementById('obEdit'); if (e) e.onclick = () => reopenOut(o);
      const d = document.getElementById('obDrop'); if (d) d.onclick = () => { if (confirm('Bỏ hẳn đơn chưa gửi được này?')) { obSet(obGet().filter(x => x.id !== o.id)); closeSheet(); } };
      const r = document.getElementById('obRetry'); if (r) r.onclick = () => { closeSheet(); flush(call); };
    }
    /* ===== ĐƠN ĐÃ GỬI: xem lại · sửa / huỷ khi cửa hàng CHƯA xem · lịch sử đã xuất hoá đơn 30 ngày ===== */
    const fdt = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }); };
    const stOf = d => d.MaDon ? { k: 'done', t: '✅ Đã xuất hoá đơn ' + d.MaDon } : d.Seen ? { k: 'seen', t: '👀 Cửa hàng đã xem · đang xử lý' } : { k: 'wait', t: '🕓 Chờ cửa hàng xem · sửa được' };
    const itemsTxt = (d, max) => { const a = (d.items || []).map(x => esc(x.TenSP) + ' <b>× ' + qs(x.SoLuong) + ' ' + esc(x.DonVi || '') + '</b>'); return a.slice(0, max).join(' · ') + (a.length > max ? ' · …' : ''); };
    function editSent(d) {
      if (S.cart.length && S.editId !== d.MaNhap && !confirm('Đơn đang lên dở sẽ bị thay bằng đơn ' + d.MaNhap + '. Tiếp tục?')) return;
      closeSheet();
      S.editId = d.MaNhap; S.cart = d.items.map(x => ({ MaSP: x.MaSP, TenSP: x.TenSP, DonVi: x.DonVi, SoLuong: x.SoLuong }));
      S.kh = d.MaKH && S.cat ? S.cat.customers.find(c => c.MaKH === d.MaKH) || null : null;
      S.newKh = !d.MaKH && /^Khách mới: /.test(d.TenKH || '') ? { ten: d.TenKH.replace(/^Khách mới: /, ''), sdt: '' } : null;
      S.note = String(d.GhiChu || '').split(' | ').filter(x => !/^Khách mới: /.test(x)).join(' | ');
      save(); S.tab = 'cart'; render(); window.scrollTo({ top: 0 }); msg('✎ Đang sửa đơn ' + d.MaNhap + ' – sửa xong bấm Cập nhật đơn');
    }
    async function cancelSent(d) {
      if (!confirm('Huỷ đơn ' + d.MaNhap + ' (' + d.TenKH + ')? Cửa hàng sẽ không nhận đơn này nữa.')) return;
      const b = document.getElementById('ldCancel'); if (b) { b.disabled = true; b.textContent = 'Đang huỷ…'; }
      try { await call('bhCancelDraft', { MaNhap: d.MaNhap }); closeSheet(); if (S.editId === d.MaNhap) reset(); S.tab = 'mine'; render(); msg('🗑 Đã huỷ đơn ' + d.MaNhap); }
      catch (e) { closeSheet(); msg(e.message || String(e), true); renderMine(el.querySelector('#ldBody'), true); }
    }
    function openSent(d) {
      const st = stOf(d);
      sheet(`<div class="sd-h"><h3>${esc(d.MaNhap || d.MaDon)} · ${esc(d.TenKH)}</h3><span class="sd-st ${st.k}">${st.t}</span>
        <div class="mut">${d.MaDon ? 'Xuất hoá đơn lúc ' : 'Gửi lúc '}${esc(fdt(d.MaDon ? d.ThoiGian : d.ThoiGian || d.CapNhat))}${!d.MaDon && d.CapNhat && d.CapNhat !== d.ThoiGian ? ' · sửa lúc ' + esc(fdt(d.CapNhat)) : ''}</div></div>
        ${d.GhiChu ? `<div class="sd-note">📝 ${esc(d.GhiChu)}</div>` : ''}
        <div class="sd-items">${(d.items || []).map((x, i) => `<div class="sd-it"><span class="i">${i + 1}</span><span class="t">${esc(x.TenSP)}</span><b>${qs(x.SoLuong)} ${esc(x.DonVi || '')}</b></div>`).join('')}</div>
        ${st.k === 'wait' ? `<div class="row"><button class="s dl" id="ldCancel">Huỷ đơn</button><button id="ldEdit" style="flex:2">✎ Sửa đơn</button></div>`
          : `<div class="sd-lock">${st.k === 'seen' ? '🔒 Cửa hàng đã xem đơn này nên không sửa / huỷ được nữa. Cần đổi gì hãy gọi cửa hàng.' : '🔒 Đơn đã thành hoá đơn – chỉ xem lại.'}</div>`}
        <div class="row"><button class="s" id="ldClose">Đóng</button></div>`);
      document.getElementById('ldClose').onclick = closeSheet;
      const e = document.getElementById('ldEdit'); if (e) e.onclick = () => editSent(d);
      const c = document.getElementById('ldCancel'); if (c) c.onclick = () => cancelSent(d);
    }
    async function renderMine(body, fresh) {
      let cached = null; try { cached = JSON.parse(localStorage.getItem('ld_sent') || 'null'); } catch (e) {}
      const draw = (r, loading) => {
        const list = Array.isArray(r) ? r : (r.list || []), done = Array.isArray(r) ? [] : (r.done || []);
        const wait = list.filter(d => !d.Seen), seen = list.filter(d => d.Seen);
        const card = d => { const st = stOf(d); return `<div class="sd ${st.k}" data-k="${esc(d.MaNhap || d.MaDon)}"><div class="sd-top"><b>${esc(d.TenKH)}</b><span class="sd-st ${st.k}">${st.k === 'wait' ? 'Chờ xem' : st.k === 'seen' ? 'Đã xem' : 'Đã xuất HĐ'}</span></div>
          <div class="mut">${esc(d.MaNhap || '')}${d.MaDon ? ' → ' + esc(d.MaDon) : ''} · ${(d.items || []).length} mặt hàng · ${esc(fdt(d.MaDon ? d.ThoiGian : d.CapNhat))}</div>
          <div class="sd-li">${itemsTxt(d, 3)}</div>${st.k === 'wait' ? '<div class="sd-act">✎ Chạm để xem · sửa · huỷ</div>' : ''}</div>`; };
        const sec = (t, a, note) => a.length ? `<div class="sd-sec">${t} <span>${a.length}</span></div>${note ? `<div class="mut" style="margin:-.2rem 0 .4rem">${note}</div>` : ''}${a.map(card).join('')}` : '';
        const ob = obGet();
        const obCard = o => `<div class="sd ${o.err ? 'err' : 'out'}" data-ob="${esc(o.id)}"><div class="sd-top"><b>${esc(o.kh || '')}</b><span class="sd-st ${o.err ? 'err' : 'out'}">${o.err ? '⚠ Lỗi' : '<i class="spin"></i>Đang gửi'}</span></div>
          <div class="mut">${o.p.MaNhap ? 'Sửa đơn ' + esc(o.p.MaNhap) + ' · ' : ''}${o.p.items.length} mặt hàng · ${esc(fdt(o.at))}</div><div class="sd-li">${itemsTxt(o.p, 3)}</div>${o.err ? `<div class="sd-act" style="color:#b91c1c">${esc(o.err)}</div>` : ''}</div>`;
        const obHtml = ob.length ? `<div class="sd-sec">📤 Đang chuyển về cửa hàng <span>${ob.length}</span></div>${ob.map(obCard).join('')}` : '';
        body.innerHTML = `<div class="sd-bar"><span class="mut">${loading ? 'Đang cập nhật…' : 'Đơn bạn đã gửi về cửa hàng'}</span><button class="s" id="ldRf">⟳ Tải lại</button></div>`
          + obHtml + (sec('🕓 Chờ cửa hàng xem', wait, 'Còn sửa / huỷ được cho tới khi cửa hàng xem đơn.') + sec('👀 Cửa hàng đã xem – đang xử lý', seen) + sec('✅ Đã xuất hoá đơn (30 ngày)', done)
            || (obHtml ? '' : '<div class="empty-sd">Chưa có đơn nào.<br>Đơn bạn gửi sẽ hiện ở đây để xem lại.</div>'));
        body.querySelectorAll('.sd[data-ob]').forEach(c => c.onclick = () => { const o = obGet().find(x => x.id === c.dataset.ob); if (o) openOut(o); });
        const all = list.concat(done);
        body.querySelectorAll('.sd[data-k]').forEach(c => c.onclick = () => { const d = all.find(x => (x.MaNhap || x.MaDon) === c.dataset.k); if (d) openSent(d); });
        body.querySelector('#ldRf').onclick = () => renderMine(body, true);
      };
      if (cached) draw(cached, true); else body.innerHTML = '<div class="mut">Đang tải…</div>';
      try { const r = await call('bhMyDrafts', {}); try { localStorage.setItem('ld_sent', JSON.stringify(r)); } catch (e) {}
        if (S.tab === 'mine' && body.isConnected) draw(r, false); }
      catch (e) { if (body.isConnected) { if (cached) draw(cached, false); body.insertAdjacentHTML('afterbegin', `<div class="msg err">${esc(e.message)}</div>`); } }
    }
    // hộp thư đi đổi → vẽ lại tab Đã gửi; gửi xong → báo + tải lại danh sách
    const onOb = () => { if (!document.body.contains(el)) return window.removeEventListener('ld-outbox', onOb); if (S.tab === 'mine' && !document.getElementById('ldModal')) renderMine(el.querySelector('#ldBody')); };
    const onSent = ev => { if (!document.body.contains(el)) return window.removeEventListener('ld-sent', onSent); const d = ev.detail || {};
      msg(d.ok ? '✅ Cửa hàng đã nhận ' + (d.upd ? 'bản sửa đơn ' : 'đơn ') + (d.MaNhap || '') : '⚠ Chưa gửi được: ' + d.err + ' – xem ở mục Đang chuyển', !d.ok); };
    window.addEventListener('ld-outbox', onOb); window.addEventListener('ld-sent', onSent);
    flush(call);
    render();
    call('bhCatalog', {}).then(c => { setCat(c); try { localStorage.setItem('ld_cat', JSON.stringify(c)); } catch (e) {} if (S.tab === 'pick' && !document.getElementById('ldModal')) render(); })
      .catch(e => { if (!S.cat) msg('Không tải được danh mục: ' + e.message, true); });
  }
  window.LenDon = { mount, flush };
})();
