const fs = require('fs');
const fg = require('fast-glob');
const path = require('path');

const ROOT = path.join(__dirname, './../public');

// Collect background images. Historically we only included jpgs named bg-*.jpg.
// Expand to include png/jpeg/webp and files that end with *_bg.<ext>, while
// excluding any thumb-* files which are used for previews.
const allBg = fg
  .globSync(`${ROOT}/bg/**/*.{jpg,jpeg,png,webp}`, { dot: true })
  .map((p) => p.split(ROOT)[1]);

const pathLib = require('path');
const bgImages = allBg.filter((rel) => {
  const base = pathLib.basename(rel).toLowerCase();
  if (base.startsWith('thumb-')) return false;
  if (base.startsWith('bg-')) return true;
  return (
    base.endsWith('_bg.jpg') ||
    base.endsWith('_bg.jpeg') ||
    base.endsWith('_bg.png') ||
    base.endsWith('_bg.webp')
  );
});
const vrmList = fg.globSync(ROOT+"/vrm/**/*.vrm", {dot: true}).map((p) => p.split(ROOT)[1]);
const speechT5SpeakerEmbeddingsList = fg.globSync(ROOT+"/speecht5_speaker_embeddings/**/*.bin", {dot: true}).map((p) => p.split(ROOT)[1]);
const animationList = [].concat(
  fg.globSync(ROOT+"/animations/**/*.vrma", {dot: true}).map((p) => p.split(ROOT)[1]),
  fg.globSync(ROOT+"/animations/**/*.fbx", {dot: true}).map((p) => p.split(ROOT)[1])
);

let str = "";
str += `export const bgImages = ${JSON.stringify(bgImages)};\n`;
str += `export const vrmList = ${JSON.stringify(vrmList)};\n`;
str += `export const speechT5SpeakerEmbeddingsList = ${JSON.stringify(speechT5SpeakerEmbeddingsList)};\n`;
str += `export const animationList = ${JSON.stringify(animationList)};\n`;

fs.writeFileSync(path.join(__dirname, './../src/paths.ts'), str);
