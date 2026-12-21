/* M SPAWN — Slice 1 builder brick for Bannon (boss order 2026-12-14).
   In-match BUILD panel: picture-card tray, tap-to-place on ring-side grid,
   drag to move, rotate/delete, layout -> localStorage + URL hash share state.
   Self-contained: hooks Bannon globals when present (bare scene/camera lexical
   globals, window.arenaGroup, window.THREE + GLTFLoader), degrades to a
   layout-only panel when THREE/scene are absent. Does not edit shipped HTML;
   load after the game script: <script src="mspawn_builder.js"></script> */
(function () {
  'use strict';
  if (window.MSPAWN) return;

  var LS_KEY = 'bannon_builder_layout';
  var GRID = 1;                 // metres per snap step
  var RING_HALF = 3.4;          // keep placements off the mat by default
  var ASSET_BASE = (window.MSPAWN_ASSET_BASE || '');

  /* Packed asset catalog (names verified in bannon-pack / Bannon-play). */
  /* Boss order 2026-12-14: real WWE 2K weapons/props only — KayKit blocky
     table/barrel/torch removed. Weapon GLBs live in Bannon repo
     assets/models/2k26/weapons/ (60 GLBs, connector-verified); download
     queue in WEAPONS_INVENTORY.md until packed into Bannon-play. */
  var CATALOG = [
    { id: 'table', label: 'TABLE', kind: 'prop', h: 0.78, w: 1.9, url: 'assets/models/2k26/weapons/0005-table.glb', glyph: '▭', hue: 28 },
    { id: 'ladder', label: 'LADDER', kind: 'prop', h: 2.4, w: 1.0, url: 'assets/models/2k26/weapons/0011-ladder.glb', glyph: 'H', hue: 200 },
    { id: 'ladder12', label: 'LADDER 12FT', kind: 'prop', h: 3.6, w: 1.2, url: 'assets/models/2k26/weapons/0161-ladder-12ft.glb', glyph: 'H', hue: 24 },
    { id: 'chair', label: 'STEEL CHAIR', kind: 'prop', h: 0.9, w: 0.7, url: 'assets/models/2k26/weapons/0004-dent-able-chair-black.glb', glyph: '⌑', hue: 160 },
    { id: 'kendo', label: 'KENDO STICK', kind: 'prop', h: 1.1, w: 0.3, url: 'assets/models/2k26/weapons/4112-kendo-stick.glb', glyph: '/', hue: 36 },
    { id: 'sledge', label: 'SLEDGEHAMMER', kind: 'prop', h: 0.9, w: 0.4, url: 'assets/models/2k26/weapons/2989-hhh-sledgehammer.glb', glyph: 'T', hue: 0 },
    { id: 'trashcan', label: 'TRASH CAN', kind: 'prop', h: 0.8, w: 0.6, url: 'assets/models/2k26/weapons/0167-trash-can.glb', glyph: '⬢', hue: 140 },
    { id: 'trashlid', label: 'TRASH LID', kind: 'prop', h: 0.5, w: 0.6, url: 'assets/models/2k26/weapons/4326-trash-lid.glb', glyph: '○', hue: 140 },
    { id: 'stopsign', label: 'STOP SIGN', kind: 'prop', h: 0.8, w: 0.7, url: 'assets/models/2k26/weapons/4322-stop-sign.glb', glyph: '⬣', hue: 0 },
    { id: 'barbedbat', label: 'BARBED BAT', kind: 'prop', h: 0.9, w: 0.3, url: 'assets/models/2k26/weapons/4118-barbed-wire-bat.glb', glyph: '/', hue: 300 },
    { id: 'bat', label: 'BASEBALL BAT', kind: 'prop', h: 0.9, w: 0.3, url: 'assets/models/2k26/weapons/4029-baseball-bat.glb', glyph: '/', hue: 28 },
    { id: 'guitar', label: 'GUITAR', kind: 'prop', h: 1.0, w: 0.5, url: 'assets/models/2k26/weapons/6333-elias-samson-guitar.glb', glyph: '♪', hue: 280 },
    { id: 'shovel', label: 'SHOVEL', kind: 'prop', h: 1.2, w: 0.4, url: 'assets/models/2k26/weapons/4113-shovel.glb', glyph: '†', hue: 90 },
    { id: 'crutch', label: 'CRUTCH', kind: 'prop', h: 1.2, w: 0.4, url: 'assets/models/2k26/weapons/4115-crutch.glb', glyph: '†', hue: 190 },
    { id: 'lighttube', label: 'LIGHT TUBE', kind: 'prop', h: 1.2, w: 0.2, url: 'assets/models/2k26/weapons/4116-light-tube.glb', glyph: '|', hue: 180 },
    { id: 'twoxfour', label: '2X4', kind: 'prop', h: 1.2, w: 0.3, url: 'assets/models/2k26/weapons/0151-2x4.glb', glyph: '▬', hue: 28 },
    { id: 'announcer', label: 'DESK', kind: 'prop', h: 1.1, w: 2.6, url: 'assets/reference/wwe2k26/glb/arena/0006_announcer_table.glb', glyph: '▬', hue: 210 },
    { id: 'barricade', label: 'BARRICADE', kind: 'prop', h: 1.1, w: 2.4, url: 'assets/reference/wwe2k26/glb/arena/barricade_full_a.glb', glyph: '▦', hue: 265 },
    { id: 'ledbar', label: 'LED WALL', kind: 'prop', h: 1.2, w: 2.4, url: 'assets/reference/wwe2k26/glb/arena/barricade_modern_led_lod1.glb', glyph: '▩', hue: 300 },
    { id: 'stairs', label: 'STAIRS', kind: 'prop', h: 1.2, w: 1.6, url: 'assets/reference/wwe2k26/glb/arena/stairs.glb', glyph: '⌐', hue: 200 },
    { id: 'fence', label: 'CHAIN FENCE', kind: 'prop', h: 2.2, w: 2.4, url: 'assets/reference/wwe2k26/glb/arena/9383_chain_link_fence.glb', glyph: '▦', hue: 200 },
    { id: 'ringbell', label: 'RING BELL', kind: 'prop', h: 0.5, w: 0.6, url: 'assets/reference/wwe2k26/glb/arena/0003_ringbell.glb', glyph: '◔', hue: 48 },
    { id: 'light', label: 'LIGHT RIG', kind: 'prop', h: 3.2, w: 3.2, url: 'assets/reference/wwe2k26/glb/arena/9271_light_rig.glb', glyph: '✦', hue: 48 },
    { id: 'search', label: 'SEARCHLIGHT', kind: 'prop', h: 2.2, w: 1.6, url: 'assets/reference/wwe2k26/glb/arena/9282_search_light.glb', glyph: '☀', hue: 54 },
    { id: 'titantron', label: 'TITANTRON', kind: 'prop', h: 4.5, w: 6.0, url: 'assets/reference/wwe2k26/glb/arena/titantron.glb', glyph: '▣', hue: 280 },
    { id: 'entrance', label: 'ENTRANCE', kind: 'prop', h: 3.5, w: 5.0, url: 'assets/reference/wwe2k26/glb/arena/2910_bw_entrance.glb', glyph: '⌂', hue: 190 },
    { id: 'crowd', label: 'CROWD', kind: 'crowd', h: 1.7, url: 'assets/reference/wwe2k26/glb/audience/C_00_textured.glb', glyph: '♟', hue: 130 },
    { id: 'crowd2', label: 'CROWD F', kind: 'crowd', h: 1.65, url: 'assets/reference/wwe2k26/glb/audience/F_00_textured.glb', glyph: '♟', hue: 330 },
    { id: 'bannon', label: 'BANNON', kind: 'wrestler', h: 1.9, url: 'assets/models/BANNON_rigged.glb', img: 'assets/portraits/BANNON.png' },
    { id: 'viper', label: 'VIPER', kind: 'wrestler', h: 1.8, url: 'assets/models/VIPER.glb', img: 'assets/portraits/VIPER.png' },
    { id: 'titan', label: 'TITAN', kind: 'wrestler', h: 2.1, url: 'assets/models/TITAN.glb', img: 'assets/portraits/TITAN.png' },
    { id: 'kage', label: 'KAGE', kind: 'wrestler', h: 1.8, url: 'assets/models/KAGE_rigged.glb', img: 'assets/portraits/KAGE.png' },
    { id: 'golem', label: 'GOLEM', kind: 'wrestler', h: 2.2, url: 'assets/models/GOLEM_rigged.glb', img: 'assets/portraits/GOLEM.png' },
    { id: 'jager', label: 'JAGER', kind: 'wrestler', h: 1.9, url: 'assets/models/JAGER.glb', glyph: 'J', hue: 0 }
  ];
  var byId = {};
  CATALOG.forEach(function (c) { byId[c.id] = c; });

  /* ---- host hooks (discovered in BANNON_v150.html) ---- */
  function bare(name) {
    try { return Function('return (typeof ' + name + '!=="undefined")?' + name + ':null')(); }
    catch (e) { return null; }
  }
  function getTHREE() { return window.THREE || bare('THREE'); }
  function getScene() { return window.scene || bare('scene'); }
  function getCamera() { return window.camera || bare('camera'); }
  function getRenderer() { return window.renderer || bare('renderer'); }

  var items = [];        // {uid,id,x,z,ry,s,obj}
  var selected = null;
  var placing = null;    // catalog entry awaiting floor tap
  var group = null;      // THREE.Group holding built items
  var uidSeq = 1;

  function ensureGroup() {
    var T = getTHREE(), scene = getScene();
    if (!T || !scene) return null;
    if (!group) { group = new T.Group(); group.name = 'MSPAWN_BUILDER'; }
    if (group.parent !== scene) scene.add(group); // survives buildArena() rebuilds
    return group;
  }

  function placeholder(T, cat) {
    var pw = Math.min(0.8, cat.w || 0.8);
    var geo = new T.BoxGeometry(pw, cat.h, pw);
    var mat = new T.MeshStandardMaterial({ color: new T.Color('hsl(' + (cat.hue || 260) + ',45%,40%)'), transparent: true, opacity: 0.55 });
    var m = new T.Mesh(geo, mat);
    m.position.y = cat.h / 2;
    var g = new T.Group(); g.add(m); return g;
  }

  function spawnObject(item) {
    var T = getTHREE(), g = ensureGroup();
    if (!T || !g) return;
    var cat = byId[item.id]; if (!cat) return;
    var holder = new T.Group();
    holder.position.set(item.x, 0, item.z);
    holder.rotation.y = item.ry || 0;
    holder.scale.setScalar(item.s || 1);
    holder.userData.mspawnUid = item.uid;
    g.add(holder);
    item.obj = holder;
    var ph = placeholder(T, cat);
    holder.add(ph);
    if (T.GLTFLoader) {
      try {
        new T.GLTFLoader().load(ASSET_BASE + cat.url, function (gltf) {
          try {
            var m = gltf.scene;
            m.updateMatrixWorld(true);
            var bb = new T.Box3().setFromObject(m);
            var size = new T.Vector3(); bb.getSize(size);
            var fitH = cat.h / Math.max(0.01, size.y);
            var fitW = (cat.w || 99) / Math.max(0.01, size.x, size.z);
            m.scale.setScalar(Math.min(fitH, fitW));
            m.updateMatrixWorld(true);
            bb.setFromObject(m);
            var ctr = new T.Vector3(); bb.getCenter(ctr);
            m.position.x -= ctr.x; m.position.z -= ctr.z; m.position.y -= bb.min.y;
            m.traverse(function (o) {
              if (o.isMesh) {
                o.castShadow = true;
                if (o.material && o.material.clone) o.material = o.material.clone();
                /* arena ambient is intentionally near-black; self-lift placed
                   props via emissiveMap so they read at ring-side */
                if (o.material && o.material.map && o.material.emissive) {
                  o.material.emissiveMap = o.material.map;
                  o.material.emissive.setHex(0x3a3a3a);
                  o.material.needsUpdate = true;
                }
              }
            });
            holder.remove(ph);
            holder.add(m);
            markSelected();
          } catch (e) { try { console.warn('[MSPAWN] fit failed ' + cat.url, e); } catch (_) {} }
        }, undefined, function (err) {
          try { console.warn('[MSPAWN] asset load failed: ' + ASSET_BASE + cat.url, err); } catch (_) {}
          toast(cat.label + ' asset missing — placeholder shown');
        });
      } catch (e) { /* keep placeholder */ }
    }
  }

  function markSelected() {
    items.forEach(function (it) {
      if (!it.obj) return;
      it.obj.traverse(function (o) {
        if (o.isMesh && o.material && o.material.emissive) {
          if (!o.material.userData.mspawnCloned && o.material.clone) {
            o.material = o.material.clone(); o.material.userData.mspawnCloned = true;
          }
          try { o.material.emissive.setHex(it === selected ? 0x6a4a1a : (o.material.emissiveMap ? 0x3a3a3a : 0x000000)); } catch (e) {}
        }
      });
    });
    renderActions();
  }

  /* ---- layout state: localStorage + URL hash ---- */
  function serialize() {
    return { v: 1, items: items.map(function (it) {
      return { id: it.id, x: +it.x.toFixed(2), z: +it.z.toFixed(2), ry: +(it.ry || 0).toFixed(3), s: it.s || 1 };
    }) };
  }
  function encodeHash(layout) {
    var json = JSON.stringify(layout);
    var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return '#build=' + b64;
  }
  function decodeHash(hash) {
    var m = /[#&]build=([A-Za-z0-9_-]+)/.exec(hash || '');
    if (!m) return null;
    try {
      var b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch (e) { return null; }
  }
  function save() {
    var layout = serialize();
    try { localStorage.setItem(LS_KEY, JSON.stringify(layout)); } catch (e) {}
    try { history.replaceState(null, '', location.pathname + location.search + encodeHash(layout)); } catch (e) {}
  }
  function loadLayout(layout) {
    clearAll(false);
    if (!layout || !layout.items) return;
    layout.items.forEach(function (raw) {
      if (!byId[raw.id]) return;
      var item = { uid: uidSeq++, id: raw.id, x: +raw.x || 0, z: +raw.z || 0, ry: +raw.ry || 0, s: +raw.s || 1, obj: null };
      items.push(item); spawnObject(item);
    });
    selected = null; markSelected();
  }
  function clearAll(persist) {
    var g = ensureGroup();
    items.forEach(function (it) { if (it.obj && g) g.remove(it.obj); });
    items = []; selected = null; placing = null;
    if (persist !== false) save();
    renderActions();
  }

  function nextGridSlot() {
    // Ring-side grid: walk the apron perimeter, first free cell wins.
    var ring = RING_HALF + 1.2;
    for (var r = 0; r < 6; r++) {
      var d = ring + r * 1.6;
      for (var a = 0; a < 24; a++) {
        var ang = (a / 24) * Math.PI * 2;
        var x = Math.round(Math.cos(ang) * d / GRID) * GRID;
        var z = Math.round(Math.sin(ang) * d / GRID) * GRID;
        var taken = items.some(function (it) { return Math.abs(it.x - x) < 0.6 && Math.abs(it.z - z) < 0.6; });
        if (!taken) return { x: x, z: z };
      }
    }
    return { x: ring, z: 0 };
  }

  function place(cat, x, z) {
    var slot = (x === undefined) ? nextGridSlot() : { x: Math.round(x / GRID) * GRID, z: Math.round(z / GRID) * GRID };
    var item = { uid: uidSeq++, id: cat.id, x: slot.x, z: slot.z, ry: Math.atan2(-slot.x, -slot.z), s: 1, obj: null };
    items.push(item); spawnObject(item);
    selected = item; placing = null;
    save(); markSelected(); toast(cat.label + ' placed — drag to move, X turns, B deletes');
    return item;
  }
  function removeSelected() {
    if (!selected) return;
    var g = ensureGroup();
    if (selected.obj && g) g.remove(selected.obj);
    items = items.filter(function (it) { return it !== selected; });
    selected = null; save(); markSelected(); toast('Removed');
  }
  function rotateSelected(step) {
    if (!selected) return;
    selected.ry = (selected.ry || 0) + (step || Math.PI / 8);
    if (selected.obj) selected.obj.rotation.y = selected.ry;
    save();
  }
  function duplicateSelected() {
    if (!selected) return;
    var cat = byId[selected.id];
    place(cat, selected.x + GRID, selected.z);
  }

  function toast(msg) {
    if (typeof window.toast === 'function') { try { window.toast(msg); return; } catch (e) {} }
    var el = document.getElementById('mspawn-toast');
    if (!el) return;
    el.textContent = msg; el.style.opacity = '1';
    clearTimeout(el._t); el._t = setTimeout(function () { el.style.opacity = '0'; }, 2200);
  }

  /* ---- floor picking / dragging on the match canvas ---- */
  function floorPoint(ev) {
    var T = getTHREE(), cam = getCamera(), ren = getRenderer();
    if (!T || !cam) return null;
    var rect = ren && ren.domElement ? ren.domElement.getBoundingClientRect()
                                     : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    var nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    var ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    var ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(nx, ny), cam);
    var plane = new T.Plane(new T.Vector3(0, 1, 0), 0);
    var hit = new T.Vector3();
    return ray.ray.intersectPlane(plane, hit) ? hit : null;
  }
  function pickItem(ev) {
    var T = getTHREE(), cam = getCamera(), g = ensureGroup();
    if (!T || !cam || !g) return null;
    var ren = getRenderer();
    var rect = ren && ren.domElement ? ren.domElement.getBoundingClientRect()
                                     : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    var ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1,
                                     -((ev.clientY - rect.top) / rect.height) * 2 + 1), cam);
    var hits = ray.intersectObjects(g.children, true);
    for (var i = 0; i < hits.length; i++) {
      var o = hits[i].object;
      while (o && o.userData.mspawnUid === undefined) o = o.parent;
      if (o) return items.filter(function (it) { return it.uid === o.userData.mspawnUid; })[0] || null;
    }
    return null;
  }

  var dragging = null;
  function onPointerDown(ev) {
    if (!panelOpen) return;
    if (ev.target.closest && ev.target.closest('#mspawn-ui')) return;
    if (placing) {
      var p = floorPoint(ev);
      if (p) { place(placing, p.x, p.z); ev.preventDefault(); }
      return;
    }
    var hit = pickItem(ev);
    if (hit) { selected = hit; dragging = hit; markSelected(); ev.preventDefault(); }
  }
  function onPointerMove(ev) {
    if (!dragging) return;
    var p = floorPoint(ev); if (!p) return;
    dragging.x = Math.round(p.x / GRID) * GRID;
    dragging.z = Math.round(p.z / GRID) * GRID;
    if (dragging.obj) dragging.obj.position.set(dragging.x, 0, dragging.z);
  }
  function onPointerUp() { if (dragging) { dragging = null; save(); } }

  /* ---- UI: BUILD button + picture-card tray + A/B/X/Y actions ---- */
  var panelOpen = false, ui = null, tray = null, actions = null;
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function buildUI() {
    if (ui) return;
    var css = el('style');
    css.textContent = [
      '#mspawn-ui{position:fixed;inset:auto 0 0 0;z-index:99990;font-family:system-ui,sans-serif;pointer-events:none}',
      '#mspawn-build{position:fixed;right:14px;bottom:118px;z-index:99991;pointer-events:auto;background:linear-gradient(180deg,#7b2ff7,#4a148c);color:#fff;border:2px solid #d1a6ff;border-radius:16px;padding:14px 18px;font-weight:900;font-size:17px;letter-spacing:1px;box-shadow:0 6px 24px rgba(0,0,0,.55)}',
      '#mspawn-panel{display:none;pointer-events:auto;background:rgba(10,6,20,.92);border-top:3px solid #7b2ff7;padding:10px 8px calc(10px + env(safe-area-inset-bottom))}',
      '#mspawn-panel.open{display:block}',
      '#mspawn-tray{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;-webkit-overflow-scrolling:touch}',
      '.mspawn-card{flex:0 0 86px;height:104px;border-radius:14px;border:2px solid rgba(255,255,255,.25);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:800;font-size:11px;letter-spacing:.5px;cursor:pointer}',
      '.mspawn-card.armed{border-color:#ffd54f;box-shadow:0 0 0 3px rgba(255,213,79,.5)}',
      '.mspawn-card .glyph{font-size:38px;line-height:1;text-shadow:0 3px 8px rgba(0,0,0,.6)}',
      '.mspawn-card img{width:58px;height:58px;object-fit:cover;border-radius:10px}',
      '#mspawn-actions{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}',
      '.mspawn-abxy{width:58px;height:58px;border-radius:50%;border:3px solid rgba(255,255,255,.5);color:#fff;font-weight:900;font-size:19px;cursor:pointer}',
      '.mspawn-abxy small{display:block;font-size:8px;font-weight:700;letter-spacing:.5px}',
      '#mspawn-share{background:#ffd54f;color:#231200;border:none;border-radius:14px;padding:14px 18px;font-weight:900;font-size:14px;cursor:pointer}',
      '#mspawn-clear{background:transparent;color:#ff8a80;border:2px solid #ff8a80;border-radius:14px;padding:12px 14px;font-weight:800;cursor:pointer}',
      '#mspawn-toast{position:fixed;left:50%;bottom:210px;transform:translateX(-50%);z-index:99992;background:rgba(0,0,0,.85);color:#fff;padding:10px 16px;border-radius:999px;font:700 14px system-ui;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}'
    ].join('\n');
    document.head.appendChild(css);

    ui = el('div'); ui.id = 'mspawn-ui';
    var btn = el('button', null, 'BUILD'); btn.id = 'mspawn-build';
    btn.addEventListener('click', function () { togglePanel(); });
    document.body.appendChild(btn);
    var toastEl = el('div'); toastEl.id = 'mspawn-toast'; document.body.appendChild(toastEl);

    var panel = el('div'); panel.id = 'mspawn-panel';
    tray = el('div'); tray.id = 'mspawn-tray';
    CATALOG.forEach(function (cat) {
      var card = el('button', 'mspawn-card');
      card.dataset.id = cat.id;
      card.style.background = cat.img
        ? 'linear-gradient(180deg,#2a1450,#120826)'
        : 'linear-gradient(160deg,hsl(' + (cat.hue || 260) + ',75%,42%),hsl(' + ((cat.hue || 260) + 40) + ',80%,20%))';
      card.innerHTML = cat.img
        ? '<img alt="" src="' + ASSET_BASE + cat.img + '"><span>' + cat.label + '</span>'
        : '<span class="glyph">' + (cat.glyph || '◆') + '</span><span>' + cat.label + '</span>';
      card.addEventListener('click', function () {
        placing = cat;
        tray.querySelectorAll('.mspawn-card').forEach(function (c) { c.classList.toggle('armed', c.dataset.id === cat.id); });
        if (!getScene()) { place(cat); return; }  // layout-only degrade: grid slot
        toast('Tap the floor to drop ' + cat.label + ' — or press A for ring-side');
      });
      tray.appendChild(card);
    });
    panel.appendChild(tray);

    actions = el('div'); actions.id = 'mspawn-actions';
    panel.appendChild(actions);
    ui.appendChild(panel);
    document.body.appendChild(ui);
    renderActions();
  }
  function abxy(letter, sub, color, fn) {
    var b = el('button', 'mspawn-abxy', letter + '<small>' + sub + '</small>');
    b.style.background = color;
    b.addEventListener('click', fn);
    return b;
  }
  function renderActions() {
    if (!actions) return;
    actions.innerHTML = '';
    actions.appendChild(abxy('A', 'PLACE', '#2e7d32', function () {
      if (placing) place(placing);
      else if (selected) toast('Drag it, or X turns, Y copies, B deletes');
      else toast('Pick a card first');
    }));
    actions.appendChild(abxy('B', 'DELETE', '#c62828', function () {
      if (placing) { placing = null; tray.querySelectorAll('.armed').forEach(function (c) { c.classList.remove('armed'); }); }
      else removeSelected();
    }));
    actions.appendChild(abxy('X', 'TURN', '#1565c0', function () { rotateSelected(); }));
    actions.appendChild(abxy('Y', 'COPY', '#f9a825', function () { duplicateSelected(); }));
    var share = el('button', null, 'SHARE LINK'); share.id = 'mspawn-share';
    share.addEventListener('click', function () {
      save();
      var url = location.href;
      if (navigator.share) navigator.share({ title: 'Bannon arena', url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Link copied — your arena rides in it'); });
      else toast(url);
    });
    actions.appendChild(share);
    var clear = el('button', null, 'CLEAR'); clear.id = 'mspawn-clear';
    clear.addEventListener('click', function () { clearAll(true); toast('Arena cleared'); });
    actions.appendChild(clear);
  }
  function togglePanel(force) {
    buildUI();
    panelOpen = (force !== undefined) ? force : !panelOpen;
    document.getElementById('mspawn-panel').classList.toggle('open', panelOpen);
    if (panelOpen) ensureGroup();
  }

  function boot() {
    buildUI();
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointermove', onPointerMove, true);
    document.addEventListener('pointerup', onPointerUp, true);
    document.addEventListener('keydown', function (ev) {
      if (!panelOpen) return;
      var k = ev.key.toLowerCase();
      if (k === 'a' && placing) place(placing);
      else if (k === 'b') removeSelected();
      else if (k === 'x') rotateSelected();
      else if (k === 'y') duplicateSelected();
    });
    // Share state in the link wins; saved layout is the fallback.
    var fromHash = decodeHash(location.hash);
    if (fromHash) { loadLayout(fromHash); save(); }
    else {
      try {
        var saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
        if (saved) loadLayout(saved);
      } catch (e) {}
    }
    // Scene may not exist until a match starts: keep retrying attach.
    setInterval(function () {
      if (items.length && getScene()) {
        ensureGroup();
        items.forEach(function (it) { if (!it.obj) spawnObject(it); });
      }
    }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MSPAWN = {
    version: 'slice1',
    catalog: CATALOG,
    place: function (id, x, z) { return byId[id] ? place(byId[id], x, z) : null; },
    removeSelected: removeSelected,
    rotateSelected: rotateSelected,
    clear: function () { clearAll(true); },
    layout: serialize,
    load: loadLayout,
    shareHash: function () { return encodeHash(serialize()); },
    toggle: togglePanel,
    items: function () { return items.slice(); }
  };
})();
