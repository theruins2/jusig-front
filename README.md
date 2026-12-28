# jusig-front
주식·암호화폐 분석 앱 프론트 소스. 포트폴리오는 각 브라우저 localStorage에만 저장된다(서버 전송 없음).

## 구조
- `index.html` 앱 본체 (하단 5탭, 판정·차트·기법·모의투자·더보기)
- `config.js` API 주소 설정. 비우면 같은 도메인 `/api` 상대경로, 분리 배포면 Netlify API 주소
- `build.mjs` 빌드 스크립트

## 빌드
```
JUSIG_API_BASE=https://<netlify-site>.netlify.app node build.mjs
```
결과물이 `../jusig-front-build/` 에 생성된다. 그 폴더를 jusig-front-build 저장소에 push하면 GitHub Pages로 퍼블리싱된다.
