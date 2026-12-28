// 빌드: index.html + config.js(API 주소 주입)를 ../jusig-front-build 로 복사
// 사용법: JUSIG_API_BASE=https://jusig-api.netlify.app node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const api = process.env.JUSIG_API_BASE || 'https://jusig-api.netlify.app';
mkdirSync(new URL('../jusig-front-build', import.meta.url), { recursive: true });
writeFileSync(new URL('../jusig-front-build/index.html', import.meta.url), readFileSync(new URL('./index.html', import.meta.url)));
writeFileSync(new URL('../jusig-front-build/config.js', import.meta.url),
  "// 빌드 시 주입된 API 주소 (build.mjs)\nwindow.JUSIG_API_BASE = '" + api + "';\n");
writeFileSync(new URL('../jusig-front-build/.nojekyll', import.meta.url), '');
console.log('built -> jusig-front-build, API_BASE =', api);
