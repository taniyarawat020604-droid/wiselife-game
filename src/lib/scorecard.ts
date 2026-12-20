import type { GameResult } from "@/types/game";

const W = 1080;
const H = 1350;

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawLeaf(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.7, -size * 0.5, size * 0.7, size * 0.5, 0, size);
  ctx.bezierCurveTo(-size * 0.7, size * 0.5, -size * 0.7, -size * 0.5, 0, -size);
  ctx.fill();
  ctx.restore();
}

export async function generateScorecard(result: GameResult, playerName: string): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#F7F5EE");
  bg.addColorStop(1, "#E9E2D5");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Decorative leaves
  drawLeaf(ctx, 90, 120, 60, -0.4, "rgba(168,185,154,0.5)");
  drawLeaf(ctx, W - 100, 180, 80, 0.6, "rgba(119,134,106,0.35)");
  drawLeaf(ctx, W - 80, H - 150, 70, -0.3, "rgba(168,185,154,0.45)");
  drawLeaf(ctx, 70, H - 220, 50, 0.5, "rgba(41,75,56,0.2)");

  // Card
  roundRect(ctx, 56, 56, W - 112, H - 112, 48);
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(41,75,56,0.15)";
  ctx.stroke();

  // Brand
  ctx.fillStyle = "#294B38";
  ctx.font = "600 34px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("W I S E L I F E", W / 2, 170);

  ctx.font = "italic 600 44px Georgia, serif";
  ctx.fillStyle = "#30352F";
  ctx.fillText("I completed the", W / 2, 250);
  ctx.font = "italic 700 52px Georgia, serif";
  ctx.fillStyle = "#294B38";
  ctx.fillText("60-Second Yoga Challenge", W / 2, 312);

  // Score circle
  const cx = W / 2;
  const cy = 560;
  const r = 170;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 2, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * result.percentScore) / 100);
  ctx.strokeStyle = "#294B38";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(168,185,154,0.35)";
  ctx.lineWidth = 14;
  ctx.globalCompositeOperation = "destination-over";
  ctx.stroke();
  ctx.globalCompositeOperation = "source-over";

  ctx.fillStyle = "#294B38";
  ctx.font = "700 110px Georgia, serif";
  ctx.fillText(`${Math.round(result.percentScore)}`, cx, cy + 36);
  ctx.font = "500 28px Inter, sans-serif";
  ctx.fillStyle = "#77866A";
  ctx.fillText("YOGA SCORE / 100", cx, cy + 80);

  // Category
  ctx.font = "700 42px Inter, sans-serif";
  ctx.fillStyle = "#294B38";
  ctx.fillText(result.category.toUpperCase(), cx, 820);

  // Player + stats
  ctx.font = "500 30px Inter, sans-serif";
  ctx.fillStyle = "#30352F";
  ctx.fillText(playerName || "Anonymous Yogi", cx, 880);

  ctx.font = "400 28px Inter, sans-serif";
  ctx.fillStyle = "#77866A";
  ctx.fillText(`${result.completedCount}/5 poses completed · 5 poses · 60 seconds`, cx, 925);

  // Tagline
  ctx.font = "italic 600 36px Georgia, serif";
  ctx.fillStyle = "#294B38";
  ctx.fillText("Can you beat my score?", cx, 1020);

  ctx.font = "500 24px Inter, sans-serif";
  ctx.fillStyle = "#77866A";
  ctx.fillText("Play at wiselife.in/yoga-challenge", cx, 1130);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to generate scorecard"));
    }, "image/png");
  });
}
