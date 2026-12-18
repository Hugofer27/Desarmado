// Genera los íconos de la app (public/icon-192.png y public/icon-512.png) a partir del sprite
// 'espada' de sprites.ts: un naipe de Ataque de 32 × 32 píxeles, escalado por enteros.
// Uso: npm run icons (desde la raíz del repo).
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { PALETTE, SPRITES } from '../ui/pixel/sprites';

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w: number, h: number, rgba: Uint8Array): Buffer {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    Buffer.from(rgba.buffer, y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));


// Lienzo lógico de 32×32: un naipe de Ataque (marco rojo, pergamino) con la espada del menú.
const N = 32;
const grid: (string | null)[] = new Array(N * N).fill('#0b0d18');
const set = (x: number, y: number, c: string) => { if (x >= 0 && y >= 0 && x < N && y < N) grid[y * N + x] = c; };
const rect = (x0: number, y0: number, w: number, h: number, c: string) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) set(x, y, c); };
// suelo tramado
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x + y) % 2 === 0 && ((x >> 1) + (y >> 1)) % 2 === 0) set(x, y, '#11152a');
// naipe: contorno, marco rojo y oscuro, pergamino
rect(5, 2, 22, 28, '#120e1c');
rect(6, 3, 20, 26, '#e04848');
rect(7, 4, 18, 24, '#922637');
rect(8, 5, 16, 22, '#e9dcb8');
// cinta del nombre
rect(7, 6, 18, 3, '#922637');
// recuadro del arte tramado
rect(8, 9, 16, 16, '#120e1c');
for (let y = 10; y < 24; y++) for (let x = 9; x < 23; x++) set(x, y, ((x >> 1) + (y >> 1)) % 2 ? '#922637' : '#4a1420');
// espada (16×16 con contorno) centrada en el arte, 12×12 visibles: se escala 0.75 por muestreo
const sw = SPRITES.espada.rows;
const filled = (x: number, y: number) => y >= 0 && y < sw.length && x >= 0 && x < sw[0].length && sw[y][x] !== '.';
for (let y = 0; y < sw.length; y++)
  for (let x = 0; x < sw[0].length; x++) {
    const ch = sw[y][x];
    let col: string | null = null;
    if (ch !== '.') col = PALETTE[ch];
    else if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) col = PALETTE.k;
    if (col) set(8 + x, 9 + y, col);
  }
for (const size of [192, 512]) {
  const k = size / N;
  const px = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const c = grid[Math.floor(y / k) * N + Math.floor(x / k)]!;
      const [r, g, b] = hex(c);
      px.set([r, g, b, 255], (y * size + x) * 4);
    }
  writeFileSync(`public/icon-${size}.png`, png(size, size, px));
}
console.log('ok');
