const sharp = require("sharp");
const path = require("path");

const src = "C:\\Users\\KHAN\\Downloads\\ChatGPT Image Aug 25, 2026, 05_09_57 PM.png";
const outDir = path.join(__dirname, "..", "public", "images", "site");

async function run() {
  const meta = await sharp(src).metadata();
  console.log("source:", JSON.stringify(meta));

  await sharp(src)
    .resize({ width: 2400, withoutEnlargement: true })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(outDir, "campus-building-hero.jpg"));

  await sharp(src)
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(outDir, "campus-building-hero-md.jpg"));

  console.log("done");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
