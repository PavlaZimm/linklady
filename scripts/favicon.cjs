const sharp = require("sharp");
const { writeFile } = require("node:fs/promises");

// Draw on a 16-unit grid so the stem and baseline stay sharp at tab size.
function icon(size, apple = false) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 16 16">
    <rect width="16" height="16" rx="${apple ? 0 : 3.2}" fill="#191918"/>
    <path d="M3 3H6V10H10V13H3Z" fill="#f8f7f2"/>
    <circle cx="12.5" cy="11.5" r="1.65" fill="#ff502b"/>
  </svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

async function generate() {
  await writeFile("app/icon.png", await icon(192));
  await writeFile("app/apple-icon.png", await icon(180, true));
  const sizes = [16, 32, 48, 64];
  const frames = await Promise.all(sizes.map(size => icon(size)));
  const header = Buffer.alloc(6 + frames.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach((frame, i) => {
    const entry = 6 + 16 * i;
    header[entry] = header[entry + 1] = sizes[i];
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(frame.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += frame.length;
  });
  await writeFile("app/favicon.ico", Buffer.concat([header, ...frames]));
}
generate();
