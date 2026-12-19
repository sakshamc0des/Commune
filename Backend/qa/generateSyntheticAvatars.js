import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSyntheticDataset } from './syntheticDataset.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.resolve(__dirname, '../../Frontend/public/avatars');
const backgrounds = ['#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3', '#e0e7ff', '#cffafe'];
const skinTones = ['#f2c6a0', '#e8b58c', '#d99a72', '#c9825f', '#a9674d', '#754b3a'];
const hairColors = ['#292524', '#3f2a22', '#5b4636', '#1f2937', '#5b3342', '#302c2c'];
const clothingColors = ['#2563eb', '#0f766e', '#7c3aed', '#be123c', '#334155', '#b45309'];

function createAvatarSvg(index) {
  const background = backgrounds[index % backgrounds.length];
  const skin = skinTones[(index * 5 + 1) % skinTones.length];
  const hair = hairColors[(index * 7 + 2) % hairColors.length];
  const clothing = clothingColors[(index * 3 + 4) % clothingColors.length];
  const hairStyle = index % 4;
  const hairShape = [
    'M37 52c0-22 11-35 27-35 17 0 29 13 29 35l-8 12H43z',
    'M36 49c2-20 12-32 29-32 18 0 28 13 29 34l-12-7-8-13-12 9-14-2-9 13z',
    'M38 52c0-22 10-35 26-35 19 0 29 15 28 36-4-7-8-11-12-13-7 8-20 12-42 12z',
    'M35 52c0-23 12-36 29-36 18 0 30 14 30 38l-8-4-5-13-9 8-8-13-8 12-13-3z',
  ][hairStyle];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Illustrated profile avatar">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${background}"/><stop offset="1" stop-color="#f8fafc"/>
    </linearGradient>
    <clipPath id="frame"><circle cx="64" cy="64" r="63"/></clipPath>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="128" height="128" fill="url(#bg)"/>
    <circle cx="102" cy="25" r="19" fill="#fff" opacity=".42"/>
    <path d="M18 132c3-29 19-43 46-43s43 14 46 43" fill="${clothing}"/>
    <path d="M54 82h20v19H54z" fill="${skin}"/>
    <path d="M42 54c0-20 8-31 22-31s22 11 22 31v15c0 17-11 27-22 27S42 86 42 69z" fill="${skin}"/>
    <path d="${hairShape}" fill="${hair}"/>
    <path d="M42 57c-5-2-8 1-7 7 1 5 4 8 8 7M86 57c5-2 8 1 7 7-1 5-4 8-8 7" fill="${skin}"/>
    <path d="M52 64h5M71 64h5" stroke="${hair}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M61 75c2 2 4 2 6 0" fill="none" stroke="#9a5c4a" stroke-width="2" stroke-linecap="round"/>
    <path d="M55 86c5 4 13 4 18 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <path d="M43 104c6-7 13-10 21-10s15 3 21 10" fill="none" stroke="#fff" stroke-width="2" opacity=".4"/>
  </g>
  <circle cx="64" cy="64" r="62.5" fill="none" stroke="#fff" stroke-width="3"/>
</svg>
`;
}

function writeSyntheticAvatars() {
  mkdirSync(outputDirectory, { recursive: true });
  const dataset = createSyntheticDataset();
  const avatars = [
    ...dataset.students.map((_, index) => ({
      filename: `qa-student-${String(index + 1).padStart(2, '0')}.svg`,
      index,
    })),
    ...dataset.users.slice(dataset.students.length).map((user, index) => ({
      filename: `qa-${user.role}.svg`,
      index: dataset.students.length + index,
    })),
  ];

  for (const { filename, index } of avatars) {
    writeFileSync(path.join(outputDirectory, filename), createAvatarSvg(index));
  }
  console.log(`Generated ${avatars.length} synthetic profile avatars in ${outputDirectory}`);
}

writeSyntheticAvatars();
