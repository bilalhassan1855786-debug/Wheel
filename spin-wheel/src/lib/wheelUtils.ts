export const WHEEL_COLORS = [
  "#7c6af7", "#f7706a", "#6af7c8", "#f7c86a",
  "#6aa0f7", "#f76ac8", "#a8f76a", "#f7a06a",
  "#6af0f7", "#c86af7", "#f7f06a", "#6af79a",
];

export function getWheelColors(count: number): string[] {
  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    colors.push(WHEEL_COLORS[i % WHEEL_COLORS.length]);
  }
  return colors;
}

export function drawWheel(
  canvas: HTMLCanvasElement,
  options: { label: string; color: string }[],
  rotation: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx || options.length === 0) return;

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = Math.min(cx, cy) - 10;
  const arc = (2 * Math.PI) / options.length;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  options.forEach((option, i) => {
    const startAngle = rotation + i * arc;
    const endAngle = startAngle + arc;

    // Slice
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = option.color;
    ctx.fill();
    ctx.strokeStyle = "rgba(10,10,15,0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Slice highlight
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fill();

    // Text
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold ${Math.max(10, Math.min(14, 180 / options.length))}px 'Syne', sans-serif`;
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 4;

    const maxLen = 15;
    const label = option.label.length > maxLen
      ? option.label.substring(0, maxLen) + "..."
      : option.label;

    ctx.fillText(label, radius - 16, 5);
    ctx.restore();
  });

  // Center circle
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 28);
  gradient.addColorStop(0, "#2a2a3d");
  gradient.addColorStop(1, "#12121a");

  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, 2 * Math.PI);
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.strokeStyle = "rgba(124,106,247,0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
  ctx.fillStyle = "#7c6af7";
  ctx.fill();
}

export function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}