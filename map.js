// Address: index.html?v=Indianapolis&room=WR B - 1st Floor
// v = the location, room = the Schedule tab's Location/Location text, used as written.
// #room= can also be a whole session line (title||room||start||end||rowID). When its room isn't one room ("Various Locations"),
// the map opens on your room in the campus list with that title, or on every session that starts at the same time.
// #s= holds the sessions to list when a room is tapped: title||room||start||end||rowID, rows split by ~~.
// #o=...&s= adds the app's link to a session without its row ID, so tapping a listed session opens it in the app.
// #c=Campus Times~~campus||room||date and time~~...& adds a button with that name for a list of rooms by campus. Repeat c= for
// each list (Outreach Orientation, Campus Times); the buttons keep that order. They go before o= and s=.
// #u=the person's own campus, before c=. The campus button then goes straight to that campus's next room.
// here = a room or place, for a sign that says "You are here".
// Everything after # stays on the phone; it is never sent to the web host.
// theme = dark (the app's look, and the default) or light.
(() => {
  const $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const venue = ({}).hasOwnProperty.call(VENUES, q.get('v') || '') && VENUES[q.get('v')];
  if (!venue) { // Never show another city's hotel.
    document.body.innerHTML = '<p class="none">There is no interactive map for this location yet. Please use the map images in the app.</p>';
    return;
  }
  const stage = $('stage'), plane = $('plane'), pic = $('pic'), svg = $('shapes');
  let floor, on = [], label = '', view = { x: 0, y: 0, s: 1 };
  if (window.self !== window.top) document.documentElement.classList.add('framed');
  if (q.get('theme') === 'light') document.documentElement.dataset.theme = 'light';

  // Glide may send the text as typed, so a title like "100% Real" has a % that isn't a code. Keep those as they are.
  const loose = t => t.replace(/(%[0-9a-f]{2})+/gi, m => { try { return decodeURIComponent(m); } catch (e) { return m; } });
  // The room can come before the # or, better, after it (#room=...&s=...), where & and # in a name do no harm.
  const wanted = (q.get('room') || loose((location.hash.match(/^#room=(.*?)(?=&u=|&c=|&o=|&s=|$)/s) || [])[1] || '')).trim();
  const [opened, openRoom, openAt] = wanted.includes('||') ? wanted.split('||').map(k => k.replace(/[\s\u00a0\u202f]+/g, ' ').trim()) : ['', wanted, ''];

  // ---------- finding rooms by name ----------
  const clean = s => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const all = venue.floors.flatMap(f => f.rooms.map(r => ({ ...r, floor: f })));
  const named = t => all.filter(r => [r.name, r.say, ...(r.also || [])].some(n => n && clean(n) === clean(t)));

  const places = (venue.places || []).filter(p => p.rooms).map(p => ({ ...p, found: p.rooms.flatMap(n => all.filter(r => r.name === n)) })).filter(p => p.found.length);

  // "101-102", "304-306", "WR B - 1st Floor", "Room 105" all come from the Schedule tab.
  function match(text) {
    if (!clean(text)) return [];
    const t = text.replace(/\s*(-|\/\/|,|\()\s*\d+(st|nd|rd|th) floor\)?\s*$/i, '').replace(/^(room|rm\.?)\s+/i, '').trim();
    const hit = named(text).length ? named(text) : named(t);
    if (hit.length) return hit;
    const place = places.find(p => clean(p.name) === clean(t));
    if (place) return place.found.filter(r => r.floor === place.found[0].floor);
    const gap = t.match(/\bbetween (\S+) (?:&|and) (\S+)$/i); // "Prefunction between 306 & 309": light up both rooms, the card says the rest
    if (gap) return match(gap[1]).concat(match(gap[2]));
    const parts = t.split(/\s*(?:,|\/|&|\+| and )\s*/i).filter(Boolean);
    if (parts.length > 1) {
      const pre = (parts[0].match(/^(.*\s)\S+$/) || [])[1] || '';
      const out = parts.flatMap((x, n) => { const own = match(x); return own.length || !n ? own : match(pre + x); });
      return out.filter(r => r.floor === out[0].floor);
    }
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
  const raw = loose((location.hash.match(/[#&]s=(.*)/s) || [])[1] || '');
  const sessions = raw.split('~~').filter(Boolean).map(x => {
    // The sheet writes times with a special space (1:30\u00a0PM) that some phones can't read as a time.
    const [title, room, start, end, id] = x.split('||').map(k => k.replace(/[\s\u00a0\u202f]+/g, ' ').trim()), at = new Date(start), to = new Date(end);
    if (to < at) to.setDate(to.getDate() + 1); // 11:00 PM to 12:30 AM ends the next day
    return { title, room, id: (id || '').trim(), at, to: isNaN(to) ? new Date(+at + 36e5) : to, guess: isNaN(to), rooms: match(room || '') };
  }).filter(s => s.title && !isNaN(s.at) && s.rooms.length).sort((a, b) => a.at - b.at);
  // Only ever open a Glide app, whatever the link says.
  const opens = (() => { try { const u = new URL(loose((location.hash.match(/[#&]o=([^&]*)/) || [])[1] || '')); return u.protocol === 'https:' && /(^|\.)glide\.page$/.test(u.hostname) ? u.href : ''; } catch (e) { return ''; } })();
  const clock = d => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  // Where each campus meets. The name differs by location: Campus Times, Community Times, Team Times.
  // The person's own rows follow the app's own rule: the row's name sits inside their campus name, or is one of a comma list.
  const mycampus = clean(loose((location.hash.match(/[#&]u=(.*?)(?=&c=|&o=|&s=|$)/s) || [])[1] || ''));
  const lists = [...location.hash.matchAll(/[#&]c=(.*?)(?=&c=|&o=|&s=|$)/gs)].map(k => {
    const [name, ...lines] = loose(k[1]).split('~~').map(x => x.trim()).filter(Boolean), list = { name, rows: [] };
    lines.forEach(x => {
      const [campus, room, when] = x.split('||').map(k => (k || '').replace(/[\s\u00a0\u202f]+/g, ' ').trim()), at = new Date(when || '');
      if (!campus || !room) return;
      let c = list.rows.find(k => k.name === campus && k.room === room);
      if (!c) list.rows.push(c = { name: campus, room, found: match(room), at: [], list });
      if (!isNaN(at)) c.at.push(at);
    });
    list.rows.forEach(c => { c.at.sort((a, b) => a - b); c.when = c.at.map(d => d.toLocaleDateString('en-US', { weekday: 'short' }) + ' ' + clock(d)).join(' and '); });
    list.rows.sort((a, b) => a.name.localeCompare(b.name) || (a.at[0] || 0) - (b.at[0] || 0));
    const exact = list.rows.filter(c => clean(c.name) === mycampus);
    list.mine = !mycampus ? [] : exact.length ? exact : list.rows.filter(c => c.name.split(',').some(n => clean(n) && ` ${mycampus} `.includes(` ${clean(n)} `)));
    return list;
  }).filter(l => l.rows.length);
  // The room for the next meeting, or the last one when all are over. Meetings run about an hour.
  const nextMine = l => { const t = Date.now() - 36e5, up = c => c.at.find(d => +d > t); return l.mine.filter(up).sort((a, b) => up(a) - up(b))[0] || l.mine[l.mine.length - 1]; };
  let meeting = null; // the campus row now showing, if any
  let block = null; // the sessions of one time slot, such as Seminars Session 1, if that is what's showing
  // An event in the whole ballroom also shows when someone taps one section of it.
  const happening = rooms => sessions.filter(s => s.rooms.some(x => rooms.some(r => same(r, x) || (x.whole && r.floor === x.floor && inside(r, x)))));

  const span = s => { if (s.guess) return clock(s.at); const a = clock(s.at), b = clock(s.to); return (a.slice(-2) === b.slice(-2) ? a.slice(0, -3) : a) + ' - ' + b; };
  const add = (to, tag, text) => { const n = document.createElement(tag); n.textContent = text; to.append(n); return n; };

  function showEvents(earlier) {
    const el = $('events'), all = block || happening(on), now = new Date();
    el.innerHTML = '';
    const list = earlier || block ? all : all.filter(s => s.to > now), gone = all.length - list.length;
    let day = '';
    if (gone) add(el, 'button', `Show ${gone} earlier`).onclick = () => showEvents(true);
    list.forEach(s => {
      const d = s.at.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      if (d !== day) add(el, 'h2', day = d);
      const link = opens && s.id, row = add(el, link ? 'a' : 'div', ''), live = s.at <= now && s.to > now;
      add(row, 'time', (live ? 'Now, ' : '') + span(s)); add(row, 'b', s.title); if (block) add(row, 'span', s.room); row.classList.toggle('now', live);
      if (link) { row.href = opens + encodeURIComponent(s.id); row.target = '_top'; row.onclick = () => row.classList.add('busy'); }
    });
    if (!list.length) add(el, 'p', gone ? 'Nothing else in this room.' : 'Nothing scheduled in this room.');
    el.scrollTop = 0;
  }

  // ---------- landmarks and "you are here" ----------
  const away2 = (r, x, y) => { const b = box(r); return Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3])); };
  function near(r) {
    const b0 = box(r);
    if (Math.max(b0[2] - b0[0], b0[3] - b0[1]) > 450) return ''; // too big a room for "near" to help
    const m = (r.floor.marks || []).filter(k => !clean(r.name).startsWith(k[0])).map(k => [away2(r, k[1], k[2]), k[0]]).sort((a, b) => a[0] - b[0])[0];
    return m && m[0] < 260 ? ', near the ' + m[1] : '';
  }
  const spot = match(q.get('here') || '')[0];

  // ---------- the card at the bottom ----------
  function card() {
    const now = new Date(), list = block || happening(on), next = list.find(s => s.to > now), away = on.length && !here().length;
    const can = list.length > 0, on_ = [...new Set(on.map(r => r.floor.name))];
    let line = on.length ? (on_.length > 1 ? 'On ' + on_.length + ' floors' : on_[0] + (on.length < 4 ? near(on[0]) : '')) : spot && !label ? 'You are here: ' + (spot.say || spot.name) + '. Where to?' : label ? 'Not marked on this map' : 'Tap a room to see what\'s there';
    const c = meeting;
    const other = c && c.list.mine.includes(c) && c.list.mine.find(k => k !== c && k.name === c.name && k.at[0] > c.at[0]);
    $('all').hidden = !c; $('all').textContent = 'All campuses';
    if (c) line = c.room + (!on.length ? '. Not marked on this map' : /floor/i.test(c.room) ? '' : ', ' + on_[0]) + (c.when ? '. ' + c.when : '') + (other ? `. Then ${other.room}, ${other.when}` : '');
    else if (block) line = (on_.length > 1 ? 'On ' + on_.length + ' floors' : on_[0]) + `. ${block.length} sessions, ${block[0].at.toLocaleDateString('en-US', { weekday: 'short' })} ${clock(block[0].at)}`;
    else if (sessions.length && on.length && !can && !on.every(r => r.plain)) line += '. Nothing scheduled';
    if (can && !c && !block) line += next ? (next.at <= now ? `. Now: ${next.title}` : `. Next: ${next.title}, ${next.at.toLocaleDateString('en-US', { weekday: 'short' })} ${clock(next.at)}`) : '. Nothing else in this room';
    if (spot && on.length && on_.length === 1 && on[0].floor !== spot.floor) line = 'Go to the ' + line;
    $('what').textContent = label || venue.title;
    $('where').textContent = line;
    $('sheet').classList.toggle('can', can);
    $('more').hidden = !can || !!away; $('back').hidden = !away; $('clear').hidden = !on.length && !label;
    if (!can) lift(false);
  }
  function lift(up) {
    $('sheet').classList.toggle('up', up); $('events').hidden = !up;
    $('open').setAttribute('aria-expanded', up); $('more').setAttribute('aria-label', up ? 'Hide sessions' : 'Show sessions');
    if (up) showEvents();
    $('app').classList.toggle('reading', up);
    settle();
  }
  const settle = () => { $('zoom').style.bottom = $('sheet').offsetHeight + 10 + 'px'; };

  // ---------- drawing ----------
  const points = at => Array.isArray(at[0]) ? at : [[at[0], at[1]], [at[2], at[1]], [at[2], at[3]], [at[0], at[3]]];

  const here = () => on.filter(r => r.floor === floor);
  function draw() {
    // Whole-ballroom shapes go underneath, so a tap picks the smaller room on top.
    let html = [...floor.rooms].sort((a, b) => !!b.whole - !!a.whole)
      .map(r => `<polygon class="room" data-i="${floor.rooms.indexOf(r)}" points="${points(r.at).join(' ')}"/>`).join('');
    const lit = here().map(r => points(r.at));
    if (lit.length) {
      html += `<path class="dim" d="M0 0H${floor.w}V${floor.h}H0Z${lit.map(p => 'M' + p.join('L') + 'Z').join('')}"/>`;
      html += lit.map(p => `<polygon class="halo" points="${p.join(' ')}"/>`).join('') + lit.map(p => `<polygon class="edge" points="${p.join(' ')}"/>`).join('');
    }
    svg.innerHTML = html;
    $('tag').hidden = !lit.length; $('tag').textContent = label;
    [...$('floors').children].forEach(b => {
      b.setAttribute('aria-pressed', b.f === floor);
      const has = on.some(r => r.floor === b.f); b.classList.toggle('has', has);
      b.setAttribute('aria-label', b.f.name + (has ? ', has ' + label : ''));
    });
    [...$('quick').children].forEach(b => b.setAttribute('aria-pressed', b.list ? !!meeting && meeting.list === b.list : on.length > 0 && !meeting && b.p.name === label));
  }
  function showFloor(f) {
    if (floor === f) return;
    floor = f;
    plane.style.width = f.w + 'px'; plane.style.height = f.h + 'px';
    $('oops').hidden = true;
    pic.src = f.image; pic.alt = venue.title + ', ' + f.name;
    svg.setAttribute('viewBox', `0 0 ${f.w} ${f.h}`);
  }
  const title = rooms => rooms.map(r => r.say || r.name).join(', ');

  function select(rooms, text, smooth = true, row = null, slot = null) {
    meeting = row; block = slot;
    on = rooms; label = text || title(rooms);
    const jump = rooms.length && floor !== rooms[0].floor;
    if (rooms.length) showFloor(rooms[0].floor);
    closeList(); lift(false); card(); draw(); settle();
    if (rooms.length) zoomTo(here(), smooth && !jump); else fit(smooth);
  }
  // Places on several floors, such as restrooms: start with the floor on screen.
  const go = p => select([...p.found].sort((a, b) => (b.floor === floor) - (a.floor === floor)), p.name);

  // ---------- moving ----------
  const size = () => ({ w: stage.clientWidth, h: stage.clientHeight });
  // The part of the map not covered by the buttons and the card.
  const clear = () => { const { w, h } = size(); return { x: 8, y: 58, w: w - 16, h: Math.max(90, h - 66 - $('sheet').offsetHeight) }; };
  const crop = () => floor.crop || [0, 0, floor.w, floor.h];
  const fitScale = () => { const c = crop(), a = clear(); return Math.min((a.w - 52) / (c[2] - c[0]), a.h / (c[3] - c[1])); };
  function frame(x0, y0, x1, y1, s, cx) {
    const a = clear();
    return { s, x: (cx ?? a.x + a.w / 2) - (x0 + x1) / 2 * s, y: a.y + a.h / 2 - (y0 + y1) / 2 * s };
  }
  let run = 0;
  function place(v) {
    const { w, h } = size(), min = fitScale(), c = crop();
    const s = Math.max(min * .9, Math.min(v.s, min * 12));
    const edge = (p, len, a, b) => Math.min(len * .6 - a * s, Math.max(len * .4 - b * s, p));
    view = { s, x: edge(v.x, w, c[0], c[2]), y: edge(v.y, h, c[1], c[3]) };
    svg.style.setProperty('--k', 1 / s);
    plane.style.transform = `translate(${view.x}px,${view.y}px) scale(${s})`;
    $('dot').hidden = !spot || spot.floor !== floor;
    if (!$('dot').hidden) { const b = box(spot); $('dot').style.transform = `translate(${view.x + (b[0] + b[2]) / 2 * s}px,${view.y + (b[1] + b[3]) / 2 * s}px)`; }
    const lit = here();
    if (lit.length) {
      const b = lit.map(box), x = (Math.min(...b.map(k => k[0])) + Math.max(...b.map(k => k[2]))) / 2, y = Math.min(...b.map(k => k[1]));
      // Separate spots (two restrooms) get the tag over the first one, not over the gap.
      const wide = lit.length > 1 && !b.every((k, i) => !i || b.some((m, j) => j < i && k[0] <= m[2] + 40 && k[2] >= m[0] - 40 && k[1] <= m[3] + 40 && k[3] >= m[1] - 40));
      const tx = wide ? (b[0][0] + b[0][2]) / 2 : x, ty = wide ? b[0][1] : y;
      $('tag').style.transform = `translate(${view.x + tx * s}px,${view.y + ty * s - 9}px) translate(-50%,-100%)`;
    }
  }
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  function glide(to, smooth = true) {
    const id = ++run, from = { ...view }, t0 = performance.now();
    if (!smooth || still.matches || document.hidden) return place(to);
    const step = t => {
      if (id !== run) return;
      const k = Math.min(1, (t - t0) / 300), e = 1 - (1 - k) ** 3, s = from.s * (to.s / from.s) ** e;
      // Move so the zoom heads straight for the target.
      const m = to.s === from.s ? e : (s - from.s) / (to.s - from.s);
      place({ s, x: from.x + (to.x - from.x) * m, y: from.y + (to.y - from.y) * m });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const fit = smooth => { const c = crop(), a = clear(); glide(frame(...c, fitScale(), a.x + (a.w - 52) / 2), smooth); };
  function zoomTo(rooms, smooth) {
    const b = rooms.map(box), x0 = Math.min(...b.map(k => k[0])), y0 = Math.min(...b.map(k => k[1])), x1 = Math.max(...b.map(k => k[2])), y1 = Math.max(...b.map(k => k[3])), a = clear();
    // Leave the room at about a third of the screen so the halls around it still show.
    const s = Math.max(fitScale(), Math.min(a.w * .4 / (x1 - x0), a.h * .4 / (y1 - y0), fitScale() * 3));
    glide(frame(x0, y0, x1, y1, s), smooth);
  }
  function zoomed(cx, cy, factor) {
    const min = fitScale(), s = Math.max(min * .9, Math.min(view.s * factor, min * 12)), k = s / view.s;
    return { s, x: cx - (cx - view.x) * k, y: cy - (cy - view.y) * k };
  }
  const middle = f => { const a = clear(); glide(zoomed(a.x + a.w / 2, a.y + a.h / 2, f)); };

  // ---------- fingers ----------
  // Handled here, because Glide apps turn off the browser's own pinch zoom.
  const down = new Map(); let moved = 0, lastTap = 0, pinched = false;
  const local = e => { const b = stage.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  stage.addEventListener('pointerdown', e => {
    run++; stage.setPointerCapture(e.pointerId);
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
      if (d0 > 0) place(zoomed((now.x + o.x) / 2, (now.y + o.y) / 2, d1 / d0));
    } else {
      moved += Math.hypot(now.x - was.x, now.y - was.y);
      if (moved > 6) place({ ...view, x: view.x + now.x - was.x, y: view.y + now.y - was.y });
    }
    down.set(e.pointerId, now);
  });
  // How far a tap is from a room, in screen pixels. Zero means inside its box.
  const gap = (r, p) => { const b = box(r), x = (p.x - view.x) / view.s, y = (p.y - view.y) / view.s; return Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3])) * view.s; };
  function tap(p, e) {
    const x = (p.x - view.x) / view.s, y = (p.y - view.y) / view.s;
    const word = (floor.labels || []).find(l => x >= l.at[0] && x <= l.at[2] && y >= l.at[1] && y <= l.at[3]);
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains('room'));
    if (word && (!hit || word.first)) {
      const place = places.find(k => k.name === word.place), room = floor.rooms.find(k => k.name === word.room);
      if (place) return go(place);
      if (room) return select([{ ...room, floor }]);
    }
    const near = floor.rooms.filter(r => !r.whole).map(r => ({ r, d: gap(r, p) })).filter(k => k.d < 16).sort((a, b) => a.d - b.d);
    const r = hit ? floor.rooms[+hit.dataset.i] : near[0] && near[0].r;
    if (!r) return;
    const b = box(r), small = Math.min(b[2] - b[0], b[3] - b[1]) * view.s < 24;
    // Tiny rooms packed together: zoom in first, so the next tap can't miss.
    if (small && near.length > 1 && view.s < fitScale() * 2) return glide(zoomed(p.x, p.y, 2.6));
    select([{ ...r, floor }]);
  }
  const letGo = e => {
    const p = down.get(e.pointerId); if (!p) return;
    down.delete(e.pointerId);
    if (e.type !== 'pointerup' || down.size || pinched || moved > 8) return;
    if (Date.now() - lastTap < 280) { glide(zoomed(p.x, p.y, 2)); lastTap = 0; return; }
    lastTap = Date.now(); tap(p, e);
  };
  stage.addEventListener('pointerup', letGo);
  stage.addEventListener('pointercancel', letGo);
  stage.addEventListener('wheel', e => { e.preventDefault(); run++; const p = local(e); place(zoomed(p.x, p.y, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .002)))); }, { passive: false });
  // Older iPhones still try to zoom the whole page.
  document.addEventListener('gesturestart', e => e.preventDefault());

  // ---------- buttons ----------
  [...venue.floors].reverse().forEach(f => {
    const b = add($('floors'), 'button', f.short); b.f = f;
    b.onclick = () => { showFloor(f); lift(false); card(); draw(); settle(); here().length ? zoomTo(here(), false) : fit(false); };
  });
  if (venue.floors.length < 2) $('floors').hidden = true;
  (venue.places || []).forEach(v => {
    if (v.campus) {
      lists.forEach(l => {
        const b = add($('quick'), 'button', l.name); b.p = {}; b.list = l;
        b.onclick = () => { const c = nextMine(l); if (b.getAttribute('aria-pressed') === 'true') select([]); else if (c) pick(c); else pickCampus(l); };
      });
      return;
    }
    const p = places.find(k => k.name === v.name); if (!v.quick || !p) return;
    const b = add($('quick'), 'button', p.name); b.p = p; b.onclick = () => b.getAttribute('aria-pressed') === 'true' ? select([]) : go(p);
  });
  $('in').onclick = () => middle(1.7); $('out').onclick = () => middle(1 / 1.7); $('fit').onclick = () => { lift(false); fit(); };
  $('clear').onclick = () => select([]);
  $('back').onclick = () => select(on, label);
  // Keep the room in view above the list.
  const pull = up => { lift(up); zoomTo(here(), true); };
  $('more').onclick = () => pull(!$('sheet').classList.contains('up'));
  const bar = $('open'); let from = null, dragged = false;
  bar.onpointerdown = e => { from = e.clientY; dragged = false; bar.setPointerCapture(e.pointerId); };
  bar.onpointerup = e => {
    const d = e.clientY - from;
    if (Math.abs(d) > 24 && !$('more').hidden) { dragged = true; pull(d < 0); }
  };
  bar.onclick = () => { if (dragged) { dragged = false; return; } if (!$('more').hidden) $('more').onclick(); else if (!$('back').hidden) $('back').onclick(); };
  $('again').onclick = () => { $('oops').hidden = true; pic.src = floor.image + '?' + Date.now(); };
  pic.onerror = () => { $('oops').hidden = false; };

  // ---------- search ----------
  const find = $('find'), listEl = $('list');
  let only = null; // the campus list being picked from
  const pick = c => select(c.found, c.name, true, c);
  const pickCampus = l => { only = l; find.focus(); showList(); };
  $('all').onclick = () => pickCampus(meeting.list);
  function closeList() { listEl.hidden = true; $('cancel').hidden = true; $('app').classList.remove('finding'); only = null; find.placeholder = 'Find a room'; find.value = ''; find.blur(); }
  const fits = r => clean([r.name, r.say, ...(r.also || [])].join(' ')).includes(clean(find.value));
  function showList() {
    listEl.innerHTML = '';
    const p = only ? [] : places.filter(fits), rows = [];
    const row = (text, act, side) => { const b = add(listEl, 'button', text); if (side) add(b, 'span', side); b.onclick = act; rows.push(act); };
    find.placeholder = only ? 'Find your campus' : 'Find a room';
    const first = c => clean(c.name).startsWith(clean(find.value)) ? 0 : 1; // "eastern" finds Eastern before Northeastern
    const put = (head, cs) => { if (cs.length) { add(listEl, 'h2', head); cs.forEach(c => row(c.name, () => pick(c), c.room + (c.when ? ', ' + c.when : ''))); } };
    const listCampuses = () => {
      if (only && !clean(find.value)) put('Your campus', only.mine);
      (only ? [only] : lists).forEach(l => put(l.name, l.rows.filter(c => clean(c.name + ' ' + (only ? c.room : '')).includes(clean(find.value))).sort((a, b) => first(a) - first(b))));
    };
    if (only) listCampuses();
    if (p.length) { add(listEl, 'h2', 'Places'); p.forEach(x => row(x.name, () => go(x))); }
    if (!only) venue.floors.forEach(f => {
      const r = all.filter(x => x.floor === f && fits(x) && !p.some(k => k.name === x.name));
      if (r.length) { add(listEl, 'h2', f.name); r.forEach(x => row(x.say || x.name, () => select([x]))); }
    });
    if (!only && clean(find.value)) listCampuses();
    if (!rows.length) add(listEl, 'p', only ? 'No campus by that name.' : 'No room or campus by that name.');
    listEl.hidden = false; $('cancel').hidden = false; $('app').classList.add('finding'); listEl.scrollTop = 0;
    return rows;
  }
  find.addEventListener('focus', showList);
  find.addEventListener('input', showList);
  find.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const r = showList(); if (r.length) r[0](); }
    if (e.key === 'Escape') closeList();
  });
  $('cancel').onclick = closeList;

  // ---------- start ----------
  const asked = openRoom, start = match(asked), when = new Date(openAt);
  showFloor(start.length ? start[0].floor : spot ? spot.floor : venue.floors[0]);
  const list = !start.length && opened && lists.find(l => clean(l.name) === clean(opened));
  const slot = start.length || !/various|multiple|several/i.test(openRoom) || isNaN(when) ? [] : sessions.filter(s => +s.at === +when);
  if (list) { // Campus Times on Thursday opens on Thursday's room
    const c = list.mine.find(k => k.at.some(d => d.toDateString() === when.toDateString())) || nextMine(list);
    if (c) select(c.found, c.name, false, c); else { select([], '', false); only = list; showList(); }
  } else if (slot.length) select(slot.flatMap(s => s.rooms).filter((x, n, a) => a.findIndex(y => same(x, y)) === n), opened, false, null, slot);
  else select(start, asked && (start.length === 1 ? title(start) : opened && !start.length ? opened : asked), false);
  if (spot && !asked) zoomTo([spot], false);
  const redo = () => { settle(); here().length ? zoomTo(here(), false) : spot && !label && spot.floor === floor ? zoomTo([spot], false) : fit(false); };
  let wide = innerWidth, tall = innerHeight, seen = 0;
  // Glide can make its frame taller than the phone. Use only the part that shows, so the card is never below the screen.
  const watch = new IntersectionObserver(all => {
    const h = Math.min(innerHeight, Math.max(seen, Math.round(all[all.length - 1].intersectionRect.height), 420));
    if (h !== seen) { seen = h; $('app').style.height = h + 'px'; if (listEl.hidden) redo(); }
  }, { threshold: Array.from({ length: 41 }, (_, i) => i / 40) });
  const measure = () => { seen = 0; watch.unobserve(document.documentElement); watch.observe(document.documentElement); };
  measure();
  // Glide sizes its frame a moment after the page loads, so measure again whenever the frame changes.
  addEventListener('resize', () => { if (innerWidth !== wide || innerHeight !== tall) { wide = innerWidth; tall = innerHeight; measure(); } });
  // Keep the page and floor images on the phone, so the map still opens on bad hotel wifi.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => r.active.postMessage({ save: [`venues/${q.get('v')}.js`].filter(() => q.get('v') !== 'Indianapolis').concat(venue.floors.map(f => f.image)) })).catch(() => {});
  window.mapTest = { match, sessions, happening, go, places, state: () => ({ view, on: on.map(r => r.name), floor: floor.name, app: $('app').offsetHeight, inner: innerHeight }) };
})();
