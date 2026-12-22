// Sections of a trefoil, projected orthographically. A circular cross section
// becomes an ellipse whose minor radius depends on the tangent's depth.
const tau = 2 * Math.PI;
const { sin, cos } = Math;
function sample(t: number) {
  return {
    x: sin(t) + 2 * sin(2 * t),
    y: cos(t) - 2 * cos(2 * t),
    z: -1.15 * sin(3 * t),
    dx: cos(t) + 4 * cos(2 * t),
    dy: -sin(t) + 4 * sin(2 * t),
    dz: -3.45 * cos(3 * t),
  };
}
const curve = Array.from({ length: 246 }, (_, i) => sample((tau * i) / 246));
function paint(
  ctx: CanvasRenderingContext2D,
  size: number,
  angle: number,
  tilt: number,
) {
  const a = angle + 0.32,
    b = 0.33 + tilt + 0.22 * sin(angle * 1.5);
  const c = cos(a),
    s = sin(a),
    u = cos(b),
    v = sin(b);
  const discs = curve
    .map((p) => {
      const h = u * p.y - v * p.z,
        dh = u * p.dy - v * p.dz;
      const dx = c * p.dx - s * dh,
        dy = s * p.dx + c * dh,
        dz = v * p.dy + u * p.dz;
      return {
        x: c * p.x - s * h,
        y: s * p.x + c * h,
        z: v * p.y + u * p.z,
        theta: Math.atan2(dy, dx),
        ratio: Math.abs(dz) / Math.hypot(dx, dy, dz),
      };
    })
    .sort((p, q) => p.z - q.z);
  ctx.resetTransform();
  ctx.clearRect(0, 0, size, size);
  const scale = size / 8.25;
  for (const { x, y, z, theta, ratio } of discs) {
    const ca = cos(theta),
      sa = sin(theta);
    const width = (ratio + 0.024) * scale;
    ctx.setTransform(
      ca * width,
      sa * width,
      -sa * scale,
      ca * scale,
      size / 2 + x * scale,
      size / 2 + y * scale,
    );
    const light = 0.64 + (0.26 * z) / 2 - (0.1 * y) / 3;
    const glint = sin(theta + 0.75);
    const face = ctx.createLinearGradient(0, -0.84, 0, 0.84);
    face.addColorStop(0, '#93dfff');
    face.addColorStop(0.13, '#2274fd');
    face.addColorStop(0.42 + 0.26 * glint, '#061343');
    face.addColorStop(0.78 + 0.14 * glint, '#4286ff');
    face.addColorStop(1, '#021034');
    ctx.beginPath();
    ctx.arc(0, 0, 0.85, 0, tau);
    ctx.fillStyle = face;
    ctx.fill();
    ctx.fillStyle = `rgba(4,12,32,${1 - light})`;
    ctx.fill();
    const rim = ctx.createLinearGradient(0, -0.85, 0, 0.85);
    rim.addColorStop(0, '#3e82ef');
    rim.addColorStop(0.45 + 0.38 * glint, '#deffff');
    rim.addColorStop(0.68 + 0.29 * glint, '#69cfff');
    rim.addColorStop(1, '#2652bf');
    ctx.strokeStyle = rim;
    ctx.lineWidth = 0.021;
    ctx.stroke();
  }
}

export function mount(
  canvas: HTMLCanvasElement,
  rotation: { angle: number; phase: number },
  still: boolean,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let frame = 0,
    visible = true,
    drag: number | null = null;
  function draw() {
    // Measure the unrotated stage so the CSS spin cannot feed back into tilt.
    const bounds = canvas.parentElement!.getBoundingClientRect();
    if (!still)
      rotation.phase =
        (innerHeight / 2 - (bounds.top + bounds.height / 2)) /
        (innerHeight + bounds.height);
    paint(
      ctx!,
      canvas.width,
      rotation.angle + rotation.phase * 1.6,
      rotation.phase * 2.2,
    );
  }
  function schedule() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
  }
  function resize() {
    const size = Math.min(
      1100,
      Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.75)),
    );
    if (size) {
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = canvas.height = size;
      }
      draw();
    }
  }
  // Keep continuous rotation on the compositor. Only redraw geometry
  // when the user moves it or the canvas size changes.
  function sync() {
    canvas.classList.toggle(
      'spinning',
      !still && visible && !document.hidden && drag === null,
    );
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !still) {
      window.addEventListener('scroll', schedule, { passive: true });
      schedule();
    } else {
      window.removeEventListener('scroll', schedule);
    }
    sync();
  });
  const layout = new ResizeObserver(resize);
  // Arrow keys offer the same adjustment as horizontal dragging.
  canvas.onkeydown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    rotation.angle += event.key === 'ArrowRight' ? 0.22 : -0.22;
    draw();
  };
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary) return;
    canvas.setPointerCapture(e.pointerId);
    drag = e.clientX;
    sync();
  };
  canvas.onpointermove = (e) => {
    if (drag === null || !e.isPrimary) return;
    rotation.angle += (e.clientX - drag) * 0.009;
    drag = e.clientX;
    schedule();
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    draw();
    sync();
  };
  layout.observe(canvas);
  observer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  resize();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('scroll', schedule);
    layout.disconnect();
    canvas.onkeydown = null;
    document.removeEventListener('visibilitychange', sync);
    canvas.onpointerdown =
      canvas.onpointermove =
      canvas.onlostpointercapture =
        null;
  };
}
