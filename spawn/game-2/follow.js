// A tool: where this device's camera (eye.js) stands and looks at each frame, behind walk.js, which has moved its player in that frame, so it goes exactly as they go: at their eyes, turned and tilted as their look is, through a jump too. While they ride it comes round to the way what carries them goes, and turns as that turns.
const EYES = .4; // of their height, how far over their middle their eyes are
// what they ride; the way it goes, eased, and the look's turn they got on with; the doorways' turn it has taken
let ride = null, yaw = 0, held = 0, turned = 0;
const W = new Float64Array(7);
on("frame", (now, dt) => {
  for (const eye of having("eye", "at", "rotation")) {
    const e = eye.eye, own = e.own, look = e.look, p = eye.at, r = eye.rotation;
    if (own === null || own.at === undefined || !worldPosition(own, W)) continue;
    // a doorway that turns who goes through it turns the look with them
    const far = own["portal/turned"] ?? 0; if (far !== turned) { look.turn += far - turned; turned = far; }
    if (own.at.parent !== ride) { const is = yaw + look.turn - held; ride = own.at.parent; if (ride === null) { look.turn = is; yaw = held = 0; } else { yaw = is; held = look.turn; } }
    if (ride !== null) { const by = W[4] - own.rotation.y - yaw; yaw += Math.atan2(Math.sin(by), Math.cos(by)) * Math.min(1, 4 * dt); }
    p.space = W[0]; p.x = W[1]; p.y = W[2] + (own.size?.y ?? 0) * EYES; p.z = W[3]; r.x = look.tilt; r.y = yaw + look.turn - held;
  }
  if (ride === null) return "rest"; // until a tick, the hand or a write: whatever moved it, it is laid again
});
