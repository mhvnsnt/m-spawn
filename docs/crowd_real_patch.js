/* M SPAWN crowd wiring patch v2 (boss law 2026-12-14).
   Proof defect: pale blocky mannequins despite 160 audience GLBs packed
   AND verified 160/160 in Bannon-play (sizes match local).
   ROOT CAUSE (found 2026-12-14): two stale bricks force procedural '2k'
   AFTER the crowd brick defaults to '2k-real':
     (a) duplicate applyArena brick (~4.46M) `var want = crowdMode || '2k'`
         with stale comment "only C_00 child body in hand";
     (b) show-assembly default def (~11.67M) `crowd:{def:'RAW',mode:'2k'}`
         applied via setCrowdMode(def.arena.crowd.mode) at match setup.
   Patch v1 only polled until ready, then stopped — the match-start flip
   to '2k' happened after, restoring procedural mannequins.
   v2: permanently wrap setCrowdMode remapping '2k'->'2k-real', guard
   interval never stops, hide old crowd whenever real is ready, retry on
   error, lift crowd materials (emissiveMap=map) so textured fans read in
   the intentionally dark arena (ambient 0.22), add modest fill lights. */
(function () {
  'use strict';
  try { localStorage.setItem('bannon_crowd_mode', '2k-real'); } catch (e) {}
  try { if (localStorage.getItem('bannon_crowd_2k') === '0') localStorage.removeItem('bannon_crowd_2k'); } catch (e) {}
  window.BANNON_CROWD_MODE = '2k-real';
  window.CROWD_LOD_MAX = 2;

  function wrapSetter(obj) {
    if (!obj || !obj.setCrowdMode || obj.setCrowdMode.__mspawnGuard) return;
    var orig = obj.setCrowdMode;
    var wrapped = function (m) {
      if (m === '2k' || m === 'auto') m = '2k-real'; /* stale bricks forcing procedural */
      return orig.call(obj, m);
    };
    wrapped.__mspawnGuard = true;
    obj.setCrowdMode = wrapped;
  }

  var lightsAdded = false;
  function addFillLights() {
    if (lightsAdded) return;
    try {
      var T = window.THREE;
      var scene = window.scene || (typeof scene !== 'undefined' ? scene : null);
      if (!T || !scene) return;
      var hemi = new T.HemisphereLight(0xbfd4ff, 0x40301c, 0.55);
      hemi.name = 'MSPAWN_FILL_HEMI';
      scene.add(hemi);
      var amb = new T.AmbientLight(0xffffff, 0.28);
      amb.name = 'MSPAWN_FILL_AMB';
      scene.add(amb);
      lightsAdded = true;
    } catch (e) {}
  }

  function liftCrowdMaterials(C) {
    try {
      var g = C._debug && C._debug.getGroup && C._debug.getGroup();
      if (!g) return;
      g.traverse(function (o) {
        if (o.isInstancedMesh && o.material && o.material.map && !o.material.userData.mspawnLift) {
          o.material.emissiveMap = o.material.map;
          if (o.material.emissive) o.material.emissive.setHex(0x5a5a5a);
          o.material.userData.mspawnLift = true;
          o.material.needsUpdate = true;
        }
      });
    } catch (e) {}
  }

  var announced = false;
  setInterval(function () {
    var C = window.BANNON_CROWD_2K;
    wrapSetter(C);
    wrapSetter(window.BANNON_2K_CROWD);
    addFillLights();
    if (!C || !C.status) return;
    var st;
    try { st = C.status(); } catch (e) { return; }
    if (st.crowdMode !== '2k-real') { try { C.setCrowdMode('2k-real'); } catch (e) {} }
    if (st.realAssets === 'ready') {
      try { (window.__crowdIMs || []).forEach(function (im) { im.visible = false; }); } catch (e) {}
      try {
        var K = window.BANNON_KAYKIT;
        if (K && K.members) K.members.forEach(function (m) { if (m.group) m.group.visible = false; });
      } catch (e) {}
      if (!st.fans) { try { C.rebuild(); } catch (e) {} }
      liftCrowdMaterials(C);
      if (!announced && st.fans) {
        announced = true;
        try { console.log('[MSPAWN crowd] real crowd ready, fans=' + st.fans + ' lodMix=' + JSON.stringify(st.lodTierMix)); } catch (e) {}
      }
    } else if (st.realAssets === 'error') {
      announced = false;
      try { console.warn('[MSPAWN crowd] real assets error, retrying:', st.realAssetsError); } catch (e) {}
      try { C.onArenaBuilt(); } catch (e) {}
    }
  }, 1000);
})();
