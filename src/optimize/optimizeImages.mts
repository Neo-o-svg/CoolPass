import sharp from "sharp";
import { promises as fs, statSync, existsSync } from "fs";
import path from "path";
import glob from "fast-glob";

interface SizeRule {
  width: number;
  suffix: string;
}

const COMMON_SIZES = [
  { width: 560, suffix: "lg" },
  { width: 300, suffix: "sm" },
];

const CONFIG = {
  inputDir: "src/assets/images",
  outputDir: "public/images/optimized",

  rules: [
    { path: "exclusive", sizes: COMMON_SIZES },
    { path: "all_inclusive", sizes: COMMON_SIZES },
    { path: "news", sizes: COMMON_SIZES },
    {
      path: "how_to",
      sizes: [
        { width: 400, suffix: "lg" },
        { width: 270, suffix: "sm" },
      ],
    },
    {
      path: "slider/hero",
      sizes: [
        { width: 640, suffix: "mobile" },
        { width: 1280, suffix: "tablet" },
        { width: 1920, suffix: "desktop" },
      ],
    },
    {
      path: "slider/included",
      sizes: [{ width: 270, suffix: "sm" }],
    },
  ],

  rasterFormats: ["webp", "jpeg", "png"] as const,
};

function getRuleForFile(imagePath: string): SizeRule[] | null {
  const relativePath = path
    .relative(CONFIG.inputDir, imagePath)
    .replace(/\\/g, "/"); // Windows fix

  const rule = CONFIG.rules.find((r) => relativePath.startsWith(r.path));

  return rule ? rule.sizes : null;
}

async function shouldProcess(inputPath: string, outputPath: string) {
  if (!existsSync(outputPath)) return true;
  return statSync(inputPath).mtime > statSync(outputPath).mtime;
}

async function processImages() {
  const images = await glob(`${CONFIG.inputDir}/**/*.{jpg,jpeg,png,webp}`, {
    ignore: [`${CONFIG.outputDir}/**`],
  });

  await fs.mkdir(CONFIG.outputDir, { recursive: true });

  let processed = 0;
  let skipped = 0;

  for (const imagePath of images) {
    const ext = path.extname(imagePath).slice(1).toLowerCase();
    const fileName = path.parse(imagePath).name;

    const targetSizes = getRuleForFile(imagePath);
    if (!targetSizes) {
      skipped++;
      continue;
    }

    if (!["jpg", "jpeg", "png", "webp"].includes(ext)) {
      skipped++;
      continue;
    }

    const transformer = sharp(imagePath).rotate();
    const { hasAlpha = false } = await transformer.metadata();

    let anyProcessed = false;

    for (const size of targetSizes) {
      const resizeBase = transformer.clone().resize({
        width: size.width,
        withoutEnlargement: true,
      });

      const outputFormats = CONFIG.rasterFormats.filter((format) => {
        if (format === "png" && ext !== "png") return false;
        return true;
      });

      const tasks = outputFormats.map(async (format) => {
        const outputPath = path.join(
          CONFIG.outputDir,
          `${fileName}-${size.suffix}.${format}`
        );

        if (!(await shouldProcess(imagePath, outputPath))) return;

        anyProcessed = true;

        if (format === "webp") {
          await resizeBase
            .clone()
            .webp({ quality: 80, lossless: hasAlpha })
            .toFile(outputPath);
        }

        if (format === "jpeg") {
          await resizeBase
            .clone()
            .jpeg({ quality: 85, progressive: true })
            .toFile(outputPath);
        }

        if (format === "png") {
          await resizeBase
            .clone()
            .png({ compressionLevel: 9 })
            .toFile(outputPath);
        }
      });

      await Promise.all(tasks);
    }

    anyProcessed ? processed++ : skipped++;
  }

  console.log(`✅ Готово: обработано ${processed}, пропущено ${skipped}`);
}

processImages().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
