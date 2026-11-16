import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { marked } from "marked";
import { chromium } from "@playwright/test";

const slug = (text) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");
marked.use({
  renderer: {
    heading({ tokens, depth, text }) {
      return `<h${depth} id="${slug(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
  },
});

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FONTS = path.resolve(ROOT, "../../packages/ui/src/assets/fonts");
const OUT = path.join(ROOT, "dist");

const START = ["00-start-here", "01-computer-basics", "02-signing-in", "03-finding-your-way", "04-accounting-in-plain-words"];
const ACCOUNTING = ["05-customers-and-sales", "06-suppliers-and-purchases", "07-cash-bank-and-cheques", "08-journal-entries", "09-reports", "10-month-end"];
const MODULES = ["20-items", "21-stock", "22-manufacturing", "23-fixed-assets", "24-crm", "25-installments", "26-people-and-payroll", "27-contracting", "28-company-setup"];
const END = ["11-fixing-mistakes", "12-troubleshooting", "13-checklists", "14-glossary"];

const GUIDES = {
  accounting: { chapters: [...START, ...ACCOUNTING, ...END], title: { en: "Mezan — Accounting guide for beginners", ar: "ميزان — دليل المحاسبة للمبتدئين" } },
  full: { chapters: [...START, ...ACCOUNTING, ...MODULES, ...END], title: { en: "Mezan — Complete user guide", ar: "ميزان — دليل المستخدم الشامل" } },
};

const css = (dir) => `
@font-face { font-family: Readex; src: url(${pathToFileURL(path.join(FONTS, "readex-pro-arabic.woff2"))}); unicode-range: U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: Readex; src: url(${pathToFileURL(path.join(FONTS, "readex-pro-latin.woff2"))}); }
@page { size: A4; margin: 18mm 16mm; }
body { font-family: Readex, sans-serif; font-size: 12.5pt; line-height: 1.75; color: #1b1b1b; direction: ${dir}; }
h1 { font-size: 22pt; color: #0b5d5e; border-bottom: 3px solid #c9a227; padding-bottom: 6px; break-before: page; }
h1.cover { break-before: avoid; font-size: 30pt; margin-top: 35vh; border: 0; text-align: center; }
h2 { font-size: 15pt; color: #0b5d5e; margin-top: 1.6em; break-after: avoid; }
h3 { font-size: 13pt; break-after: avoid; }
img { max-width: 100%; border: 1px solid #ccc; border-radius: 6px; margin: 8px 0; break-inside: avoid; }
table { border-collapse: collapse; width: 100%; margin: 10px 0; font-size: 11pt; break-inside: avoid; }
th, td { border: 1px solid #bbb; padding: 5px 8px; text-align: start; vertical-align: top; }
th { background: #eef5f5; }
code { font-family: Readex, monospace; background: #f3f3f3; padding: 0 4px; border-radius: 3px; direction: ltr; unicode-bidi: embed; }
li { margin: 4px 0; }
strong { color: #0b3d3e; }
blockquote { border-inline-start: 4px solid #c9a227; margin: 10px 0; padding: 4px 12px; background: #fdf8e8; }
`;

async function build() {
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const [name, guide] of Object.entries(GUIDES)) {
      for (const lang of ["en", "ar"]) {
        const missing = guide.chapters.filter((c) => !existsSync(path.join(ROOT, lang, `${c}.md`)));
        if (missing.length) {
          console.warn(`[guide] ${name}/${lang}: skipping, missing ${missing.join(", ")}`);
          continue;
        }
        const body = guide.chapters.map((c) => marked.parse(readFileSync(path.join(ROOT, lang, `${c}.md`), "utf8"))).join("\n");
        const dir = lang === "ar" ? "rtl" : "ltr";
        const html = `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><base href="${pathToFileURL(path.join(ROOT, lang))}/"><title>${guide.title[lang]}</title><style>${css(dir)}</style></head><body><h1 class="cover">${guide.title[lang]}</h1>${body}</body></html>`;
        const file = path.join(OUT, `mezan-${name}-guide-${lang}`);
        writeFileSync(`${file}.html`, html);
        const page = await browser.newPage();
        await page.goto(pathToFileURL(`${file}.html`).href, { waitUntil: "load" });
        await page.evaluate(() => document.fonts.ready);
        await page.pdf({ path: `${file}.pdf`, format: "A4", printBackground: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: `<div style="font-size:9px;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>`, margin: { top: "18mm", bottom: "18mm", left: "16mm", right: "16mm" } });
        await page.close();
        console.log(`[guide] wrote ${path.relative(process.cwd(), file)}.pdf`);
      }
    }
  } finally {
    await browser.close();
  }
}

await build();
