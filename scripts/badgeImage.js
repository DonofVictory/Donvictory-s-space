// Draws the ID badge faces for the Lanyard hero at the card's 1.6 : 2.25 ratio.
// The site ships the saved results (public/badge-front.webp and badge-back.webp)
// so visitors don't wait for them to be drawn. To change the badge, edit this
// file, run the dev server, and in the browser console run:
//   const m = await import("/scripts/badgeImage.js");
//   await m.makeBadgeImages("/projects/about-pic.jpeg");
// then save both returned images over the files in public/ as WebP.
const W = 800;
const H = 1125;
const INK = "#0a0a0a";
const PAPER = "#ffffff";
const GREY = "#6b6b6b";

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const coverDraw = (ctx, img, x, y, w, h) => {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (img.width - sw) / 2;
  const sy = 0; // keep the face: anchor to the top of the photo
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
};

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

async function fontsReady() {
  try {
    await Promise.all([
      document.fonts.load('600 64px "Clash Display"'),
      document.fonts.load('500 28px "Plus Jakarta Sans"'),
    ]);
  } catch {
    /* fall back to system fonts */
  }
}

export async function makeBadgeImages(photoSrc) {
  await fontsReady();
  const photo = await loadImage(photoSrc);

  // Front: photo, name, role.
  const front = document.createElement("canvas");
  front.width = W;
  front.height = H;
  let ctx = front.getContext("2d");
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // Slot for the clip at the top.
  ctx.fillStyle = "#e6e6e6";
  roundRect(ctx, W / 2 - 70, 46, 140, 26, 13);
  ctx.fill();

  const px = 64;
  const py = 118;
  const pw = W - px * 2;
  const ph = 640;
  ctx.save();
  roundRect(ctx, px, py, pw, ph, 28);
  ctx.clip();
  ctx.fillStyle = "#e6e6e6";
  ctx.fillRect(px, py, pw, ph);
  if (photo) {
    ctx.filter = "grayscale(1) contrast(1.05)";
    coverDraw(ctx, photo, px, py, pw, ph);
    ctx.filter = "none";
  }
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.font = '600 70px "Clash Display", sans-serif';
  ctx.textBaseline = "alphabetic";
  ctx.fillText("Donvictory", px, py + ph + 96);
  ctx.fillText("Adewumi", px, py + ph + 170);

  ctx.fillStyle = GREY;
  ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText("Software developer · Lagos, Nigeria", px, py + ph + 228);

  // Back: plain black with contact line.
  const back = document.createElement("canvas");
  back.width = W;
  back.height = H;
  ctx = back.getContext("2d");
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = PAPER;
  ctx.font = '600 64px "Clash Display", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("Available", W / 2, H / 2 - 20);
  ctx.fillText("for work", W / 2, H / 2 + 56);
  ctx.fillStyle = "#a3a3a3";
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText("donvictoryadewumi4@gmail.com", W / 2, H - 90);

  return { front: front.toDataURL("image/png"), back: back.toDataURL("image/png") };
}
