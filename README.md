# 2029 Music Producer Roadmap

2029학년도 실용음악과(작곡·프로듀싱·힙합·뮤직테크) 입시 대시보드.

## 구조
- `src/data/admissionsData.ts` — 대학 14곳 (실기 진행 방식 `practicalFormat`, 힙합·미디 적합도 `hiphopMidiFit`, 감점 주의 `watchOut` 포함), 칼럼, 로드맵, 툴킷 데이터
- `src/data/curriculumData.ts` — 4대 영역(DAW / 건반·화성학 / 포트폴리오 / 내신) Lv1~5 루브릭, 시기별 기대 레벨, 보조 표
- `src/views/*` — 탭별 화면, `src/state.ts` — 진행 기록 저장·계정 동기화

## 명령
- `npm install` 후 `npm run dev` — 로컬 미리보기
- `npm run build` — `dist/index.html`(단일 파일)과 Artifact 게시용 `dist/artifact.html` 생성

입시 수치는 최근 경향 기반이며 2029학년도 모집요강으로 다시 확인해야 한다.
