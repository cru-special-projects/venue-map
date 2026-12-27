// Address: index.html?v=Indianapolis&room=WR B - 1st Floor
// v = the location, room = the Schedule tab's Location/Location text, used as written.
// #s= holds the sessions to list when a room is tapped: title||room||start||end, rows split by ~~.
// Everything after # stays on the phone; it is never sent to the web host.
(() => {
  const $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const venue = VENUES[q.get('v')] || Object.values(VENUES)[0];
  const stage = $('stage'), plane = $('plane'), pic = $('pic'), svg = $('shapes');
  let floor, on = [], view = { x: 0, y: 0, s: 1 };

  // ---------- finding rooms by name ----------
  const clean = s => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const all = venue.floors.flatMap(f => f.rooms.map(r => ({ ...r, floor: f })));
  const named = t => all.filter(r => [r.name, r.say, ...(r.also || [])].some(n => n && clean(n) === clean(t)));

  // "101-102", "304-306", "WR B - 1st Floor", "Room 105" all come from the Schedule tab.
  function match(text) {
    if (!clean(text)) return [];
    const t = text.replace(/\s*(-|\/\/|,|\()\s*\d+(st|nd|rd|th) floor\)?\s*$/i, '').replace(/^(room|rm\.?)\s+/i, '').trim();
    const hit = named(text).length ? named(text) : named(t);
    if (hit.length) return hit;
    const range = t.match(/^(.*?)(\d+|[a-z])\s*[-–]\s*(\d+|[a-z])$/i);
    if (range) {
      const [, pre, a, b] = range, num = /^\d+$/.test(a);
      if (num !== /^\d+$/.test(b)) return [];
      const lo = num ? +a : a.toUpperCase().charCodeAt(0), hi = num ? +b : b.toUpperCase().charCodeAt(0);
      if (hi < lo || hi - lo > 30) return [];
      const out = [];
      for (let i = lo; i <= hi; i++) out.push(...named(pre + (num ? i : String.fromCharCode(i))));
      return out.filter(r => r.floor === out[0].floor);
    }
    return [];
  }

  // ---------- sessions in a room ----------
  const box = r => { const p = points(r.at); return [Math.min(...p.map(a => a[0])), Math.min(...p.map(a => a[1])), Math.max(...p.map(a => a[0])), Math.max(...p.map(a => a[1]))]; };
  const inside = (r, big) => { const a = box(r), b = box(big); return a[0] >= b[0] - 5 && a[1] >= b[1] - 5 && a[2] <= b[2] + 5 && a[3] <= b[3] + 5; };
  const same = (a, b) => a.name === b.name && a.floor === b.floor;
  // Glide may send the text as typed, so a title like "100% Real" has a % that isn't a code. Keep those as they are.
  const loose = t => t.replace(/(%[0-9a-f]{2})+/gi, m => { try { return decodeURIComponent(m); } catch (e) { return m; } });
  const raw = loose((location.hash.match(/s=(.*)/s) || [])[1] || '');
  const sessions = raw.split('~~').filter(Boolean).map(x => {
    const [title, room, start, end] = x.split('||'), at = new Date(start), to = new Date(end);
    return { title, at, to: isNaN(to) ? new Date(+at + 36e5) : to, rooms: match(room || '') };
  }).filter(s => s.title && !isNaN(s.at) && s.rooms.length).sort((a, b) => a.at - b.at);
  // An event in the whole ballroom also shows when someone taps one section of it.
  const happening = rooms => sessions.filter(s => s.rooms.some(x => rooms.some(r => same(r, x) || (x.whole && r.floor === x.floor && inside(r, x)))));

  function showEvents(rooms, earlier) {
    const el = $('events'), all = happening(rooms), now = new Date();
    el.hidden = !sessions.length || !rooms.length; el.innerHTML = '';
    if (el.hidden) return;
    const list = earlier ? all : all.filter(s => s.to > now), gone = all.length - list.length;
    let day = '';
    const add = (tag, text, to = el) => { const n = document.createElement(tag); n.textContent = text; to.append(n); return n; };
    if (gone) add('button', `Show ${gone} earlier`).onclick = () => showEvents(rooms, true);
    list.forEach(s => {
      const d = s.at.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      if (d !== day) add('h2', day = d);
      const p = add('p', ''); add('time', s.at.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), p);
      const on = s.at <= now && s.to > now; add('span', (on ? 'Now: ' : '') + s.title, p); p.classList.toggle('now', on);
    });
    if (!list.length) add('p', gone ? 'Nothing else in this room.' : 'Nothing scheduled in this room.');
    el.scrollTop = 0;
  }

  // ---------- drawing ----------
  const points = at => Array.isArray(at[0]) ? at : [[at[0], at[1]], [at[2], at[1]], [at[2], at[3]], [at[0], at[3]]];

  function showFloor(f) {
    if (floor === f) return;
    floor = f;
    plane.style.width = f.w + 'px'; plane.style.height = f.h + 'px';
    $('oops').hidden = true;
    pic.src = f.image; pic.alt = venue.title + ', ' + f.name;
    svg.setAttribute('viewBox', `0 0 ${f.w} ${f.h}`);
    // Whole-ballroom shapes go underneath, so a tap picks the smaller room on top.
    svg.innerHTML = [...f.rooms].sort((a, b) => !!b.whole - !!a.whole)
      .map(r => `<polygon class="room" data-i="${f.rooms.indexOf(r)}" points="${points(r.at).join(' ')}"/>`).join('');
    [...$('floors').children].forEach((b, i) => b.setAttribute('aria-pressed', venue.floors[i] === f));
  }

  function select(rooms, label, move = true) {
    on = rooms;
    if (rooms.length) showFloor(rooms[0].floor);
    const idx = rooms.map(r => floor.rooms.findIndex(x => x.name === r.name));
    svg.querySelectorAll('.room').forEach(p => p.classList.toggle('on', idx.includes(+p.dataset.i)));
    $('what').textContent = rooms.length ? label || rooms.map(r => r.say || r.name).join(', ') : label || venue.title;
    $('where').textContent = rooms.length ? floor.name : label ? 'Not marked on this map' : floor.name + '. Tap a room or search.';
    showEvents(rooms);
    if (move) rooms.length ? zoomTo(rooms) : fit(); else place(view);
  }

  // ---------- moving ----------
  const size = () => ({ w: stage.clientWidth, h: stage.clientHeight });
  const fitScale = () => Math.min(size().w / floor.w, size().h / floor.h);
  function place(v) {
    const { w, h } = size(), min = fitScale();
    const s = Math.max(min, Math.min(v.s, min * 12));
    const edge = (p, box, len) => len <= box ? (box - len) / 2 : Math.min(box * .3, Math.max(box * .7 - len, p));
    view = { s, x: edge(v.x, w, floor.w * s), y: edge(v.y, h, floor.h * s) };
    plane.style.transform = `translate(${view.x}px,${view.y}px) scale(${s})`;
  }
  const fit = () => place({ x: 0, y: 0, s: 0 });
  function zoomTo(rooms) {
    const p = rooms.flatMap(r => points(r.at)), xs = p.map(a => a[0]), ys = p.map(a => a[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), { w, h } = size();
    // Leave the room at about a third of the screen so the halls around it still show.
    const s = Math.min(w * .34 / (x1 - x0), h * .34 / (y1 - y0), fitScale() * 3.2);
    const k = Math.max(s, fitScale());
    place({ s: k, x: w / 2 - (x0 + x1) / 2 * k, y: h / 2 - (y0 + y1) / 2 * k });
  }
  function zoomAt(cx, cy, factor) {
    const min = fitScale(), s = Math.max(min, Math.min(view.s * factor, min * 12)), k = s / view.s;
    place({ s, x: cx - (cx - view.x) * k, y: cy - (cy - view.y) * k });
  }

  // ---------- fingers ----------
  // Handled here, because Glide apps turn off the browser's own pinch zoom.
  const down = new Map(); let moved = 0, lastTap = 0, pinched = false;
  const local = e => { const b = stage.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  stage.addEventListener('pointerdown', e => {
    if (!plane.contains(e.target) && e.target !== stage) return;
    stage.setPointerCapture(e.pointerId);
    if (!down.size) { moved = 0; pinched = false; }
    down.set(e.pointerId, local(e));
    if (down.size > 1) pinched = true;
  });
  stage.addEventListener('pointermove', e => {
    const was = down.get(e.pointerId); if (!was) return;
    const now = local(e), other = [...down].find(([id]) => id !== e.pointerId);
    if (other) {
      const o = other[1], d0 = Math.hypot(was.x - o.x, was.y - o.y), d1 = Math.hypot(now.x - o.x, now.y - o.y);
      place({ ...view, x: view.x + (now.x - was.x) / 2, y: view.y + (now.y - was.y) / 2 });
      if (d0 > 0) zoomAt((now.x + o.x) / 2, (now.y + o.y) / 2, d1 / d0);
    } else {
      moved += Math.hypot(now.x - was.x, now.y - was.y);
      place({ ...view, x: view.x + now.x - was.x, y: view.y + now.y - was.y });
    }
    down.set(e.pointerId, now);
  });
  const lift = e => {
    const p = down.get(e.pointerId); if (!p) return;
    down.delete(e.pointerId);
    if (e.type !== 'pointerup' || down.size || pinched || moved > 8) return;
    if (Date.now() - lastTap < 300) { zoomAt(p.x, p.y, 2); lastTap = 0; return; }
    lastTap = Date.now();
    const el = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains('room'));
    if (el) select([{ ...floor.rooms[+el.dataset.i], floor }]);
  };
  stage.addEventListener('pointerup', lift);
  stage.addEventListener('pointercancel', lift);
  stage.addEventListener('wheel', e => {
    if (e.target.closest('#list')) return;
    e.preventDefault(); const p = local(e); zoomAt(p.x, p.y, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .002)));
  }, { passive: false });
  // Older iPhones still try to zoom the whole page.
  document.addEventListener('gesturestart', e => e.preventDefault());

  // ---------- controls ----------
  venue.floors.forEach(f => {
    const b = document.createElement('button');
    b.textContent = f.short; b.setAttribute('aria-label', f.name);
    b.onclick = () => { showFloor(f); $('list').hidden = true; select([]); };
    $('floors').append(b);
  });
  if (venue.floors.length < 2) $('floors').hidden = true;
  $('fit').onclick = () => select([]);
  $('again').onclick = () => { $('oops').hidden = true; pic.src = floor.image + '?' + Date.now(); };
  pic.onerror = () => { $('oops').hidden = false; };

  const find = $('find'), list = $('list');
  const results = () => { const t = clean(find.value); return all.filter(r => clean([r.name, r.say, ...(r.also || [])].join(' ')).includes(t)); };
  const pick = r => { list.hidden = true; find.value = ''; find.blur(); select([r]); };
  function showList() {
    list.innerHTML = '';
    const r = results();
    r.forEach(x => {
      const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('span');
      b.textContent = x.say || x.name; s.textContent = x.floor.name; b.append(s); b.onclick = () => pick(x);
      li.append(b); list.append(li);
    });
    if (!r.length) list.innerHTML = '<p>No room by that name.</p>';
    list.hidden = false;
  }
  find.addEventListener('focus', showList);
  find.addEventListener('input', showList);
  find.addEventListener('keydown', e => {
    if (e.key === 'Enter' && results().length) pick(results()[0]);
    if (e.key === 'Escape') { list.hidden = true; find.blur(); }
  });
  stage.addEventListener('pointerdown', e => { if (!list.contains(e.target)) { list.hidden = true; find.blur(); } });

  // ---------- start ----------
  const asked = (q.get('room') || '').trim(), rooms = match(asked);
  showFloor(rooms.length ? rooms[0].floor : venue.floors[0]);
  select(rooms, asked && (rooms.length === 1 ? rooms[0].say || rooms[0].name : asked));
  let last = size().w;
  addEventListener('resize', () => { if (size().w !== last) { last = size().w; on.length ? zoomTo(on) : fit(); } else place(view); });
  // Keep the page and floor images on the phone, so the map still opens on bad hotel wifi.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.mapTest = { match, sessions, happening };
})();
