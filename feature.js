/* Badawia Café - digital menu with "order from your table": guests pick items, choose their table, and the order lands in the café screen. */
window.FEATURE = (() => {
 const M = [
  { id: 'sh', ar: 'الشيشة', en: 'Shisha', icon: '♨', items: [['تفاحتين', 'Double apple'], ['نعناع', 'Mint'], ['عنب بالنعناع', 'Grape mint'], ['ليمون بالنعناع', 'Lemon mint'], ['رأس فواكه طازجة', 'Fresh fruit head']] },
  { id: 'hot', ar: 'مشروبات ساخنة', en: 'Hot drinks', icon: '☕', items: [['شاي بالنعناع الطازج', 'Fresh mint tea'], ['شاي بدوي على الفحم', 'Bedouin tea over coals'], ['كركديه ساخن', 'Hot hibiscus'], ['قهوة تركي', 'Turkish coffee'], ['قهوة بالهيل', 'Cardamom coffee']] },
  { id: 'cold', ar: 'مشروبات باردة', en: 'Cold drinks', icon: '❄', items: [['عصير مانجو', 'Mango juice'], ['كركديه بارد', 'Iced hibiscus'], ['ليمون بالنعناع', 'Lemon mint'], ['آيس كوفي', 'Iced coffee'], ['ميلك شيك', 'Milkshake'], ['آيس كريم', 'Ice cream']] }
 ];
 const st = { cat: 'sh', tray: {}, table: '' };
 const L = {
  ar: { kick: 'المنيو', title: 'اطلب من طاولتك، <em>بدون انتظار.</em>', sub: 'امسح الكود على طاولتك، اختر ما تحب، والطلب يصل للمطبخ فورًا. (الأسعار يحددها المكان)', tray: 'طلبك', empty: 'اختر من المنيو', table: 'رقم الطاولة', send: 'أرسل الطلب للمطبخ', ok: 'وصل طلبك! رقم', need: 'اختر الطاولة وشيئًا من المنيو', note: 'ملاحظة للطلب', qr: 'هذا الكود يوضع على كل طاولة' },
  en: { kick: 'Menu', title: 'Order from your table, <em>no waiting.</em>', sub: 'Scan the code on your table, pick what you like, and the order reaches the kitchen at once. (Prices set by the café)', tray: 'Your order', empty: 'Pick from the menu', table: 'Table number', send: 'Send to the kitchen', ok: 'Order received! No.', need: 'Pick a table and something from the menu', note: 'Note', qr: 'This code goes on every table' }
 };
 const nm = (it, lang) => lang === 'ar' ? it[0] : it[1];
 const key = (c, i) => c + ':' + i;
 function drawTray(ctx) {
  const l = L[ctx.lang], E = Object.entries(st.tray).filter(([, n]) => n > 0);
  ctx.$('#mnTray').innerHTML = E.length ? E.map(([k, n]) => { const [c, i] = k.split(':'); const it = M.find(x => x.id === c).items[i]; return `<li><span>${nm(it, ctx.lang)}</span><span class="q"><button type="button" data-q="${k}" data-d="-1">−</button><b>${n}</b><button type="button" data-q="${k}" data-d="1">+</button></span></li>`; }).join('') : `<li class="e">${l.empty}</li>`;
  ctx.$('#mnCount').textContent = E.reduce((a, [, n]) => a + n, 0);
  ctx.$$('[data-q]').forEach(b => b.onclick = () => { st.tray[b.dataset.q] = Math.max(0, (st.tray[b.dataset.q] || 0) + +b.dataset.d); drawTray(ctx); drawMenu(ctx); });
 }
 function drawMenu(ctx) {
  const c = M.find(x => x.id === st.cat);
  ctx.$('#mnItems').innerHTML = c.items.map((it, i) => { const n = st.tray[key(c.id, i)] || 0; return `<button type="button" class="mn-it ${n ? 'on' : ''}" data-add="${key(c.id, i)}"><span>${nm(it, ctx.lang)}</span><i>${n ? '× ' + n : '+'}</i></button>`; }).join('');
  ctx.$$('[data-add]').forEach(b => b.onclick = () => { st.tray[b.dataset.add] = (st.tray[b.dataset.add] || 0) + 1; drawMenu(ctx); drawTray(ctx); });
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat mn"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="mn-grid">
    <div class="mn-menu"><div class="mn-tabs">${M.map(c => `<button type="button" data-cat="${c.id}" class="${st.cat === c.id ? 'on' : ''}"><i>${c.icon}</i>${ctx.nm(c)}</button>`).join('')}</div><div class="mn-items" id="mnItems"></div></div>
    <aside class="mn-side">
     <div class="mn-qr"><svg viewBox="0 0 29 29" width="74" height="74" shape-rendering="crispEdges"><rect width="29" height="29" fill="#fff"/>${Array.from({ length: 140 }, (_, k) => { const x = (k * 7 + k * k) % 25 + 2, y = (k * 11 + 3 * k) % 25 + 2; return `<rect x="${x}" y="${y}" width="1" height="1" fill="#1a0d0a"/>`; }).join('')}<path d="M2 2h7v7H2zM20 2h7v7h-7zM2 20h7v7H2z" fill="none" stroke="#1a0d0a" stroke-width="1.4"/><path d="M4.5 4.5h2v2h-2zM22.5 4.5h2v2h-2zM4.5 22.5h2v2h-2z" fill="#1a0d0a"/></svg><small>${l.qr}</small></div>
     <h3>${l.tray} <b id="mnCount">0</b></h3><ul class="mn-tray" id="mnTray"></ul>
     <label><span>${l.table}</span><select id="mnTable"><option value="">—</option>${[...Array(12)].map((_, i) => `<option ${st.table == i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}${['B1', 'B2', 'B3', 'B4'].map(b => `<option ${st.table === b ? 'selected' : ''}>${b}</option>`).join('')}</select></label>
     <label><span>${l.note}</span><input id="mnNote"></label>
     <button type="button" class="btn pri wide" id="mnSend">${l.send}</button><p class="err" id="mnErr" hidden>${l.need}</p><p class="mn-ok" id="mnOk" hidden></p>
    </aside></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; drawMenu(ctx); drawTray(ctx);
   ctx.$$('[data-cat]').forEach(b => b.onclick = () => { st.cat = b.dataset.cat; ctx.$$('[data-cat]').forEach(x => x.classList.toggle('on', x === b)); drawMenu(ctx); });
   $('#mnTable').onchange = e => st.table = e.target.value;
   $('#mnSend').onclick = () => {
    const l = L[ctx.lang], E = Object.entries(st.tray).filter(([, n]) => n > 0);
    if (!st.table || !E.length) { $('#mnErr').hidden = false; return; }
    $('#mnErr').hidden = true;
    const items = E.map(([k, n]) => { const [c, i] = k.split(':'); return n + ' ' + M.find(x => x.id === c).items[i][1]; }).join(', ');
    const sv = [...new Set(E.map(([k]) => ({ sh: 'shisha', hot: 'tea', cold: 'juice' })[k.split(':')[0]]))];
    const now = new Date(), tm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    const it = ctx.DB.add({ name: (ctx.lang === 'ar' ? 'طاولة ' : 'Table ') + st.table, phone: '0000000000', kind: 'order', table: st.table, items, services: sv, date: ctx.DB.off(0), time: tm, source: 'website', notes: $('#mnNote').value.trim() });
    st.tray = {}; drawMenu(ctx); drawTray(ctx);
    $('#mnOk').hidden = false; $('#mnOk').textContent = `✓ ${l.ok} ${it.id}`;
   };
  }
 };
})();
