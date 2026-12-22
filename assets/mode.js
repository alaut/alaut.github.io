// rotating TE_{22,6} cavity mode, B_z ~ J_m(chi' r/a) cos(m phi - w t)
// https://en.wikipedia.org/wiki/Waveguide_(radio_frequency)
{
  const m = 22, chi = 45.6243, N = 440, cv = document.getElementById("mode"), ctx = cv.getContext("2d");
  const J = x => { let s = 0; for (let k = 0; k < 200; k++) { const t = Math.PI * (k + .5) / 200; s += Math.cos(m * t - x * Math.sin(t)); } return s / 200; };
  const tab = Float32Array.from({ length: 1001 }, (_, i) => J(chi * i / 1000)), pk = Math.max(...tab.map(Math.abs));
  cv.width = cv.height = N;
  const A = new Float32Array(N * N), P = new Float32Array(N * N), img = ctx.createImageData(N, N);
  for (let j = 0, i = 0; j < N; j++) for (let k = 0; k < N; k++, i++) {
    const x = 2 * (k + .5) / N - 1, y = 2 * (j + .5) / N - 1, r = Math.hypot(x, y);
    A[i] = r < 1 ? tab[Math.round(1000 * r)] / pk : NaN; P[i] = m * Math.atan2(y, x);
  }
  const draw = w => {
    for (let i = 0; i < A.length; i++) {
      const v = A[i] * Math.cos(P[i] - w), c = v > 0 ? [200, 84, 30] : [29, 101, 160];
      img.data.set([...c, v !== v ? 0 : 255 * Math.min(1, Math.abs(v) * 1.15)], 4 * i);
    }
    ctx.putImageData(img, 0, 0);
  };
  draw(0);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let last = 0;
    const f = t => { if (t - last > 40) { last = t; draw(t / 500); } requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
}
