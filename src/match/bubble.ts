// A speech bubble (PLAN D45): smoked glass in a brass frame with a tail to whoever is speaking, drawn with the house
// type. It holds one bark: two short lines at most, and the speaker's name when they speak from the dial.
import { drawText, textWidth, wrapPx } from '../font';
import type { Gfx } from '../gfx';
import { PALETTE, rgba, type Ink } from '../palette';

/** The widest a bubble's text runs before it wraps. */
export const BUBBLE_W = 132;
const PAD_X = 7, PAD_Y = 5, LINE = 10, TAIL = 7, R = 6;

export interface BubbleSpec {
  /** The tip of the tail: a point on the speaker. */
  x: number;
  y: number;
  /** True: the bubble sits above the point (tail down). False: below it (tail up). */
  above: boolean;
  text: string;
  /** Shown over the text in small brass letters. */
  name?: string;
  /** The frame's colour: the speaker's side. */
  ink: Ink;
  /** 0 to 1: how far the bubble has popped open, and how solid it is. */
  pop: number;
  alpha: number;
  /** The screen width: the bubble is kept inside it. */
  screenW: number;
}

/** The size of a bubble's box, without its tail. */
export function bubbleSize(text: string, name?: string): { w: number; h: number; lines: string[] } {
  const lines = wrapPx(text, BUBBLE_W);
  const tw = Math.max(...lines.map((l) => textWidth(l)), name ? textWidth(name, 0.8, 'bold') : 0);
  return { w: Math.ceil(tw) + PAD_X * 2, h: lines.length * LINE + PAD_Y * 2 - 2 + (name ? 9 : 0), lines };
}

export function drawBubble(g: Gfx, b: BubbleSpec): void {
  const { w, h, lines } = bubbleSize(b.text, b.name);
  const ctx = g.ctx;
  const bx = Math.max(3, Math.min(b.screenW - w - 3, b.x - w / 2));
  const by = b.above ? b.y - TAIL - h : b.y + TAIL;
  const tx = Math.max(bx + R + 5, Math.min(bx + w - R - 5, b.x));
  ctx.save();
  ctx.globalAlpha = b.alpha;
  // pop open from the speaker
  const k = 0.6 + 0.4 * b.pop;
  ctx.translate(b.x, b.y);
  ctx.scale(k, k);
  ctx.translate(-b.x, -b.y);
  // one outline: the rounded box and its tail
  const edge = b.above ? by + h : by;
  const tip = b.above ? edge + TAIL : edge - TAIL;
  ctx.beginPath();
  ctx.moveTo(bx + R, by);
  if (!b.above) { ctx.lineTo(tx - 4, by); ctx.lineTo(tx, tip); ctx.lineTo(tx + 4, by); }
  ctx.arcTo(bx + w, by, bx + w, by + h, R);
  ctx.arcTo(bx + w, by + h, bx, by + h, R);
  if (b.above) { ctx.lineTo(tx + 4, by + h); ctx.lineTo(tx, tip); ctx.lineTo(tx - 4, by + h); }
  ctx.arcTo(bx, by + h, bx, by, R);
  ctx.arcTo(bx, by, bx + w, by, R);
  ctx.closePath();
  ctx.save();
  ctx.shadowColor = rgba('ink', 0.8);
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  const fill = ctx.createLinearGradient(0, by, 0, by + h);
  fill.addColorStop(0, rgba('duskHigh', 0.96));
  fill.addColorStop(1, rgba('ink', 0.96));
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = PALETTE[b.ink];
  ctx.stroke();
  let ty = by + PAD_Y;
  if (b.name) { drawText(g, b.name, bx + PAD_X, ty - 1, { color: 'brassLight', face: 'bold', scale: 0.8 }); ty += 9; }
  for (const l of lines) { drawText(g, l, bx + PAD_X, ty, { color: 'steamWhite' }); ty += LINE; }
  ctx.restore();
}
