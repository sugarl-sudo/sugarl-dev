export type ShapeId = "name" | "bottle" | "digits" | "equation" | "sheet" | "check";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Ctx = CanvasRenderingContext2D;

const LINE = 96;

export const SHAPE_TEXT = "YUTASATO487×629x²−y²";

function drawText(ctx: Ctx, font: string, lines: string[], box: Box) {
  ctx.font = font;
  const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
  const scale = Math.min(box.w / widest, box.h / (lines.length * LINE));
  ctx.save();
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2);
  ctx.scale(scale, scale);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) =>
    ctx.fillText(line, 0, (i - (lines.length - 1) / 2) * LINE + 4)
  );
  ctx.restore();
}

/** box の中央に、w×h の座標系を用意して描く */
function drawIn(ctx: Ctx, box: Box, w: number, h: number, draw: () => void) {
  const scale = Math.min(box.w / w, box.h / h);
  ctx.save();
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2);
  ctx.scale(scale, scale);
  draw();
  ctx.restore();
}

function drawBottle(ctx: Ctx, box: Box) {
  drawIn(ctx, box, 104, 112, () => {
    ctx.globalAlpha = 0.32;
    ctx.beginPath();
    ctx.arc(0, 4, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.clearRect(-29, -26, 58, 72);
    ctx.clearRect(-12, -52, 24, 27);
    ctx.fillRect(-10, -50, 20, 15);
    ctx.fillRect(-6, -34, 12, 9);
    ctx.lineWidth = 5;
    ctx.strokeRect(-25, -22, 50, 64);
    ctx.globalAlpha = 0.75;
    ctx.fillRect(-19, 4, 38, 32);
  });
}

// 手作業の表。相談ページではこの表がチェックマークに変わる
function drawSheet(ctx: Ctx, box: Box) {
  drawIn(ctx, box, 120, 100, () => {
    ctx.fillRect(-56, -46, 112, 14);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        ctx.globalAlpha = (row + col) % 3 === 0 ? 0.95 : 0.5;
        ctx.fillRect(-56 + col * 38.5, -25 + row * 18.5, 35, 14);
      }
    }
  });
}

function drawCheck(ctx: Ctx, box: Box) {
  drawIn(ctx, box, 120, 100, () => {
    ctx.lineWidth = 19;
    ctx.beginPath();
    ctx.moveTo(-46, 2);
    ctx.lineTo(-14, 33);
    ctx.lineTo(47, -34);
    ctx.stroke();
  });
}

export function drawShape(
  ctx: Ctx,
  shape: ShapeId,
  { font, box, nameBox, wide }: { font: string; box: Box; nameBox: Box; wide: boolean }
) {
  switch (shape) {
    case "name":
      return drawText(ctx, font, wide ? ["YUTA SATO"] : ["YUTA", "SATO"], nameBox);
    case "bottle":
      return drawBottle(ctx, box);
    case "digits":
      return drawText(ctx, font, ["487", "×629"], box);
    case "equation":
      return drawText(ctx, font, ["x²−y²"], box);
    case "sheet":
      return drawSheet(ctx, box);
    case "check":
      return drawCheck(ctx, box);
  }
}
