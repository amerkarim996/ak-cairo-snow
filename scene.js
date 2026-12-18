(function () {
  var P = [], W = 0, H = 0, SP = null, B = [], win = [];
  function skyline() {
    B = []; win = [];
    var x = -40, groundY = H * .78;
    while (x < W + 40) {
      var w = 34 + Math.random() * 70, h = 40 + Math.random() * Math.min(H * .3, 220);
      var kind = Math.random();
      B.push({ x: x, w: w, h: h, kind: kind });
      var rows = Math.floor(h / 22), cols = Math.max(1, Math.floor(w / 18));
      for (var r = 0; r < rows; r++) for (var cc = 0; cc < cols; cc++) {
        if (Math.random() < .45) win.push({ x: x + 6 + cc * (w - 10) / cols, y: groundY - h + 8 + r * 20, w: 3.2, h: 4.6, a: .25 + Math.random() * .55 });
      }
      x += w + 6 + Math.random() * 14;
    }
  }
  function mk(n) { P = []; for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H * .8, z: .2 + Math.random() * .8, ph: Math.random() * 6.3, melt: 0 }); }
  function init(S) { W = S.W; H = S.H; SP = AK.glow('rgba(214,232,255,1)', 30); skyline(); mk(Math.round(340 * Math.min(1.5, (W * H) / 850000))); }
  function resize(w, h) { W = w; H = h; skyline(); mk(P.length || 280); }
  function frame(c, S) {
    var t = S.t, p = S.p, dt = S.dt / 1000, groundY = H * .78;
    c.globalCompositeOperation = 'source-over';
    for (var i = 0; i < B.length; i++) {
      var b = B[i];
      c.fillStyle = 'rgba(9,14,24,.92)';
      c.fillRect(b.x, groundY - b.h, b.w, b.h + H);
      if (b.kind > .72) { c.beginPath(); c.arc(b.x + b.w / 2, groundY - b.h, b.w * .32, Math.PI, 0); c.fill(); }
      else if (b.kind > .5) {
        c.fillRect(b.x + b.w * .4, groundY - b.h - 34, 4, 34);
        c.beginPath(); c.arc(b.x + b.w * .4 + 2, groundY - b.h - 34, 3.4, 0, 6.2832); c.fill();
      }
    }
    for (var w = 0; w < win.length; w++) {
      var q = win[w];
      c.globalAlpha = q.a * (.6 + .4 * Math.sin(t * .8 + w));
      c.fillStyle = 'rgba(255,206,140,1)'; c.fillRect(q.x, q.y, q.w, q.h);
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'lighter';
    for (var j = 0; j < P.length; j++) {
      var f = P[j], z = f.z;
      var vy = (26 + z * 90) * (1 + p * .5);
      f.y += vy * dt; f.x += (Math.sin(t * .5 + f.ph) * 24 + Math.sin(t * .13) * 16) * z * dt;
      var meltY = groundY - 10 - z * 40;
      if (f.y > meltY) f.melt = Math.min(1, f.melt + dt * 2.4);
      if (f.y > meltY + 40 || f.x < -20 || f.x > W + 20) { f.y = -20; f.x = Math.random() * W; f.melt = 0; }
      var r = (.7 + z * 2.2) * (1 - f.melt * .7);
      c.globalAlpha = (.06 + z * .34) * (1 - f.melt);
      c.drawImage(SP, f.x - r * 2.6, f.y - r * 2.6, r * 5.2, r * 5.2);
      c.globalAlpha = (.45 + z * .45) * (1 - f.melt); c.fillStyle = '#f0f6ff';
      c.beginPath(); c.arc(f.x, f.y, r * .38, 0, 6.2832); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
