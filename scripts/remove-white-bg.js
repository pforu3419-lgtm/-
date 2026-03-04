/**
 * ลบพื้นหลังสีขาวจากรูปหนังสือ แล้วบันทึกไปที่ client/public/books/
 * ใช้: node scripts/remove-white-bg.js
 */
import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");

// โฟลเดอร์ต้นทาง: รูปหนังสือ (ใช้ path ที่มี Thai chars อาจต้องใช้ 8.3)
const srcDir = join(projectRoot, "รูปหนังสือ");
const destDir = join(projectRoot, "client", "public", "books");
const WHITE_THRESHOLD = 248; // พิกเซลที่ r,g,b >= ค่านี้ ถือว่าขาว → ทำเป็นโปร่งใส

async function removeWhiteBg(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r >= WHITE_THRESHOLD && g >= WHITE_THRESHOLD && b >= WHITE_THRESHOLD) {
      data[i + 3] = 0; // set alpha to 0
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(outputPath);
}

async function main() {
  let files;
  try {
    files = await readdir(srcDir);
  } catch (e) {
    console.error("ไม่พบโฟลเดอร์ รูปหนังสือ:", e.message);
    process.exit(1);
  }

  const pngFiles = files
    .filter((f) => f.toLowerCase().endsWith(".png"))
    .sort();

  if (pngFiles.length === 0) {
    console.error("ไม่พบไฟล์ PNG ในโฟลเดอร์ รูปหนังสือ");
    process.exit(1);
  }

  await mkdir(destDir, { recursive: true });

  const take = Math.min(17, pngFiles.length);
  for (let i = 0; i < take; i++) {
    const src = join(srcDir, pngFiles[i]);
    const dest = join(destDir, `book-${i + 1}.png`);
    await removeWhiteBg(src, dest);
    console.log(`✓ ${pngFiles[i]} → book-${i + 1}.png`);
  }
  console.log(`\nเสร็จแล้ว ${take} ไฟล์ (จากโฟลเดอร์ รูปหนังสือ)`);
}

main().catch(console.error);
