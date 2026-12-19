// This device's camera, a thing of its own that is never sent: first person. follow.js places it each frame, and only its `look` turns it: an aim (the mouse, a pad's right stick, a finger's drag). `own` is the thing it looks out of. Of their own body their view has what a hand of theirs holds and the arm that holds it (a thing worn on a hand, by lib/hands' `hand`), and nothing else while it stands in it (lib/motion says `camera/inside`); their shadow, a mirror and other players have it whole.
export const schema = { look: "aim", own: "thing" };
export const local = true;
const STEEP = 1.45; // radians it looks up and down at the most, short of straight
// radians it sees up and down, unless its player set their own: a desk, a phone upright, whose picture is narrow, and one sideways
const wide = () => me?.fov || (canvas.width < canvas.height ? 1.3 : canvas.height < 480 ? .95 : 1.1);
// there from the first picture, at eye height where the world begins, before its player's own thing has come
spawn({ eye: {}, camera: wide(), at: [1, 0, 1.62, 0], rotation: [0, 0, 0] });
export function step(eye) {
  if (!me) return;
  const e = eye.eye, look = e.look;
  if (e.own === null || e.own.player !== me) { let own = null; for (const t of having("walk", "player")) if (t.player === me) { own = t; break; } if (own === null) return; e.own = own; }
  if (look.tilt > STEEP) look.tilt = STEEP; else if (look.tilt < -STEEP) look.tilt = -STEEP;
  // on their own feet they face the way it looks; what carries them turns them
  const own = e.own, turn = Math.fround(look.turn);
  if (own.rotation !== undefined && own.at?.parent === null && own.rotation.y !== turn) own.rotation.y = turn;
  eye.camera = wide();
}
