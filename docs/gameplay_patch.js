/* ============================================================================
 * BANNON GAMEPLAY PATCH BRICK — P0 fixes 1-4 (GAMEPLAY_AUDIT.md B1/B2/B3/B5)
 * Injected at EOF of a COPY of BANNON_v150.html (game prefix byte-identical,
 * same method as mspawn). No crowd/table changes. No prefix edits: every fix
 * is a wrap/hook on a verified existing function.
 *
 * Verified hooks (grep in BANNON_v150.html, 2026-12-14):
 *   Fighter.prototype.updateAI   L14653 (+ wraps L39978/42589/44129/44145/142016)
 *   window.startPin              L21916 (BANNON_PINS wraps it L88450 + dup L124242)
 *   window._v77StartSubmission   L21777 (wrap L47986)
 *   window.applyDamage           L13633 (many wraps; outermost wins the call)
 *   Fighter.prototype.opponent   L5257 (overhauled L44909/L48151)
 *   Fighter.prototype.isDown     L11350   Fighter.prototype.startGrab L11382
 *   Fighter.prototype.startAttack L6715   Fighter.prototype.move2D (after L14653)
 *   window.execGrappleMove       L10487   pickEquipped L16142  getMoves L4012
 *   declareWinner                L17943   announce L17824     fname L5261
 *   fighters / gameState / rand / ARENA_HALF: top-level let/const (L3875/3874/
 *   L4075/L3812) — readable bare from a later classic script, NOT on window.
 *   playerAttack L16226 hardcodes fighters[0], so the AI finisher below
 *   re-runs its finisher branch (L16564-16592) on the AI fighter using the
 *   same primitives (pickEquipped / FINISHER_MOVES / execGrappleMove /
 *   startGrab / startAttack), spending momentum/_finBank the same way.
 * ==========================================================================*/
(function () {
  'use strict';
  if (window.BANNON_GAMEPLAY) return; // double-inject guard

  var CFG = {
    pinHpRatio: 0.45,        // AI covers a downed opponent at/below this HP
    pinSureRatio: 0.25,      // at/below this, always attempt (no roll)
    subHpRatio: 0.55,        // submission attempt ceiling when a limb is worked
    limbWorked: 60,          // parts[] are 0..100 (scale-correct already)
    finisherHpRatio: 0.65,   // AI spends finisher at/below this opponent HP
    injuredRatio: 0.28,      // was: f.hp < 28  on a ~10,000 pool (L14396)
    breatherRatio: 0.22,     // was: f.hp < 22  (L14420)
    recoveredRatio: 0.30,    // was: this.hp > 30 (L14675, always true)
    subDamageRatio: 0.12,    // was: hp - 120 flat (L21882) where no finish
    finishCooldown: 7,       // s between AI pin/sub attempts
    finisherCooldown: 8
  };
  var ST = { pinAttempts: 0, subAttempts: 0, finishers: 0, signatures: 0,
             approaches: 0, retreats: 0, breathers: 0, tapouts: 0,
             pinReroutes: 0, nullAttackerGuards: 0, lastAction: null };

  function g(name) { try { return eval(name); } catch (e) { return undefined; } }
  function hpRatio(f) { return (f && f.maxHp) ? Math.max(0, Math.min(1, f.hp / f.maxHp)) : 1; }
  function dist(a, b) { return Math.hypot((b.x || 0) - (a.x || 0), (b.z || 0) - (a.z || 0)); }
  function meterBusy() {
    var m = document.getElementById('subMeter');
    return !!(m && m._subActive);
  }
  function matchLive() {
    var gs = g('gameState');
    return gs === undefined || gs === 'fight';
  }
  function nameOf(f) {
    var fn = g('fname');
    try { return fn ? fn(f) : ((f.opts && f.opts.name) || 'FIGHTER'); } catch (e) { return 'FIGHTER'; }
  }
  function say(a, b, opts) {
    var an = g('announce');
    if (typeof an === 'function') { try { an(a, b, opts); } catch (e) {} }
  }

  /* ------------------------------------------------------------------ *
   * FIX 4 (B5): applyDamage null-attacker guard.
   * Core applyDamage (L13633) guards attacker at L13642 then dereferences
   * attacker.squash (L13667), attacker.x (L13679), attacker.running /
   * walkMag / momentum / dir unguarded — while callers pass null
   * (thumbtacks L53365, vehicle L81158, slip L81169 + duplicates).
   * Outermost wrap: substitute a read-only stub carrying exactly the
   * fields the core reads, so damage + KO/feedback after the old throw
   * point now run. Stub (not the opponent) = no free momentum/combo credit.
   * Also defaults a missing move (core reads move.power/height/traj/limb).
   * Bare applyDamage() calls resolve through the global binding, which
   * window.applyDamage assignment updates — existing bricks rely on this.
   * ------------------------------------------------------------------ */
  (function wrapApplyDamage() {
    var orig = window.applyDamage;
    if (typeof orig !== 'function' || orig.__gpGuard) return;
    var wrapped = function (opp, dmg, attacker, move, forceDown) {
      if (!opp) return;
      if (!move || typeof move !== 'object') {
        move = { power: 30, height: 'MID', traj: 'STRAIGHT', limb: '', name: 'IMPACT' };
      }
      if (!attacker) {
        ST.nullAttackerGuards++;
        attacker = { x: opp.x || 0, z: opp.z || 0, dir: opp.dir || 1,
                     running: false, walkMag: 0, momentum: 0, isPlayer: false,
                     opts: { name: '' } };
      }
      return orig.call(this, opp, dmg, attacker, move, forceDown);
    };
    wrapped.__gpGuard = true;
    window.applyDamage = wrapped;
  })();

  /* ------------------------------------------------------------------ *
   * FIX 2+3 (B2/B3): submission scale + submission finish in any match.
   * Original _v77StartSubmission (L21777): landed hold = hp-120 flat,
   * finish only when MATCH_SETUP.matchType==='SUBMISSION' (L21875-21882);
   * legacy 'PIN' type = hp-180, no declare (L21871).
   * Wrap: 'PIN' reroutes to the real window.startPin. 'SUBMISSION' runs
   * the original torque meter untouched; landed-ness is read back from
   * the outside (meter close + hp actually dropped + strain), because
   * escape / powered-out / rope-break all close the meter with hp intact.
   * Landed in a normal match = TAP OUT finish, mirroring the SUBMISSION-
   * type branch (hp=0, _koTriggered guard, declareWinner after 1600ms).
   * Where falls don't count (BANNON_PINS.rules().pinfall===false, e.g.
   * ladder-type rules) there is no tapout; instead the flat -120 is
   * topped up to CFG.subDamageRatio of maxHp (~1,200 on a 10k pool).
   * ------------------------------------------------------------------ */
  (function wrapSubmission() {
    var orig = window._v77StartSubmission;
    if (typeof orig !== 'function' || orig.__gpSub) return;
    var wrapped = function (attacker, victim, type) {
      if (type === 'PIN' && typeof window.startPin === 'function' && attacker && victim) {
        ST.pinReroutes++; ST.lastAction = 'legacy PIN -> startPin';
        return window.startPin(attacker, victim);
      }
      var hpBefore = (victim && victim.hp != null) ? victim.hp : null;
      var r = orig.apply(this, arguments);
      if (type !== 'PIN' && attacker && victim && hpBefore != null) {
        var meter = document.getElementById('subMeter');
        if (meter && meter._subActive) {
          var minHp = hpBefore, polls = 0;
          var iv = setInterval(function () {
            polls++;
            if (victim.hp != null && victim.hp < minHp) minHp = victim.hp;
            if (meter._subActive && polls < 90) return; // hold still running (<=9s)
            clearInterval(iv);
            var dropped = hpBefore - minHp;
            var strain = meter._subStrain || 0;
            var landed = dropped >= 40 || (dropped > 0 && strain >= 0.5);
            if (!landed) return; // escaped / powered out / rope break
            var mt = (window.MATCH_SETUP && window.MATCH_SETUP.matchType) || 'ONE_ON_ONE';
            if (mt === 'SUBMISSION') return; // original already finished it
            var rules = null;
            try { rules = window.BANNON_PINS && window.BANNON_PINS.rules(); } catch (e) {}
            if (rules && rules.pinfall === false) {
              var want = Math.round((victim.maxHp || 10000) * CFG.subDamageRatio);
              if (dropped < want) victim.hp = Math.max(0, victim.hp - (want - dropped));
              ST.lastAction = 'submission damage rescaled to ' + want;
              return;
            }
            // TAP OUT — a landed submission finishes a normal match (2K rule)
            victim.hp = 0;
            ST.tapouts++; ST.lastAction = 'tapout finish: ' + nameOf(attacker);
            say('TAP OUT', nameOf(attacker));
            if (!victim._koTriggered) {
              victim._koTriggered = true;
              setTimeout(function () {
                var dw = g('declareWinner');
                if (typeof dw === 'function') { try { dw(attacker); } catch (e) {} }
              }, 1600);
            }
          }, 100);
        }
      }
      return r;
    };
    wrapped.__gpSub = true;
    window._v77StartSubmission = wrapped;
  })();

  /* ------------------------------------------------------------------ *
   * FIX 1 (B1) + FIX 2 thresholds: AI tries to win.
   * Wrap Fighter.prototype.updateAI (outermost; original BT still runs
   * whenever we don't pre-empt). Decision order per AI fighter:
   *   pin / submission on a downed opponent -> walk to the cover ->
   *   finisher (standing, meter ready) -> signature (bank a finisher) ->
   *   rescaled self-preservation (injured/breather/return) -> original BT.
   * Pin/sub ranges mirror the player's ZONE rules (opp down, dist<1.1,
   * L21574; grapple-ground submission L21590).
   * ------------------------------------------------------------------ */
  function limbWorked(opp) {
    if (!opp.parts) return false;
    var ks = ['head', 'ribL', 'ribR', 'armL', 'armR', 'legL', 'legR', 'spine'];
    for (var i = 0; i < ks.length; i++) if ((opp.parts[ks[i]] || 0) >= CFG.limbWorked) return true;
    return false;
  }

  function aiFinisher(f, opp, isSignature) {
    // Re-runs playerAttack's signature/finisher branch (L16538-16592) for f.
    var pickEquipped = g('pickEquipped'), getMoves = g('getMoves');
    var slot = isSignature ? 'SIGNATURE' : 'FINISHER';
    var eq = null;
    try { eq = pickEquipped ? pickEquipped(f, slot, !opp.isDown()) : null; } catch (e) {}
    var key = String(f.specName || (f.opts && f.opts.name) || 'BANNON')
      .toUpperCase().replace(/[^A-Z0-9]+/g, '_');
    var table = isSignature ? window.CHAR_FINISHERS : window.FINISHER_MOVES;
    var entry = table && table[key];
    var named = isSignature
      ? (eq ? eq.name : (entry && entry.sig ? String(entry.sig).split('—')[0].trim() : 'SIGNATURE'))
      : (eq ? eq.name : (entry ? entry.name : 'FINISHER'));
    var useGrapple = (eq && (eq.cat === 'GRAPPLE' || eq.cat === 'THROW')) ||
                     (!eq && entry && entry.kind === 'grapple');
    if (useGrapple && !opp.isDown() && typeof window.execGrappleMove === 'function') {
      if (f.grappling || (typeof f.startGrab === 'function' && f.startGrab())) {
        say(named, nameOf(f), { kind: isSignature ? 'signature' : 'finisher' });
        var mv = eq || { name: named, pos: entry && entry.pos,
                         deliver: entry && entry.deliver, carry: entry && entry.carry };
        window.execGrappleMove(f, mv, (entry && entry.deliver) || 'signature');
        return true;
      }
      return false; // grab whiffed — keep the meter, try again later
    }
    // Strike version: clone the fighter's own hardest real move (getMoves),
    // loaded to finisher power exactly like L16589-16591. No invented fields.
    var base = eq;
    if (!base && getMoves && f.opts && f.opts.name) {
      try {
        var pool = getMoves(f.opts.name).filter(function (m) {
          return m.cat !== 'GRAPPLE' && m.cat !== 'THROW' && m.height !== 'GROUND';
        });
        pool.sort(function (a, b) { return (b.power || 0) - (a.power || 0); });
        base = pool[0] || null;
      } catch (e) {}
    }
    if (!base || typeof f.startAttack !== 'function') return false;
    var sm = Object.assign({}, base, {
      name: named, power: isSignature ? Math.max(85, base.power || 85) : 100,
      follow: 'KNOCKDOWN', _loaded: true
    });
    if (isSignature) sm._signature = true; else sm._finisher = true;
    say(named, nameOf(f), { kind: isSignature ? 'signature' : 'finisher' });
    f.startAttack(sm);
    return true;
  }

  function aiDecide(f, dt) {
    // Returns true when the patch handled this tick (skip original BT).
    if (!f || f.isPlayer || !matchLive() || meterBusy()) return false;
    if (f.ragdoll || f.state === 'down' || f.state === 'pinnedDown' ||
        f.state === 'pinCover' || f.state === 'grabbed' || f.state === 'getup' ||
        f.state === 'climb' || f.state === 'dive' || f.state === 'perch' ||
        f.state === 'midrope') return false;
    var opp = (typeof f.opponent === 'function') ? f.opponent() : null;
    if (!opp || opp.hp <= 0 || f.hp <= 0) return false;
    f._gpCD = Math.max(0, (f._gpCD || 0) - dt);
    var d = dist(f, opp), oRatio = hpRatio(opp), fRatio = hpRatio(f);
    var free = (f.state === 'idle' || f.state === 'walk' || !f.state);

    // --- submission from a ground grapple (player parity, L21590) ---
    if (f.grappling && f.grabTarget && f.grabTarget.state === 'down' && f._gpCD <= 0 &&
        typeof window._v77StartSubmission === 'function') {
      f._gpCD = CFG.finishCooldown; ST.subAttempts++;
      ST.lastAction = 'AI submission (ground grapple): ' + nameOf(f);
      window._v77StartSubmission(f, f.grabTarget, 'SUBMISSION');
      return true;
    }

    // --- pin / submission on a downed opponent ---
    if (opp.state === 'down' && !f.grappling && free) {
      var wantSub = limbWorked(opp) && oRatio <= CFG.subHpRatio;
      var wantPin = oRatio <= CFG.pinHpRatio;
      if ((wantPin || wantSub) && d < 1.1 && f._gpCD <= 0) {
        var sure = oRatio <= CFG.pinSureRatio;
        if (!sure && Math.random() > 0.75) { f._gpCD = 2; return false; }
        var goSub = wantSub && (oRatio > CFG.pinSureRatio || Math.random() < 0.35);
        f._gpCD = CFG.finishCooldown;
        if (goSub && typeof window._v77StartSubmission === 'function') {
          ST.subAttempts++; ST.lastAction = 'AI submission: ' + nameOf(f);
          window._v77StartSubmission(f, opp, 'SUBMISSION');
        } else if (typeof window.startPin === 'function') {
          ST.pinAttempts++; ST.lastAction = 'AI pin attempt: ' + nameOf(f);
          window.startPin(f, opp); // BANNON_PINS legal() gate still applies
        } else return false;
        return true;
      }
      // walk to the cover instead of stomping a finishable opponent
      if ((wantPin || wantSub) && d >= 1.1 && d < 3.2 && typeof f.move2D === 'function') {
        ST.approaches++;
        f.state = 'walk';
        f.move2D((opp.x - f.x) / (d || 1), ((opp.z || 0) - (f.z || 0)) / (d || 1), dt);
        return true;
      }
    }

    // --- finisher / signature on a standing opponent ---
    if (!opp.isDown() && d <= 1.7 && (free || f.grappling) && f._gpCD <= 0) {
      var banked = (f._finBank || 0) > 0, full = (f.momentum || 0) >= 100;
      if ((full || banked) && oRatio <= CFG.finisherHpRatio) {
        if (Math.random() > 0.85) { f._gpCD = 2.5; return false; }
        // spend exactly like playerAttack L16564-16566 (bank -> full -> 0)
        var spentBank = false;
        if (!full && banked) { f._finBank--; f.momentum = 100; spentBank = true; }
        if (aiFinisher(f, opp, false)) {
          f.momentum = 0; f._gpCD = CFG.finisherCooldown;
          ST.finishers++; ST.lastAction = 'AI finisher: ' + nameOf(f);
          return true;
        }
        if (spentBank) { f._finBank++; f.momentum = Math.min(99, f.momentum); } // refund whiff
        f._gpCD = 2.5; return false;
      }
      if ((f.momentum || 0) >= 50 && oRatio > CFG.finisherHpRatio &&
          (f._finBank || 0) < 3 && Math.random() < 0.5) {
        if (aiFinisher(f, opp, true)) {
          f.momentum -= 50;
          f._finBank = Math.min(3, (f._finBank || 0) + 1);
          f._gpCD = CFG.finisherCooldown;
          ST.signatures++; ST.lastAction = 'AI signature (banks finisher): ' + nameOf(f);
          return true;
        }
        f._gpCD = 2.5; return false;
      }
    }

    // --- rescaled self-preservation (mirrors BT node L14391-14455) ---
    // Only the broken absolute-hp part is mirrored; head-parts>68 already
    // works in the original node and is left to it.
    if (fRatio < CFG.injuredRatio && free && !f.grappling && opp.state !== 'down') {
      f._gpSelfPresCD = (f._gpSelfPresCD || 0) - dt;
      var fightThrough = f._gpSelfPresCD <= 0 && Math.random() < 0.55;
      if (!fightThrough) {
        var rand = g('rand') || function (a, b) { return a + Math.random() * (b - a); };
        if (f._gpSelfPresCD <= 0) f._gpSelfPresCD = rand(0.5, 1.1);
        if (f.style !== 'PHILLY_SHELL') f.style = 'PHILLY_SHELL';
        f._gpBreatherCD = (f._gpBreatherCD || 0) - dt;
        if (fRatio < CFG.breatherRatio && d > 2.2 && f.zone === 'RING' &&
            f._gpBreatherCD <= 0 && Math.random() < 0.012 &&
            typeof f.zoneAction === 'function' && f.zoneAction()) {
          f._gpBreatherCD = rand(6, 11); ST.breathers++;
          ST.lastAction = 'AI breather (rescaled): ' + nameOf(f);
          say('STALLING OUTSIDE', nameOf(f) + ' buys time to recover');
          return true;
        }
        if (typeof f.move2D === 'function') {
          var ux = (opp.x - f.x) / (d || 1), uz = ((opp.z || 0) - (f.z || 0)) / (d || 1);
          var mx = -ux + (Math.random() - 0.5) * 0.4;
          var mz = -uz + (Math.random() - 0.5) * 0.4;
          if (f.zone === 'RING') {
            var AH = g('ARENA_HALF') || 2.98, AHZ = g('ARENA_HALF_Z') || 2.98, margin = 0.85;
            if (Math.abs(f.x) > AH - margin && Math.sign(mx) === Math.sign(f.x)) mx = 0;
            if (Math.abs(f.z || 0) > AHZ - margin && Math.sign(mz) === Math.sign(f.z || 0)) mz = 0;
          }
          f.state = 'walk'; f.move2D(mx, mz, dt); ST.retreats++;
        }
        if (d < 1.4 && Math.random() < 0.55) {
          f.state = 'block'; f.blockHold = true; f.wantMove = 0;
          setTimeout(function () {
            if (f.state === 'block') { f.state = 'idle'; f.blockHold = false; }
          }, 400);
        }
        return true;
      }
    }

    // --- rescaled return-from-breather (mirrors L14670-14688) ---
    // Original: recovered = hp > 30 (always true on a 10k pool) so a hurt AI
    // outside walked straight back in. Now it stays out until hpRatio and
    // stamina actually recover, unless the opponent closes in.
    if (f.zone && f.zone !== 'RING' && free &&
        fRatio <= CFG.recoveredRatio && (f.stamina || 0) <= 35 &&
        !(opp.zone === f.zone && d < 2.5)) {
      f.state = (f.state === 'walk') ? 'idle' : f.state;
      f.wantMove = 0; f.walkMag = 0;
      return true;
    }
    return false;
  }

  (function wrapUpdateAI() {
    var Fighter = g('Fighter');
    if (!Fighter || !Fighter.prototype || typeof Fighter.prototype.updateAI !== 'function') return;
    if (Fighter.prototype.updateAI.__gpAI) return;
    var orig = Fighter.prototype.updateAI;
    var wrapped = function (dt) {
      try { if (aiDecide(this, dt || 0)) return; } catch (e) {}
      return orig.apply(this, arguments);
    };
    wrapped.__gpAI = true;
    Fighter.prototype.updateAI = wrapped;
  })();

  window.BANNON_GAMEPLAY = {
    version: 'p0-1', config: CFG,
    stats: function () { return Object.assign({}, ST); },
    // console proof helpers (browser): force the decision for one fighter
    decide: function (f) { return aiDecide(f, 0.016); }
  };
  try {
    console.log('%c[BANNON_GAMEPLAY] p0-1 live — AI pins/submits/finishes, ' +
      'submission tapout finishes, HP thresholds rescaled, null-attacker guard',
      'color:#7CFC00');
  } catch (e) {}
})();
