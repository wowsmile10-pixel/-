/**
 * 4대 핵심 영역별 고1~고3 세부 학습 기준과 자가진단 루브릭.
 *
 * 각 영역은 Lv1~Lv5 단계로 나뉘고, 단계마다 "할 수 있다" 기준(criteria)이 있다.
 * 자가진단에서 현재 레벨은 "Lv1부터 연속으로 모든 기준을 체크한 마지막 단계"로 계산한다.
 * EXPECTED_LEVEL은 시기(로드맵 phase id)별로 도달해 있어야 할 레벨이다.
 */

export type AreaId = "daw" | "keys" | "portfolio" | "school";
export type LevelNo = 1 | 2 | 3 | 4 | 5;

export interface Criterion {
  id: string;
  text: string;
  /** 판단 기준이나 연습 방법 */
  detail?: string;
}

export interface RubricLevel {
  level: LevelNo;
  title: string;
  /** 이 단계에 도달해야 하는 시기 */
  target: string;
  criteria: Criterion[];
}

export interface Area {
  id: AreaId;
  name: string;
  short: string;
  /** CSS 변수 이름 (트랙 색) */
  color: string;
  summary: string;
  levels: RubricLevel[];
}

export const AREAS: Area[] = [
  {
    id: "daw", name: "DAW & 사운드 프로덕션", short: "DAW", color: "--t-uni",
    summary: "주력 DAW 하나를 깊게. 트랙 구성부터 드럼 프로그래밍, 믹싱, 사운드 디자인, 데모 마스터링까지.",
    levels: [
      { level: 1, title: "세팅 & 기본 편집", target: "고1 겨울방학",
        criteria: [
          { id: "daw1-1", text: "주력 DAW 1개를 정하고 템포·키·박자를 설정해 새 프로젝트를 만들 수 있다" },
          { id: "daw1-2", text: "드럼 / 베이스 / 코드 / 멜로디 / 보컬로 트랙을 나누고 색과 이름으로 정리한다" },
          { id: "daw1-3", text: "MIDI 노트를 찍고 퀀타이즈, 벨로시티, 길이를 편집할 수 있다" },
          { id: "daw1-4", text: "오디오를 자르고 페이드, 크로스페이드, 타임 스트레치를 할 수 있다" },
          { id: "daw1-5", text: "프로젝트 저장·백업 규칙이 있다", detail: "날짜_곡명_v01 형식, 외장 SSD + 클라우드" },
        ] },
      { level: 2, title: "비트 & 리듬 구조", target: "고1 말 ~ 고2 초",
        criteria: [
          { id: "daw2-1", text: "트랩 드럼을 프로그래밍할 수 있다", detail: "하이햇 롤·트리플렛, 3박 스네어, 808 글라이드" },
          { id: "daw2-2", text: "붐뱁 드럼을 스윙을 줘서 찍을 수 있다", detail: "85~95 BPM, 스윙 55~62% 근처" },
          { id: "daw2-3", text: "샘플을 잘라(초핑) 피치·타임을 맞추고 새 프레이즈로 재배치한다" },
          { id: "daw2-4", text: "트랩 / 붐뱁 / R&B / 일렉트로닉 레퍼런스 각 1곡의 리듬 구조를 분석했다", detail: "아래 장르 리듬 표 참고" },
          { id: "daw2-5", text: "오토메이션으로 필터·볼륨 변화를 만들어 섹션 전환을 준다" },
        ] },
      { level: 3, title: "믹싱 기초", target: "고2 1학기",
        criteria: [
          { id: "daw3-1", text: "게인 스테이징을 한다", detail: "트랙 피크 -6 dBFS 근처, 마스터에 여유 남기기" },
          { id: "daw3-2", text: "EQ로 로우컷과 킥·808 주파수 분리를 한다" },
          { id: "daw3-3", text: "컴프레서의 어택·릴리즈·레이시오를 이해하고 드럼 버스와 보컬에 쓴다" },
          { id: "daw3-4", text: "리버브·딜레이를 센드(리턴) 버스로 걸어 공간감을 만든다" },
          { id: "daw3-5", text: "사이드체인으로 킥과 베이스가 부딪히지 않게 한다" },
        ] },
      { level: 4, title: "사운드 디자인", target: "고2 2학기",
        criteria: [
          { id: "daw4-1", text: "신스 프리셋을 골라 오실레이터, 필터, 엔벨로프, LFO를 바꿔 나만의 소리로 변형한다" },
          { id: "daw4-2", text: "초기화 패치에서 베이스, 패드, 리드, 플럭을 직접 만든다" },
          { id: "daw4-3", text: "샘플 레이어링으로 킥·스네어를 내 사운드로 만든다" },
          { id: "daw4-4", text: "레퍼런스 곡과 볼륨을 맞추고 비교하며 믹스 밸런스를 맞춘다" },
        ] },
      { level: 5, title: "데모 완성 & 마스터링", target: "고3 수시 직전",
        criteria: [
          { id: "daw5-1", text: "리미터로 데모 음압을 확보한다", detail: "통합 -10~-12 LUFS, True Peak -1 dBTP 이하, 찌그러짐 없음" },
          { id: "daw5-2", text: "헤드폰·스피커·휴대폰 3기기에서 밸런스를 확인한다" },
          { id: "daw5-3", text: "WAV(44.1kHz/24bit)·MP3(320kbps)로 요강에 맞게 바운스하고 스템을 정리한다" },
          { id: "daw5-4", text: "주어진 코드로 2시간 안에 비트 + 훅이 있는 데모를 완성할 수 있다" },
        ] },
    ],
  },
  {
    id: "keys", name: "건반 & 화성학·청음", short: "건반·화성", color: "--t-col",
    summary: "입시 현장에서 요구하는 최소 실기를 기준으로. 스케일 → 다이아토닉 → 텐션·II–V–I → 전조·즉흥 반주.",
    levels: [
      { level: 1, title: "스케일 & 3화음", target: "고1 겨울방학",
        criteria: [
          { id: "keys1-1", text: "12키 메이저 스케일을 양손으로 칠 수 있다", detail: "♩=80, 8분음표" },
          { id: "keys1-2", text: "12키 3화음(메이저·마이너)을 바로 짚는다" },
          { id: "keys1-3", text: "각 키의 다이아토닉 3화음 이름을 로마 숫자로 바로 말한다" },
          { id: "keys1-4", text: "장3도·단3도, 완전4도·완전5도를 소리로 구별한다" },
        ] },
      { level: 2, title: "다이아토닉 7화음 & 코드 판별", target: "고1 말 ~ 고2 초",
        criteria: [
          { id: "keys2-1", text: "내추럴·하모닉 마이너 스케일을 12키로 친다" },
          { id: "keys2-2", text: "다이아토닉 7화음을 12키로 기본형과 1·2전위로 친다" },
          { id: "keys2-3", text: "maj7 / m7 / 7 / m7b5를 듣고 80% 이상 맞힌다" },
          { id: "keys2-4", text: "좋아하는 곡 코드 진행을 누적 20개 카피했다" },
        ] },
      { level: 3, title: "텐션 · II–V–I · 리듬 초견", target: "고2 1학기",
        criteria: [
          { id: "keys3-1", text: "II–V–I(메이저·마이너)를 보이스 리딩으로 연결해 6키 이상 친다", detail: "이상적으로는 12키" },
          { id: "keys3-2", text: "텐션 코드를 보이싱한다", detail: "maj9, m9, 9(13). 왼손 근음 + 오른손 3·7·9" },
          { id: "keys3-3", text: "대표 진행을 3키 이상으로 전조해 친다", detail: "I–V–vi–IV, vi–IV–I–V, i–VI–III–VII, IVmaj7–III7–vi7" },
          { id: "keys3-4", text: "8분·16분·당김음이 섞인 4마디 리듬을 보고 코드로 바로 친다 (리듬 초견)" },
          { id: "keys3-5", text: "4마디 멜로디를 듣고 받아쓴다 (채보 누적 5곡)" },
        ] },
      { level: 4, title: "응용 화성 & 즉흥 반주", target: "고2 2학기",
        criteria: [
          { id: "keys4-1", text: "세컨더리 도미넌트와 차용화음을 자작곡에 썼다" },
          { id: "keys4-2", text: "같은 멜로디에 두 가지 코드 진행을 붙여 본다 (리하모니)" },
          { id: "keys4-3", text: "리드시트를 보고 발라드·R&B·16비트 스타일로 즉흥 반주한다" },
          { id: "keys4-4", text: "4마디 코드 진행(세컨더리 포함)을 듣고 70% 이상 받아쓴다" },
          { id: "keys4-5", text: "카피 누적 40곡, 채보 누적 10곡" },
        ] },
      { level: 5, title: "입시 실전", target: "고3 수시 직전",
        criteria: [
          { id: "keys5-1", text: "자작곡 대표작의 반주를 외워서 친다" },
          { id: "keys5-2", text: "처음 보는 코드 차트로 즉흥 반주한다" },
          { id: "keys5-3", text: "화성학 필기 기출 유형에서 80% 이상 맞힌다" },
          { id: "keys5-4", text: "면접에서 내 곡의 화성을 기능(T/SD/D)과 이유로 설명한다" },
          { id: "keys5-5", text: "카피 누적 50곡 이상, 채보 누적 20곡" },
        ] },
    ],
  },
  {
    id: "portfolio", name: "자작곡 포트폴리오 & 작업 루틴", short: "포트폴리오", color: "--t-road",
    summary: "고1 말 완곡 데모 3~4곡 → 고2 말 8~10곡 → 고3 대표작 2~3곡 선별.",
    levels: [
      { level: 1, title: "스케치 & 루틴", target: "고1 겨울방학",
        criteria: [
          { id: "port1-1", text: "8~16마디 스케치를 10개 만들었다" },
          { id: "port1-2", text: "주 3회 이상 정해진 작업 시간을 지킨다", detail: "아래 주간 루틴 참고" },
          { id: "port1-3", text: "레퍼런스 분석 노트를 5곡 이상 썼다" },
        ] },
      { level: 2, title: "완곡 데모 3~4곡", target: "고1 말 (2027.02)",
        criteria: [
          { id: "port2-1", text: "인트로–벌스–훅 구성이 있는 완곡 데모 3곡 이상" },
          { id: "port2-2", text: "곡마다 훅 멜로디가 분명하다" },
          { id: "port2-3", text: "완곡 데모 1곡 이상을 사운드클라우드나 유튜브에 올렸다" },
        ] },
      { level: 3, title: "탑라인 & 협업", target: "고2 1학기 (누적 5~6곡)",
        criteria: [
          { id: "port3-1", text: "누적 완곡 5곡 이상" },
          { id: "port3-2", text: "탑라인(멜로디·가사)을 직접 완성했거나 보컬·랩 피처링을 1곡 이상 받았다" },
          { id: "port3-3", text: "리드시트(멜로디 + 코드 심볼 + 가사)를 1곡 이상 작성했다" },
        ] },
      { level: 4, title: "포트폴리오 확장", target: "고2 말 (누적 8~10곡)",
        criteria: [
          { id: "port4-1", text: "누적 완곡 8곡 이상" },
          { id: "port4-2", text: "장르 3개 이상 (예: 힙합, R&B, 팝, 일렉트로닉)" },
          { id: "port4-3", text: "곡마다 1분 설명 노트가 있다", detail: "계기, 핵심 아이디어, 코드 포인트, 아쉬운 점" },
        ] },
      { level: 5, title: "대표작 선별 & 제출 준비", target: "고3 수시 직전",
        criteria: [
          { id: "port5-1", text: "후보 5곡을 재편곡·재믹싱하고 대표작 2~3곡을 골랐다" },
          { id: "port5-2", text: "대표작이 아래 제출용 체크리스트를 모두 통과했다" },
          { id: "port5-3", text: "대학별 제출 포맷(곡 수, 길이, 파일 형식, 악보)을 표로 정리했다" },
          { id: "port5-4", text: "현장 연주와 곡 설명 리허설을 3회 이상 했다" },
        ] },
    ],
  },
  {
    id: "school", name: "학교 내신 & 생기부 관리", short: "내신·생기부", color: "--t-kit",
    summary: "실기 70~100% 전형이라도 국어·영어 중심으로 최소선을 지켜서 1단계·동점자 처리에서 밀리지 않기.",
    levels: [
      { level: 1, title: "기본 방어", target: "고1부터 계속",
        criteria: [
          { id: "sch1-1", text: "무단 결석·지각·조퇴 0회" },
          { id: "sch1-2", text: "수행평가 미제출 0회" },
        ] },
      { level: 2, title: "최소선 확보", target: "고1 말",
        criteria: [
          { id: "sch2-1", text: "국어·영어 5등급제 3등급 이내", detail: "예전 9등급제의 4~5등급대에 해당" },
          { id: "sch2-2", text: "전 과목 평균 3등급대 유지" },
        ] },
      { level: 3, title: "안정권", target: "고2",
        criteria: [
          { id: "sch3-1", text: "국어·영어 2등급대", detail: "학생부를 일부 반영하는 4년제(호원대, 한양대 ERICA, 서경대 등)에서 손해 보지 않는 선" },
          { id: "sch3-2", text: "성적이 떨어진 과목은 다음 학기에 회복 계획을 세웠다" },
        ] },
      { level: 4, title: "생기부와 진로 연결", target: "고2 2학기",
        criteria: [
          { id: "sch4-1", text: "음악 관련 진로선택 과목을 이수했다" },
          { id: "sch4-2", text: "세특에 음악 관련 탐구나 발표가 기록되었다" },
          { id: "sch4-3", text: "동아리·공연·축제 활동이 기록되었다" },
        ] },
      { level: 5, title: "전략 완성", target: "고3 1학기",
        criteria: [
          { id: "sch5-1", text: "지원 대학별 학생부 반영 방식(반영 과목, 학년 비율)을 확인했다" },
          { id: "sch5-2", text: "내 성적으로 대학별 환산 점수를 계산해 봤다" },
          { id: "sch5-3", text: "대학별 동점자 처리 기준을 확인했다" },
        ] },
    ],
  },
];

/** 시기별로 도달해 있어야 할 레벨 (로드맵 phase id 기준, 해당 시기가 끝날 때) */
export const EXPECTED_LEVEL: Record<string, Record<AreaId, number>> = {
  p1: { daw: 1, keys: 1, portfolio: 2, school: 2 },
  p2: { daw: 3, keys: 3, portfolio: 3, school: 3 },
  p3: { daw: 4, keys: 4, portfolio: 4, school: 4 },
  p4: { daw: 4, keys: 4, portfolio: 4, school: 4 },
  p5: { daw: 5, keys: 5, portfolio: 5, school: 5 },
};

/* ---------- ① DAW 보조 데이터 ---------- */

export type DawId = "logic" | "ableton" | "fl";

/** DAW별로 각 레벨에서 익힐 기능 (index 0 = Lv1) */
export const DAW_TRACKS: Record<DawId, { name: string; pick: string; byLevel: string[] }> = {
  fl: {
    name: "FL Studio", pick: "트랩·붐뱁 비트를 빠르게 찍고 싶을 때",
    byLevel: [
      "Playlist, Channel Rack, Piano Roll, 퀀타이즈",
      "Step Sequencer, FPC, Slicex/Fruity Slicer, 채널 스윙",
      "Mixer 라우팅, Parametric EQ 2, Fruity Compressor, 센드 트랙",
      "3xOsc, Sytrus (또는 무료 신스 Vital)",
      "Maximus / Fruity Limiter, Wave Candy, Export 설정",
    ],
  },
  ableton: {
    name: "Ableton Live", pick: "전자음악·샘플링·사운드 디자인 중심일 때",
    byLevel: [
      "Session / Arrangement 뷰, MIDI 클립 편집, Warp",
      "Drum Rack, Simpler 슬라이스 모드, Groove Pool",
      "EQ Eight, Glue Compressor, Return 트랙",
      "Wavetable, Operator, Drift",
      "Limiter, Utility, Export 설정",
    ],
  },
  logic: {
    name: "Logic Pro", pick: "송라이팅·R&B·녹음, Mac 사용자일 때",
    byLevel: [
      "트랙 생성, Piano Roll, 퀀타이즈, Flex Time 기초",
      "Step Sequencer, Drum Machine Designer, Quick Sampler",
      "Channel EQ, Compressor, ChromaVerb 센드 버스",
      "Retro Synth, Alchemy",
      "Adaptive Limiter, Loudness Meter, Bounce 설정",
    ],
  },
};

/** [장르, BPM, 드럼·그루브, 베이스·화성, 분석 포인트] */
export const GENRE_RHYTHM: [string, string, string, string, string][] = [
  ["트랩", "130~160 (하프타임 느낌)", "3박 스네어·클랩, 하이햇 1/16·1/32 롤과 트리플렛", "긴 808, 글라이드로 멜로디를 만듦", "하이햇 변화가 언제 나오나, 808 음정 움직임"],
  ["붐뱁", "85~95", "2·4박 스네어, MPC식 스윙, 고스트 노트", "샘플 초핑, 필터 걸린 베이스", "샘플 질감과 드럼 그루브의 밀고 당기기"],
  ["R&B", "65~95", "16분 셔플, 고스트 노트, 림샷", "maj9·m11 같은 텐션 코드, 베이스의 경과음", "코드 보이싱과 보컬 하모니 쌓는 법"],
  ["일렉트로닉 (하우스 계열)", "120~128", "4-on-the-floor 킥, 오프비트 하이햇", "사이드체인으로 펌핑되는 패드·베이스", "빌드업–드롭 구조, 신스 사운드 변화"],
];

export const SYNTH_BASICS: [string, string][] = [
  ["오실레이터", "사인(808·서브), 톱니(리드·패드), 사각(게임 같은 소리). 파형부터 바꿔 보기"],
  ["필터", "로우패스 컷오프와 레조넌스. 열고 닫는 것만으로 섹션 전환이 생김"],
  ["엔벨로프 ADSR", "어택이 짧으면 플럭, 길면 패드. 앰프와 필터 엔벨로프 따로"],
  ["LFO", "필터나 피치를 주기적으로 흔들기. 와블, 트레몰로"],
  ["유니즌 · 디튠", "소리를 두껍고 넓게. 과하면 믹스가 지저분해짐"],
  ["실습 루틴", "프리셋 1개를 골라 파라미터를 하나씩 바꾸고 무엇이 변했는지 기록 → 초기화 패치에서 같은 소리 만들기"],
];

/* ---------- ② 건반·화성 보조 데이터 ---------- */

export const KEYS_MINIMUM: string[] = [
  "12키 메이저·마이너 스케일 양손 (♩=80, 8분음표)",
  "다이아토닉 7화음 12키",
  "텐션 코드 보이싱: maj9, m9, 9(13)",
  "II–V–I 메이저·마이너 최소 6키, 목표 12키",
  "대표 진행 전조 연주 3키 이상: I–V–vi–IV, vi–IV–I–V, i–VI–III–VII, IVmaj7–III7–vi7",
  "자작곡 1곡 반주를 외워서 연주",
  "리듬 초견: 8분·16분·당김음 4~8마디를 보고 바로 코드로 치기",
];

/** [시기, 코드 카피 누적, 채보 누적, 청음, 건반 연습] */
export const PRACTICE_VOLUME: [string, string, string, string, string][] = [
  ["고1 겨울", "20곡", "2곡", "주 5일 × 10분", "주 3회 × 30분"],
  ["고2 1학기", "30곡", "5곡", "매일 10분", "주 4회 × 30분"],
  ["고2 2학기", "40곡", "10곡", "매일 15분", "주 5회 × 30분"],
  ["고3 수시 전", "50곡+", "20곡", "기출 주 2회", "매일 30분 + 자작곡 반주"],
];

/* ---------- ③ 포트폴리오 보조 데이터 ---------- */

/** 완곡 데모 누적 목표 */
export const SONG_TARGETS: { by: string; label: string; min: number; goal: string }[] = [
  { by: "2027-02-28", label: "고1 말", min: 3, goal: "완곡 데모 3~4곡" },
  { by: "2027-07-20", label: "고2 1학기 말", min: 5, goal: "누적 5~6곡" },
  { by: "2027-12-20", label: "고2 말", min: 8, goal: "누적 8~10곡" },
  { by: "2028-08-31", label: "고3 수시 직전", min: 8, goal: "후보 5곡 → 대표작 2~3곡 선별" },
];

export const SUBMISSION_CHECKLIST: { group: string; items: Criterion[] }[] = [
  { group: "구성 · 전개", items: [
    { id: "sub-1", text: "시작 15초 안에 곡의 정체성이 들린다" },
    { id: "sub-2", text: "인트로 → 벌스 → 훅 전개가 분명하다" },
    { id: "sub-3", text: "2~3분 안에 임팩트가 있다", detail: "불필요한 반복 구간을 덜어냈다" },
    { id: "sub-4", text: "훅 멜로디를 한 번 듣고 따라 부를 수 있다" },
    { id: "sub-5", text: "섹션마다 화성이나 편곡에 변화가 있다" },
  ] },
  { group: "탑라인 · 보컬/랩", items: [
    { id: "sub-6", text: "탑라인(멜로디·가사)이 완성되어 있다" },
    { id: "sub-7", text: "보컬·랩 피처링 또는 가이드 보컬의 음정·박자·발음이 정확하다" },
    { id: "sub-8", text: "가사에 욕설이나 선정적 표현이 없다" },
  ] },
  { group: "사운드", items: [
    { id: "sub-9", text: "킥과 808·베이스가 분리되어 들린다" },
    { id: "sub-10", text: "보컬·멜로디가 묻히지 않는다" },
    { id: "sub-11", text: "-10~-12 LUFS 근처, 클리핑 없음, True Peak -1 dBTP 이하" },
    { id: "sub-12", text: "헤드폰·스피커·휴대폰에서 모두 확인했다" },
  ] },
  { group: "제출 · 현장 대비", items: [
    { id: "sub-13", text: "파일 형식, 길이, 파일명을 요강대로 맞췄다" },
    { id: "sub-14", text: "리드시트나 악보가 준비되어 있다" },
    { id: "sub-15", text: "샘플 출처와 직접 만든 부분을 설명할 수 있다" },
    { id: "sub-16", text: "곡 설명을 1분 안에 할 수 있다" },
    { id: "sub-17", text: "현장에서 이 곡의 코드 진행을 건반으로 칠 수 있다" },
  ] },
];

/** [요일, 학기 중 루틴] */
export const WEEKLY_ROUTINE: [string, string][] = [
  ["월", "건반 30분 + 청음 10분"],
  ["화", "비트·드럼 프로그래밍 60분"],
  ["수", "건반 30분 + 코드 카피 1곡"],
  ["목", "탑라인(멜로디·가사) 60분"],
  ["금", "믹싱 45분"],
  ["토", "완곡 작업 2~3시간"],
  ["일", "휴식 + 레퍼런스 분석 1곡"],
];

/* ---------- ④ 내신 보조 데이터 ---------- */

/** [9등급제 표현, 누적 비율, 5등급제로는] */
export const GRADE_CONVERSION: [string, string, string][] = [
  ["1~2등급", "상위 ~11%", "1등급 ~ 2등급 초반"],
  ["3등급", "상위 ~23%", "2등급"],
  ["4등급", "상위 ~40%", "2등급 후반 ~ 3등급 초반"],
  ["5등급", "상위 ~60%", "3등급"],
  ["6등급 이하", "상위 60% 밖", "3등급 후반 ~ 4등급"],
];

export const SCHOOL_RISKS: { title: string; body: string }[] = [
  { title: "왜 국어·영어 중심인가",
    body: "예체능 계열은 학생부 교과 중 국어·영어와 일부 과목만 반영하는 경우가 많아. 정시 실기 전형도 수능 국어·영어를 반영하는 곳이 많아서 공부가 겹쳐." },
  { title: "수시 1단계 리스크",
    body: "1단계 실기로 여러 배수를 뽑고 2단계에서 실기와 학생부를 합산하는 형태가 있어. 실기 점수가 비슷한 구간에서는 학생부 몇 점이 당락을 가를 수 있어." },
  { title: "동점자 처리 리스크",
    body: "동점자 기준에 학생부 교과 성적이나 출결이 들어가는 대학이 있어. 지원 학교의 기준은 모집요강에서 꼭 확인하자." },
  { title: "출결은 감점이 바로 보인다",
    body: "무단 결석·지각·조퇴는 학생부에 그대로 남고, 반영하는 대학에서는 바로 감점이야. 성적보다 훨씬 쉽게 지킬 수 있는 항목이야." },
  { title: "생기부는 면접의 재료",
    body: "실기 전형에서 생기부 정성 평가 비중은 작지만, 면접관이 학생부를 참고할 수 있어. 음악 진로가 일관되게 보이면 좋아." },
];
