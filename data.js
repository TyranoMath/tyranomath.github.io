/* =========================================================
   ⚙️ TyranoMath 관리 파일 — 앞으로는 이 파일만 고치면 돼요!
   (index.html · gamezone.html · puzzlezone.html 이 함께 사용해요)
   ========================================================= */

const CONFIG = {
  // 🐞 버그 제보방 링크 (구글 설문, 패들렛, GitHub Issues 등 원하는 주소)
  bugReportUrl: '',        // 예: 'https://forms.gle/xxxxxxxx'

  // 🏠 메인 화면에 보여 줄 최신 게임 개수
  latestCount: 4,

  // 🆕 올린 날짜(date)로부터 며칠 동안 NEW 표시를 붙일지
  newDays: 14,

  // 📈 구글 시트 플레이 수 집계 주소 (Apps Script 웹 앱 URL, .../exec 로 끝나요)
  //    넣으면 모든 학생의 플레이 수로 인기 게임 BEST 10 이 정해져요. 비우면 기기별 집계.
  statsUrl: 'https://script.google.com/macros/s/AKfycbzXiOkpy83QWP7IH5TtvasGvP7D4ftbgGplOq9LghoUJ9lo7V01O3MnFmMIsKfWRJLjcw/exec',

  // 🌐 온라인 실시간 대결 서버 (Firebase 실시간 데이터베이스 주소)
  //    예: 'https://tyranomath-xxxx-default-rtdb.asia-southeast1.firebasedatabase.app'
  //    비워 두면 온라인 대회 버튼이 '준비 중'으로 보여요. 설정 방법: google-sheet/온라인-대결-설정-방법.md
  liveUrl: 'https://tyranomath-default-rtdb.asia-southeast1.firebasedatabase.app'
};

/* ---------------------------------------------------------
   🔥 인기 게임 BEST 10 (게임존 맨 위)
   - 아래 BEST 에 게임 파일 경로를 1등부터 순서대로 적으면 그 순서로 보여요.
     예: const BEST = ['games/egg-graph.html', 'games/gugudan-volcano.html'];
   - 비워 두면 [] → 플레이 수 순서로 자동 정렬돼요.
       · CONFIG.statsUrl 을 넣었으면: 구글 시트에 모인 '모든 학생'의 플레이 수
       · 안 넣었으면: 이 기기에서 플레이한 수 (교실 전자칠판이면 우리 반 순위)
   --------------------------------------------------------- */
const BEST = [];

/* ---------------------------------------------------------
   📚 단원 목록 — 🦖 개념 탐험대 · 🎯 실력 진단소가 함께 사용해요
   학년 → 학기 → 단원 순서로 보여요 (2022 개정 교육과정 교과서 기준)
   grade : 학년 (1~6)          sem : 학기 (1 또는 2)
   no    : 단원 번호            title : 단원 이름
   area  : 영역 — '수와 연산' / '변화와 관계' / '도형과 측정' / '자료와 가능성' (단원 옆 작은 표시)
   learn : 🦖 개념 탐험대에서 열 파일 (예: 'learn/learn.html?u=5-1-2')
   check : 🎯 실력 진단소에서 열 파일 (예: 'checks/3-1-2.html' 또는 구글 설문 주소)
           → 비워 두면 '준비 중'으로 보여요
   newTab: true 를 붙이면 새 창으로 열려요 (구글 설문처럼 창 안에서 안 열리는 사이트용)
   ※ 3~6학년은 검정 교과서라 출판사마다 단원 이름이 조금 다를 수 있어요. 우리 학교 교과서에 맞게 고쳐 쓰세요.
   ※ 줄 끝의 쉼표(,)를 꼭 확인하세요!
   --------------------------------------------------------- */
const UNITS = [
  // ── 1학년 1학기 ─────────────────────
  { grade:1, sem:1, no:1, area:'수와 연산', title:'9까지의 수', learn:'learn/learn.html?u=1-1-1', check:'checks/assess.html?u=1-1-1' },
  { grade:1, sem:1, no:2, area:'도형과 측정', title:'여러 가지 모양', learn:'learn/learn.html?u=1-1-2', check:'checks/assess.html?u=1-1-2' },
  { grade:1, sem:1, no:3, area:'수와 연산', title:'덧셈과 뺄셈', learn:'learn/learn.html?u=1-1-3', check:'checks/assess.html?u=1-1-3' },
  { grade:1, sem:1, no:4, area:'도형과 측정', title:'비교하기', learn:'learn/learn.html?u=1-1-4', check:'checks/assess.html?u=1-1-4' },
  { grade:1, sem:1, no:5, area:'수와 연산', title:'50까지의 수', learn:'learn/learn.html?u=1-1-5', check:'checks/assess.html?u=1-1-5' },
  // ── 1학년 2학기 ─────────────────────
  { grade:1, sem:2, no:1, area:'수와 연산', title:'100까지의 수', learn:'learn/learn.html?u=1-2-1', check:'checks/assess.html?u=1-2-1' },
  { grade:1, sem:2, no:2, area:'수와 연산', title:'덧셈과 뺄셈(1)', learn:'learn/learn.html?u=1-2-2', check:'checks/assess.html?u=1-2-2' },
  { grade:1, sem:2, no:3, area:'도형과 측정', title:'모양과 시각', learn:'learn/learn.html?u=1-2-3', check:'checks/assess.html?u=1-2-3' },
  { grade:1, sem:2, no:4, area:'수와 연산', title:'덧셈과 뺄셈(2)', learn:'learn/learn.html?u=1-2-4', check:'checks/assess.html?u=1-2-4' },
  { grade:1, sem:2, no:5, area:'변화와 관계', title:'규칙 찾기', learn:'learn/learn.html?u=1-2-5', check:'checks/assess.html?u=1-2-5' },
  { grade:1, sem:2, no:6, area:'수와 연산', title:'덧셈과 뺄셈(3)', learn:'learn/learn.html?u=1-2-6', check:'checks/assess.html?u=1-2-6' },
  // ── 2학년 1학기 ─────────────────────
  { grade:2, sem:1, no:1, area:'수와 연산', title:'세 자리 수', learn:'learn/learn.html?u=2-1-1', check:'checks/assess.html?u=2-1-1' },
  { grade:2, sem:1, no:2, area:'도형과 측정', title:'여러 가지 도형', learn:'learn/learn.html?u=2-1-2', check:'checks/assess.html?u=2-1-2' },
  { grade:2, sem:1, no:3, area:'수와 연산', title:'덧셈과 뺄셈', learn:'learn/learn.html?u=2-1-3', check:'checks/assess.html?u=2-1-3' },
  { grade:2, sem:1, no:4, area:'도형과 측정', title:'길이 재기', learn:'learn/learn.html?u=2-1-4', check:'checks/assess.html?u=2-1-4' },
  { grade:2, sem:1, no:5, area:'자료와 가능성', title:'분류하기', learn:'learn/learn.html?u=2-1-5', check:'checks/assess.html?u=2-1-5' },
  { grade:2, sem:1, no:6, area:'수와 연산', title:'곱셈', learn:'learn/learn.html?u=2-1-6', check:'checks/assess.html?u=2-1-6' },
  // ── 2학년 2학기 ─────────────────────
  { grade:2, sem:2, no:1, area:'수와 연산', title:'네 자리 수', learn:'learn/learn.html?u=2-2-1', check:'checks/assess.html?u=2-2-1' },
  { grade:2, sem:2, no:2, area:'수와 연산', title:'곱셈구구', learn:'learn/learn.html?u=2-2-2', check:'checks/assess.html?u=2-2-2' },
  { grade:2, sem:2, no:3, area:'도형과 측정', title:'길이 재기', learn:'learn/learn.html?u=2-2-3', check:'checks/assess.html?u=2-2-3' },
  { grade:2, sem:2, no:4, area:'도형과 측정', title:'시각과 시간', learn:'learn/learn.html?u=2-2-4', check:'checks/assess.html?u=2-2-4' },
  { grade:2, sem:2, no:5, area:'자료와 가능성', title:'표와 그래프', learn:'learn/learn.html?u=2-2-5', check:'checks/assess.html?u=2-2-5' },
  { grade:2, sem:2, no:6, area:'변화와 관계', title:'규칙 찾기', learn:'learn/learn.html?u=2-2-6', check:'checks/assess.html?u=2-2-6' },
  // ── 3학년 1학기 ─────────────────────
  { grade:3, sem:1, no:1, area:'도형과 측정', title:'평면도형', learn:'learn/learn.html?u=3-1-1', check:'checks/assess.html?u=3-1-1' },
  { grade:3, sem:1, no:2, area:'수와 연산', title:'덧셈과 뺄셈', learn:'learn/learn.html?u=3-1-2', check:'checks/assess.html?u=3-1-2' },
  { grade:3, sem:1, no:3, area:'도형과 측정', title:'길이와 시간', learn:'learn/learn.html?u=3-1-3', check:'checks/assess.html?u=3-1-3' },
  { grade:3, sem:1, no:4, area:'수와 연산', title:'나눗셈', learn:'learn/learn.html?u=3-1-4', check:'checks/assess.html?u=3-1-4' },
  { grade:3, sem:1, no:5, area:'수와 연산', title:'곱셈', learn:'learn/learn.html?u=3-1-5', check:'checks/assess.html?u=3-1-5' },
  { grade:3, sem:1, no:6, area:'수와 연산', title:'분수와 소수', learn:'learn/learn.html?u=3-1-6', check:'checks/assess.html?u=3-1-6' },
  // ── 3학년 2학기 ─────────────────────
  { grade:3, sem:2, no:1, area:'수와 연산', title:'곱셈', learn:'learn/learn.html?u=3-2-1', check:'checks/assess.html?u=3-2-1' },
  { grade:3, sem:2, no:2, area:'수와 연산', title:'나눗셈', learn:'learn/learn.html?u=3-2-2', check:'checks/assess.html?u=3-2-2' },
  { grade:3, sem:2, no:3, area:'도형과 측정', title:'원', learn:'learn/learn.html?u=3-2-3', check:'checks/assess.html?u=3-2-3' },
  { grade:3, sem:2, no:4, area:'도형과 측정', title:'들이와 무게', learn:'learn/learn.html?u=3-2-4', check:'checks/assess.html?u=3-2-4' },
  { grade:3, sem:2, no:5, area:'수와 연산', title:'분수', learn:'learn/learn.html?u=3-2-5', check:'checks/assess.html?u=3-2-5' },
  { grade:3, sem:2, no:6, area:'자료와 가능성', title:'그림그래프', learn:'learn/learn.html?u=3-2-6', check:'checks/assess.html?u=3-2-6' },
  // ── 4학년 1학기 ─────────────────────
  { grade:4, sem:1, no:1, area:'도형과 측정', title:'각도', learn:'learn/learn.html?u=4-1-1', check:'checks/assess.html?u=4-1-1' },
  { grade:4, sem:1, no:2, area:'수와 연산', title:'큰 수', learn:'learn/learn.html?u=4-1-2', check:'checks/assess.html?u=4-1-2' },
  { grade:4, sem:1, no:3, area:'도형과 측정', title:'평면도형의 이동', learn:'learn/learn.html?u=4-1-3', check:'checks/assess.html?u=4-1-3' },
  { grade:4, sem:1, no:4, area:'수와 연산', title:'곱셈과 나눗셈', learn:'learn/learn.html?u=4-1-4', check:'checks/assess.html?u=4-1-4' },
  { grade:4, sem:1, no:5, area:'변화와 관계', title:'규칙 찾기', learn:'learn/learn.html?u=4-1-5', check:'checks/assess.html?u=4-1-5' },
  { grade:4, sem:1, no:6, area:'자료와 가능성', title:'막대그래프', learn:'learn/learn.html?u=4-1-6', check:'checks/assess.html?u=4-1-6' },
  // ── 4학년 2학기 ─────────────────────
  { grade:4, sem:2, no:1, area:'도형과 측정', title:'삼각형', learn:'learn/learn.html?u=4-2-1', check:'checks/assess.html?u=4-2-1' },
  { grade:4, sem:2, no:2, area:'수와 연산', title:'분수의 덧셈과 뺄셈', learn:'learn/learn.html?u=4-2-2', check:'checks/assess.html?u=4-2-2' },
  { grade:4, sem:2, no:3, area:'도형과 측정', title:'사각형', learn:'learn/learn.html?u=4-2-3', check:'checks/assess.html?u=4-2-3' },
  { grade:4, sem:2, no:4, area:'수와 연산', title:'소수의 덧셈과 뺄셈', learn:'learn/learn.html?u=4-2-4', check:'checks/assess.html?u=4-2-4' },
  { grade:4, sem:2, no:5, area:'도형과 측정', title:'다각형', learn:'learn/learn.html?u=4-2-5', check:'checks/assess.html?u=4-2-5' },
  { grade:4, sem:2, no:6, area:'자료와 가능성', title:'꺾은선그래프', learn:'learn/learn.html?u=4-2-6', check:'checks/assess.html?u=4-2-6' },
  // ── 5학년 1학기 ─────────────────────
  { grade:5, sem:1, no:1, area:'수와 연산', title:'자연수의 혼합 계산', learn:'learn/learn.html?u=5-1-1', check:'checks/assess.html?u=5-1-1' },
  { grade:5, sem:1, no:2, area:'수와 연산', title:'약수와 배수', learn:'learn/learn.html?u=5-1-2', check:'checks/assess.html?u=5-1-2' },
  { grade:5, sem:1, no:3, area:'변화와 관계', title:'대응 관계', learn:'learn/learn.html?u=5-1-3', check:'checks/assess.html?u=5-1-3' },
  { grade:5, sem:1, no:4, area:'수와 연산', title:'약분과 통분', learn:'learn/learn.html?u=5-1-4', check:'checks/assess.html?u=5-1-4' },
  { grade:5, sem:1, no:5, area:'수와 연산', title:'분수의 덧셈과 뺄셈', learn:'learn/learn.html?u=5-1-5', check:'checks/assess.html?u=5-1-5' },
  { grade:5, sem:1, no:6, area:'도형과 측정', title:'다각형의 둘레와 넓이', learn:'learn/learn.html?u=5-1-6', check:'checks/assess.html?u=5-1-6' },
  // ── 5학년 2학기 ─────────────────────
  { grade:5, sem:2, no:1, area:'수와 연산', title:'수의 범위와 어림하기', learn:'learn/learn.html?u=5-2-1', check:'checks/assess.html?u=5-2-1' },
  { grade:5, sem:2, no:2, area:'수와 연산', title:'분수의 곱셈', learn:'learn/learn.html?u=5-2-2', check:'checks/assess.html?u=5-2-2' },
  { grade:5, sem:2, no:3, area:'도형과 측정', title:'합동과 대칭', learn:'learn/learn.html?u=5-2-3', check:'checks/assess.html?u=5-2-3' },
  { grade:5, sem:2, no:4, area:'수와 연산', title:'소수의 곱셈', learn:'learn/learn.html?u=5-2-4', check:'checks/assess.html?u=5-2-4' },
  { grade:5, sem:2, no:5, area:'도형과 측정', title:'직육면체', learn:'learn/learn.html?u=5-2-5', check:'checks/assess.html?u=5-2-5' },
  { grade:5, sem:2, no:6, area:'자료와 가능성', title:'평균과 가능성', learn:'learn/learn.html?u=5-2-6', check:'checks/assess.html?u=5-2-6' },
  // ── 6학년 1학기 ─────────────────────
  { grade:6, sem:1, no:1, area:'수와 연산', title:'분수의 나눗셈', learn:'learn/learn.html?u=6-1-1', check:'checks/assess.html?u=6-1-1' },
  { grade:6, sem:1, no:2, area:'도형과 측정', title:'각기둥과 각뿔', learn:'learn/learn.html?u=6-1-2', check:'checks/assess.html?u=6-1-2' },
  { grade:6, sem:1, no:3, area:'수와 연산', title:'소수의 나눗셈', learn:'learn/learn.html?u=6-1-3', check:'checks/assess.html?u=6-1-3' },
  { grade:6, sem:1, no:4, area:'변화와 관계', title:'비와 비율', learn:'learn/learn.html?u=6-1-4', check:'checks/assess.html?u=6-1-4' },
  { grade:6, sem:1, no:5, area:'도형과 측정', title:'직육면체의 겉넓이와 부피', learn:'learn/learn.html?u=6-1-5', check:'checks/assess.html?u=6-1-5' },
  { grade:6, sem:1, no:6, area:'자료와 가능성', title:'여러 가지 그래프', learn:'learn/learn.html?u=6-1-6', check:'checks/assess.html?u=6-1-6' },
  // ── 6학년 2학기 ─────────────────────
  { grade:6, sem:2, no:1, area:'수와 연산', title:'분수의 나눗셈', learn:'learn/learn.html?u=6-2-1', check:'checks/assess.html?u=6-2-1' },
  { grade:6, sem:2, no:2, area:'도형과 측정', title:'공간과 입체', learn:'learn/learn.html?u=6-2-2', check:'checks/assess.html?u=6-2-2' },
  { grade:6, sem:2, no:3, area:'수와 연산', title:'소수의 나눗셈', learn:'learn/learn.html?u=6-2-3', check:'checks/assess.html?u=6-2-3' },
  { grade:6, sem:2, no:4, area:'변화와 관계', title:'비례식과 비례배분', learn:'learn/learn.html?u=6-2-4', check:'checks/assess.html?u=6-2-4' },
  { grade:6, sem:2, no:5, area:'도형과 측정', title:'원의 둘레와 넓이', learn:'learn/learn.html?u=6-2-5', check:'checks/assess.html?u=6-2-5' },
  { grade:6, sem:2, no:6, area:'도형과 측정', title:'원기둥, 원뿔, 구', learn:'learn/learn.html?u=6-2-6', check:'checks/assess.html?u=6-2-6' }
];

/* ---------------------------------------------------------
   🎮 게임 카드 한 줄 작성법
   title · desc : 이름 · 한 줄 설명      grade : 학년 (예: '1~2학년')
   area  : 영역                         icon  : 이모지 (image : 썸네일 그림 경로, 선택)
   color : 카드 윗부분 배경색            date  : 올린 날짜 'YYYY-MM-DD' (최신순·NEW 표시에 사용)
   file  : games 폴더 안 HTML 경로 (비워 두면 '준비 중')
   --------------------------------------------------------- */

/* 🎮 티라노 게임존 — 새 게임은 맨 아래에 추가하세요 */
const GAMES = [
  { title:'티라노 덧셈 먹이 주기', desc:'정답 고기를 골라 배고픈 티라노에게 먹여요!',     grade:'1~2학년', area:'수와 연산',     icon:'🍖', color:'#FFE7CC', date:'2026-10-01', file:'games/tyrano-plus.html' },
  { title:'구구단 화산 탈출',      desc:'구구단을 맞히며 부글부글 화산을 빠져나가요.',     grade:'2~3학년', area:'수와 연산',     icon:'🌋', color:'#FFE3EA', date:'2026-10-03', file:'games/gugudan-volcano.html' },
  { title:'도형 화석 발굴',        desc:'땅속에서 나온 도형 화석의 이름과 특징을 맞혀요.', grade:'1~4학년', area:'도형과 측정',   icon:'🦴', color:'#F3E6D3', date:'2026-10-05', file:'games/shape-fossil.html' },
  { title:'티라노 시계 읽기',      desc:'티라노의 하루! 시계를 보고 몇 시인지 맞혀요.',    grade:'1~2학년', area:'도형과 측정',   icon:'⏰', color:'#DDF0FF', date:'2026-10-07', file:'games/tyrano-clock.html' },
  { title:'발자국 규칙 찾기',      desc:'공룡 발자국에 숨은 규칙을 찾아 다음을 맞혀요.',   grade:'1~4학년', area:'변화와 관계',   icon:'🐾', color:'#E4F5D6', date:'2026-10-08', file:'games/pattern-footprint.html' },
  { title:'공룡 알 그래프',        desc:'그림그래프와 막대그래프를 읽고 질문에 답해요.',   grade:'2~4학년', area:'자료와 가능성', icon:'📊', color:'#FFF3C4', date:'2026-10-09', file:'games/egg-graph.html' },
  { title:'줄다리기 연산 대결',    desc:'문제를 맞힐 때마다 티라노들이 줄을 당겨요! 친구나 컴퓨터와 대결해요.', grade:'1~6학년', area:'수와 연산', icon:'🦖', image:'games/thumbs/tug-of-war.svg', color:'#DDF0FF', date:'2026-10-09', file:'games/tug-of-war.html' },
  { title:'풍선 활쏘기 연산 대결', desc:'문제의 답이 적힌 풍선을 활로 맞혀요! 혼자 기록 도전 또는 친구와 대결.', grade:'1~6학년', area:'수와 연산', icon:'🎈', image:'games/thumbs/balloon-archery.svg', color:'#DDF0FF', date:'2026-10-10', file:'games/balloon-archery.html' },
  { title:'티라노 징검다리',       desc:'더 큰 수(또는 더 작은 수)가 적힌 돌만 밟고 강을 건너요! 혼자 기록 도전 또는 친구와 대결.', grade:'1~4학년', area:'수와 연산', icon:'🪨', image:'games/thumbs/stepping-stones.svg', color:'#CDEBFF', date:'2026-10-18', file:'games/stepping-stones.html' },
  { title:'티라노 로켓 어림하기',   desc:'올림·버림·반올림한 수를 찾아 로켓을 발사해요! 혼자 기록 도전 또는 친구와 대결.', grade:'4~6학년', area:'수와 연산', icon:'🚀', image:'games/thumbs/rocket-rounding.svg', color:'#2B2F5C', date:'2026-10-18', file:'games/rocket-rounding.html' },
  { title:'티라노 코코넛 맞히기',   desc:'짝수·홀수·배수·약수… 조건에 맞는 수가 적힌 코코넛만 골라 맞혀요! 혼자 기록 도전 또는 친구와 대결.', grade:'1~5학년', area:'수와 연산', icon:'🥥', image:'games/thumbs/coconut-shy.svg', color:'#FFF1C9', date:'2026-10-18', file:'games/coconut-shy.html' },
  { title:'티라노 달리기 연산 대회', desc:'문제를 맞힐 때마다 티라노가 달려요! 컴퓨터 티라노와 경주하거나 친구와 대결하고, 🌐 온라인 대회로 반 전체가 각자 기기에서 같은 문제로 실시간 경주해요.', grade:'1~6학년', area:'수와 연산', icon:'🏃', image:'games/thumbs/tyrano-race.svg', color:'#E4F5D6', date:'2026-10-19', file:'games/tyrano-race.html' },
  { title:'티라노 분수 줄다리기',   desc:'분수 문제를 맞힐 때마다 줄을 당겨요! 분수 알아보기부터 분수의 덧셈·뺄셈까지, 컴퓨터나 친구와 대결해요.', grade:'3~4학년', area:'수와 연산', icon:'🪢', image:'games/thumbs/fraction-tug.svg', color:'#FFE3EA', date:'2026-10-20', file:'games/fraction-tug.html' },
  { title:'티라노 크기 비교 양궁',   desc:'두 수의 크기를 비교해 알맞은 기호(>, =, <) 과녁에 화살을 쏴요! 가운데에 맞힐수록 점수가 높아요.', grade:'1~4학년', area:'수와 연산', icon:'🏹', image:'games/thumbs/compare-archery.svg', color:'#DDF0FF', date:'2026-10-20', file:'games/compare-archery.html' },
  { title:'티라노 숫자 카드 로켓',   desc:'숫자 카드로 미션에 맞는 수(가장 큰 수, 가장 작은 짝수…)를 만들어 로켓을 달까지 쏘아 올려요!', grade:'1~4학년', area:'수와 연산', icon:'🚀', image:'games/thumbs/digit-rocket.svg', color:'#1F2552', date:'2026-10-20', file:'games/digit-rocket.html' },
  { title:'티라노 스케이트보드 어림하기 레이스', desc:'올림·버림·반올림한 수를 골라 스케이트보드를 달려요! 컴퓨터 티라노와 경주하거나 친구와 대결해요.', grade:'4~6학년', area:'수와 연산', icon:'🛹', image:'games/thumbs/rounding-skate.svg', color:'#DDF0FF', date:'2026-10-20', file:'games/rounding-skate.html' },
  { title:'곱셈 비행 레이스',       desc:'곱셈 문제의 정답이 적힌 문으로 비행기를 몰아 통과해요! 바다와 도시 하늘을 3D로 날며 혼자 기록 도전 또는 최대 3명이 한 화면에서 대결.', grade:'2~3학년', area:'수와 연산', icon:'✈️', image:'games/thumbs/multiply-race.svg', color:'#CDEBFF', date:'2026-10-29', file:'games/multiply-race.html' },
  { title:'자릿값 공장',            desc:'천·백·십·일 모형을 모아 화면에 나온 수를 만들어요! 숫자나 읽는 말을 보고 자릿값을 익혀요. 혼자 기록 도전 또는 최대 3명이 한 화면에서 대결.', grade:'1~3학년', area:'수와 연산', icon:'🏭', image:'games/thumbs/place-factory.svg', color:'#D5F3EE', date:'2026-10-29', file:'games/place-factory.html' },
  { title:'분수 몬스터 배틀',       desc:'분수 문제를 풀고 티라노 파이터의 필살기로 몬스터를 물리쳐요! 혼자 챔피언에 도전하거나 둘이 한 화면에서 대결해요.', grade:'3~6학년', area:'수와 연산', icon:'⚔️', image:'games/thumbs/fraction-battle.svg', color:'#DCE4FF', date:'2026-10-29', file:'games/fraction-battle.html' },
  { title:'세로셈 대결',            desc:'받아올림·받아내림이 있는 세로셈을 일의 자리부터 풀어요! 혼자 기록 도전 또는 최대 4명이 한 화면에서 먼저 맞히기 대결.', grade:'2~3학년', area:'수와 연산', icon:'✏️', image:'games/thumbs/column-duel.svg', color:'#DDF5EF', date:'2026-11-02', file:'games/column-duel.html' },
  { title:'수영장 분수 채우기',     desc:'수영장을 똑같이 나누고 분수만큼 물을 채워요! 밸브를 돌려 물이 차오르면 티라노가 풍덩~', grade:'3~4학년', area:'수와 연산', icon:'🏊', image:'games/thumbs/fraction-pool.svg', color:'#D6F0FF', date:'2026-11-02', file:'games/fraction-pool.html' },
  { title:'분수 그림 퍼즐',         desc:'분수와 같은 크기의 막대·수직선·원 카드를 찾아 숨은 야생화와 동물 그림을 완성해요!', grade:'3~4학년', area:'수와 연산', icon:'🧩', image:'games/thumbs/fraction-picture.svg', color:'#FFEBD6', date:'2026-11-02', file:'games/fraction-picture.html' },
  { title:'분수 페널티킥',          desc:'힘 게이지를 분수만큼 채우고 슛! 혼자 골인 도전 또는 두 팀으로 나눠 승부차기 대결.', grade:'3~4학년', area:'수와 연산', icon:'⚽', image:'games/thumbs/fraction-kick.svg', color:'#DDF5E0', date:'2026-11-02', file:'games/fraction-kick.html' },
  { title:'숫자 비행단',            desc:'홀수·짝수·배수 규칙에 맞는 숫자는 피하고 나머지 적기는 격파해요! 조종사를 골라 출격하는 슈팅 게임.', grade:'3~5학년', area:'수와 연산', icon:'✈️', image:'games/thumbs/number-squadron.svg', color:'#14303F', date:'2026-11-02', file:'games/number-squadron.html' },
  { title:'자릿값 낚시',            desc:'수를 자릿값으로 가르는 물고기를 낚아요! 95라면 90과 5. 헷갈리는 물고기는 놓아주고 바구니를 채워요. 혼자 또는 최대 4명이 함께.', grade:'1~3학년', area:'수와 연산', icon:'🎣', image:'games/thumbs/place-fishing.svg', color:'#D6EEFF', date:'2026-11-08', file:'games/place-fishing.html' },
  { title:'티라노 사다리 게임',      desc:'주사위 3개를 던져 나온 수를 더한 만큼 앞으로! 사다리는 올라가고 터널은 내려가요. 판 크기 100~1000칸, 카드 아이템, 컴퓨터 티라노와 함께 4마리가 달려요.', grade:'1~3학년', area:'수와 연산', icon:'🪜', image:'games/thumbs/ladder.svg', color:'#FFF1D6', date:'2026-11-08', file:'games/ladder.html' },
  { title:'티라노 캐슬 디펜스',      desc:'몬스터가 티라노 성으로 다가와요! 모두 동시에 문제를 풀어 성을 지켜요. 맞힐수록 내 티라노의 불꽃이 더 강해지는 협동 게임.', grade:'1~6학년', area:'수와 연산', icon:'🏰', image:'games/thumbs/castle-defense.svg', color:'#E6E0FF', date:'2026-11-14', file:'games/castle-defense.html' },
  { title:'티라노 화물선',          desc:'부두의 상자를 배에 실어 목표 무게와 딱 맞추면 ⚓ 출항! 먼저 출항한 팀이 이기는 덧셈 팀 대결.', grade:'1~4학년', area:'수와 연산', icon:'🚢', image:'games/thumbs/cargo-ship.svg', color:'#D6EEFF', date:'2026-11-14', file:'games/cargo-ship.html' },
  { title:'티라노 알 줄 세우기',     desc:'숫자가 적힌 공룡알을 작은 수(또는 큰 수) 순서로 줄 세워요. 먼저 바르게 세우면 아기 티라노가 태어나요! 최대 4명 대결.', grade:'1~4학년', area:'수와 연산', icon:'🥚', image:'games/thumbs/egg-order.svg', color:'#FFF1D6', date:'2026-11-14', file:'games/egg-order.html' },
  { title:'티라노 홀짝 금고',        desc:'카드의 식을 계산해 답이 홀수(또는 짝수)인 카드 번호로 금고 비밀번호를 맞혀요. 금고가 열리면 금화와 아기 티라노가!', grade:'2~5학년', area:'수와 연산', icon:'🔐', image:'games/thumbs/odd-even-vault.svg', color:'#FFE9C7', date:'2026-11-14', file:'games/odd-even-vault.html' },
  { title:'티라노 도형 버블',        desc:'티라노가 쏜 도형 버블을 같은 도형 옆에 붙여 3개 이상이면 팡! 평면도형·삼각형·사각형·입체도형 이름을 익혀요. 1~4명이 함께.', grade:'2~6학년', area:'도형과 측정', icon:'🔷', image:'games/thumbs/shape-bubble.svg', color:'#E6F0FF', date:'2026-11-21', file:'games/shape-bubble.html' },
  { title:'티라노 점 잇기',          desc:'숫자 순서대로 점을 이으면 그림이 나타나요! 뛰어 세기·거꾸로 세기·구구단·계산 식으로도 도전해요.', grade:'1~3학년', area:'수와 연산', icon:'✏️', image:'games/thumbs/dots.svg', color:'#FFF3D6', date:'2026-11-21', file:'games/dots.html' },
  { title:'티라노 도형 등반대', desc:'도형 주사위를 굴려 100칸 계단을 올라요. 초록 칸은 도형 퀴즈, 파란 칸은 사다리 미션, 빨간 칸은 미끄럼틀 함정! 사각형·다각형·각도·대칭·넓이 문제로 정상까지.', grade:'4~5학년', area:'도형과 측정', icon:'🧗', image:'games/thumbs/shape-climb.svg', color:'#E4F5D6', date:'2026-12-06', file:'games/shape-climb.html' },
  { title:'티라노 런', desc:'달리며 답이 적힌 풍선에 닿아요! 바위는 점프, 익룡은 숙여서 피하고, 친구 공룡과 아이템도 모아요. 1~6학년 연산 문제로 공룡 섬 10곳을 여행해요.', grade:'1~6학년', area:'수와 연산', icon:'🏃', image:'games/thumbs/tyrano-run.svg', color:'#FFE7CC', date:'2026-12-06', file:'games/tyrano-run.html' },
  { title:'티라노 규칙 슛', desc:'전광판의 수 배열에서 규칙을 찾아 알맞은 숫자 공을 골대로 슛! 빈칸 채우기·틀린 수 찾기·같은 규칙 찾기로 1~4명이 겨뤄요.', grade:'2~4학년', area:'변화와 관계', icon:'🏀', image:'games/thumbs/rule-shoot.svg', color:'#DDF0FF', date:'2026-12-09', file:'games/rule-shoot.html' },
  { title:'티라노 레이싱', desc:'문제를 맞히면 부릉부릉 가속! 덧셈·뺄셈·곱셈·나눗셈을 풀어 공룡 자동차로 결승선까지 달려요. ? 상자 아이템과 터보도 있어요.', grade:'1~4학년', area:'수와 연산', icon:'🏎️', image:'games/thumbs/kart-racing.svg', color:'#FFE7CC', date:'2026-12-09', file:'games/kart-racing.html' },
  { title:'티라노 시계 대작전', desc:'시계 바늘을 읽고 낮인지 밤인지 살펴 알맞은 시각을 골라요. 오전·오후와 24시간 표기, 헷갈리는 함정 보기까지!', grade:'2~4학년', area:'도형과 측정', icon:'⏰', image:'games/thumbs/clock-mission.svg', color:'#EFE5FF', date:'2026-12-09', file:'games/clock-mission.html' },
  { title:'티라노 열기구 대작전', desc:'열기구에 적힌 수를 작은 수부터 또는 큰 수부터 바르게 줄 세우면 하늘로 슝~! 한 자리부터 여섯 자리 수와 소수까지 비교해요.', grade:'1~6학년', area:'수와 연산', icon:'🎈', image:'games/thumbs/balloon-order.svg', color:'#E4F5D6', date:'2026-12-09', file:'games/balloon-order.html' },
  { title:'티라노 보수 방울', desc:'티라노가 든 수와 더해 5·10·20·100이 되는 짝꿍 수를 찾아 떠오르는 방울을 팡! 10칸 틀로 빈칸을 세어 보며 1~4명이 겨뤄요.', grade:'1~3학년', area:'수와 연산', icon:'🫧', image:'games/thumbs/bosu-bubble.svg', color:'#DDF0FF', date:'2026-12-15', file:'games/bosu-bubble.html' },
  { title:'티라노 숫자 탐험대', desc:'뒤죽박죽 숫자판에서 1부터 차례로, 거꾸로, 짝수·홀수만 골라 빨리 찾아 콕! 네모 칸·조각 퍼즐·동그라미 과녁 판에서 1~4명이 겨루거나 혼자 최고 기록에 도전해요.', grade:'1~3학년', area:'수와 연산', icon:'🔍', image:'games/thumbs/number-hunt.svg', color:'#E4F5D6', date:'2026-12-26', file:'games/number-hunt.html' },
  { title:'티라노 땅 나누기', desc:'숫자가 땅의 넓이예요. 쓱 끌어서 가로 × 세로가 그 숫자인 직사각형·정사각형 땅으로 빈칸 없이 나눠요. 1~4명 대결이나 컴퓨터 티라노와 겨뤄요.', grade:'3~5학년', area:'도형과 측정', icon:'🏡', image:'games/thumbs/land-split.svg', color:'#FFE7CC', date:'2026-12-26', file:'games/land-split.html' }
];

/* ---------------------------------------------------------
   🧩 티라노 퍼즐존 — 게임 카드와 같은 방법으로 써요 (새 퍼즐은 맨 아래에 추가)
   area : 퍼즐 분류 — '수 퍼즐' / '전략 퍼즐' / '논리 퍼즐' / '도형 퍼즐'
   file : puzzles 폴더 안 HTML 경로
   --------------------------------------------------------- */
/* =========================================================
   🧰 수학 도구존 — 수업 시간에 쓰는 수학 도구 (홈 3단계)
   file 을 넣으면 '▶ 시작하기', 비워 두면 '준비 중'으로 보여요.
   ========================================================= */
const TOOLS = [
  { title:'티라노 연산 문제지', desc:'학년·학기·단원·연산 단계를 고르면 교과서 순서에 맞는 연산 문제지와 정답지를 바로 만들어요. 가로셈·세로셈을 고르고, 한글(hwpx) 파일로 받거나 바로 인쇄해요.', grade:'1~6학년', area:'수와 연산', icon:'📝', color:'#FFF6D6', date:'2026-10-16', file:'tools/calc-worksheet.html' },
  { title:'수 모형',       desc:'천·백·십·일 모형을 놓고 묶고 풀며 자릿값과 받아올림을 보여 줘요.', grade:'1~3학년', area:'수와 연산',   icon:'🧊', color:'#DDF0FF', date:'2026-10-16', file:'tools/base-ten.html' },
  { title:'수직선',        desc:'눈금 간격을 바꿔 가며 자연수·분수·소수를 수직선에 나타내요.',       grade:'1~6학년', area:'수와 연산',   icon:'📏', color:'#FFE7CC', date:'2026-10-16', file:'tools/number-line.html' },
  { title:'분수 막대',     desc:'막대를 똑같이 나누고 겹쳐 보며 분수의 크기를 비교해요.',             grade:'3~6학년', area:'수와 연산',   icon:'🍫', color:'#FFE3EA', date:'2026-10-16', file:'tools/fraction-bars.html' },
  { title:'곱셈 배열판',   desc:'가로·세로 칸 수를 정해 곱셈과 나눗셈을 배열로 보여 줘요.',           grade:'2~4학년', area:'수와 연산',   icon:'🔢', color:'#FFF3C4', date:'2026-10-16', file:'tools/array.html' },
  { title:'모형 시계',     desc:'시곗바늘을 돌리며 시각과 걸린 시간을 함께 알아봐요.',               grade:'1~3학년', area:'도형과 측정', icon:'⏰', color:'#DDF0FF', date:'2026-10-16', file:'tools/clock.html' },
  { title:'각도기와 자',   desc:'화면 위 각도기와 자로 각과 길이를 직접 재어 봐요.',                 grade:'2~4학년', area:'도형과 측정', icon:'📐', color:'#E4F5D6', date:'2026-10-16', file:'tools/protractor.html' },
  { title:'스트링 아트', desc:'원·다각형·하트·별 둘레의 핀에 실을 한 줄씩 걸어 곡선처럼 보이는 무늬를 만들어요. 핀 수와 도안을 바꾸고, 도안을 A4로 출력할 수도 있어요.', grade:'3~6학년', area:'도형과 측정', icon:'🧵', color:'#EFE5FF', date:'2026-10-16', file:'tools/string-art.html' },
  { title:'기하판',        desc:'못에 고무줄을 걸어 여러 가지 도형을 만들고 넓이를 세어 봐요.',       grade:'2~6학년', area:'도형과 측정', icon:'🔷', color:'#EFE6FF', date:'2026-10-16', file:'tools/geoboard.html' },
  { title:'쌓기나무',      desc:'쌓기나무를 쌓고 위·앞·옆에서 본 모양을 알아봐요.',                  grade:'2~6학년', area:'도형과 측정', icon:'🧱', color:'#F3E6D3', date:'2026-10-16', file:'tools/cubes.html' },
  { title:'그래프 만들기', desc:'자료를 넣으면 그림그래프·막대그래프·꺾은선그래프·띠그래프·원그래프로 바꿔 줘요.',      grade:'2~6학년', area:'자료와 가능성', icon:'📊', color:'#FFF3C4', date:'2026-10-16', file:'tools/graph-maker.html' },
  { title:'주사위와 회전판', desc:'주사위를 던지고 회전판을 돌려 일이 일어날 가능성을 알아봐요.',     grade:'5~6학년', area:'자료와 가능성', icon:'🎲', color:'#FFE3EA', date:'2026-10-16', file:'tools/chance.html' },
  { title:'분수 도구', pin:3, desc:'분수 막대와 분수 원을 꺼내 색칠하고, 겹치고, 비교 자로 재며 분수의 크기와 계산을 함께 알아봐요. 수업 활동도 바로 꺼낼 수 있어요.', grade:'3~6학년', area:'수와 연산', icon:'🥧', color:'#FFE3EA', date:'2026-10-21', file:'tools/fraction-tools.html' },
  { title:'2D 기하 도구', pin:1, desc:'모눈 위에 점·선·도형을 그리고, 각도기·자·컴퍼스로 재고, 넓이를 자르고 붙여 봐요. 주사위·모래시계 같은 수업 도구도 함께 있어요.', grade:'1~6학년', area:'도형과 측정', icon:'🔺', color:'#E4F5D6', date:'2026-10-25', file:'tools/geometry-2d.html' },
  { title:'3D 기하 도구', pin:2, desc:'정육면체·각기둥·원기둥 같은 입체도형을 돌려 보고, 쌓기나무를 쌓고, 전개도와 단면·겨냥도·부피까지 살펴봐요.', grade:'3~6학년', area:'도형과 측정', icon:'🧊', color:'#FFE7CC', date:'2026-12-06', file:'tools/geometry-3d.html' },
  { title:'소수 도구', pin:4, desc:'모눈판과 소수 막대로 0.1, 0.01을 색칠하고 수직선에 나타내며 소수의 크기 비교와 덧셈·뺄셈을 함께 알아봐요.', grade:'3~6학년', area:'수와 연산', icon:'🔟', color:'#DDF0FF', date:'2026-11-08', file:'tools/decimal-tools.html' },
  { title:'대칭 도구', pin:5, desc:'세로·가로 거울의 선대칭과 반 바퀴 돌린 점대칭을 칸이나 펜으로 자유롭게 그려 봐요. 반쪽 그림을 완성하는 거울 퍼즐도 들어 있어요.', grade:'3~6학년', area:'도형과 측정', icon:'🪞', color:'#EFE6FF', date:'2026-11-22', file:'tools/mirror-draw.html' },
  { title:'주산 교실', pin:6, desc:'화면 속 주판의 알을 올리고 내리며 수를 놓고 읽어요. 손가락 안내와 함께 덧셈·뺄셈, 연습문제, 플래시 문제지까지 풀어 봐요.', grade:'1~4학년', area:'수와 연산', icon:'🧮', color:'#F3E6D3', date:'2026-11-27', file:'tools/jusan.html' },
  { title:'주산 문제 생성기', pin:7, desc:'덧셈·가감산·곱셈·나눗셈 주산 문제를 자릿수와 개수를 골라 바로 만들어요. 문제지로 바로 풀거나 플래시 암산으로 연습해요.', grade:'1~6학년', area:'수와 연산', icon:'📝', color:'#E9F6DA', date:'2026-12-20', file:'tools/jusan-maker.html' },
  { title:'십배열판', desc:'십배열판·오배열판에 양면 바둑돌을 놓고 뒤집고 X 표시하며 10 만들기, 10을 이용한 덧셈과 뺄셈 식을 눈으로 확인해요.', grade:'1~2학년', area:'수와 연산', icon:'🔟', color:'#FFE7CC', date:'2026-12-21', file:'tools/ten-frame.html' },
  { title:'수배열표', desc:'1~100 수배열표와 뛰어 세기 표를 만들고 칸 칠하기·동그라미·가리기로 수의 규칙을 찾아요. 규칙으로 한 번에 칠할 수도 있어요.', grade:'1~4학년', area:'변화와 관계', icon:'💯', color:'#E4F5D6', date:'2026-12-21', file:'tools/number-chart.html' },
  { title:'자리값 카드', desc:'1·10·100·1000 카드를 겹쳐 300+40+5=345처럼 수를 만들고, 자리값 판에 수 카드를 놓아 큰 수의 자리와 크기를 비교해요.', grade:'1~4학년', area:'수와 연산', icon:'🃏', color:'#DDF0FF', date:'2026-12-21', file:'tools/place-value-cards.html' },
  { title:'빙고', desc:'숫자나 낱말로 빙고판을 만들고, 번호를 뽑아 표시하며 반 친구들과 함께 빙고 놀이를 해요.', grade:'1~6학년', area:'수와 연산', icon:'🎱', color:'#FFF3C4', date:'2026-10-25', file:'tools/bingo.html' }
];

const PUZZLES = [
  { title:'티라노 스도쿠', desc:'가로·세로·상자에 같은 숫자가 겹치지 않게 빈칸을 채워요. 4×4부터 9×9까지!', grade:'1~6학년', area:'수 퍼즐',   icon:'🔢', image:'puzzles/thumbs/sudoku.svg', color:'#EFE6FF', date:'2026-10-09', file:'puzzles/sudoku.html' },
  { title:'티라노 오목',   desc:'공룡 알 5개를 먼저 한 줄로 이으면 승리! 친구나 컴퓨터 티라노와 겨뤄요.',     grade:'1~6학년', area:'전략 퍼즐', icon:'🥚', image:'puzzles/thumbs/omok.svg',   color:'#F6E3C0', date:'2026-10-09', file:'puzzles/omok.html' },
  { title:'티라노 블록 쌓기', desc:'떨어지는 블록을 돌리고 옮겨서 가로줄을 꽉 채워 없애요! 공간 감각이 쑥쑥.', grade:'1~6학년', area:'도형 퍼즐', icon:'🧱', image:'puzzles/thumbs/block-stack.svg',   color:'#E6EEFB', date:'2026-10-10', file:'puzzles/block-stack.html' },
  { title:'티라노 그림 로직',  desc:'줄마다 적힌 숫자 단서로 칸을 칠하면 숨은 공룡 그림이 나타나요!',          grade:'2~6학년', area:'논리 퍼즐', icon:'🖼️', image:'puzzles/thumbs/picture-logic.svg', color:'#F3ECFF', date:'2026-10-10', file:'puzzles/picture-logic.html' },
  { title:'티라노 지뢰 찾기',  desc:'숫자 단서로 잔디 밑에 숨은 화산을 피해 안전한 칸을 모두 열어요.',          grade:'3~6학년', area:'논리 퍼즐', icon:'🌋', image:'puzzles/thumbs/minesweeper.svg',  color:'#E4F5D6', date:'2026-10-10', file:'puzzles/minesweeper.html' },
  { title:'티라노 픽셀 아트',  desc:'네모 칸을 칠해 나만의 픽셀 그림을 만들어요. 대칭 그리기와 그림 저장도 돼요!', grade:'1~6학년', area:'도형 퍼즐', icon:'🎨', image:'puzzles/thumbs/pixel-art.svg',     color:'#FFF3C4', date:'2026-10-10', file:'puzzles/pixel-art.html' },
  { title:'티라노 사무라이 스도쿠', desc:'9×9 스도쿠 판 5개가 겹쳐 있어요! 겹친 상자는 두 판의 규칙을 모두 지켜야 하는 최강 도전.', grade:'3~6학년', area:'수 퍼즐', icon:'🏯', image:'puzzles/thumbs/samurai-sudoku.svg', color:'#EFE6FF', date:'2026-10-11', file:'puzzles/samurai-sudoku.html' },
  { title:'티라노 슬라이딩 퍼즐', desc:'빈칸으로 조각을 밀어 숫자 순서나 공룡·우주·바다 그림을 완성해요. 내 사진으로도 할 수 있어요!', grade:'1~6학년', area:'논리 퍼즐', icon:'🧩', image:'puzzles/thumbs/sliding.svg', color:'#EFE6FF', date:'2026-10-11', file:'puzzles/sliding.html' },
  { title:'티라노 타일 매칭', desc:'1층·2층으로 쌓인 타일에서 같은 짝 3개를 모아 없애요. 과일·동물부터 연산·수 세기·도형까지!', grade:'1~4학년', area:'수 퍼즐', icon:'🀄', image:'puzzles/thumbs/tile-match.svg', color:'#EFE6FF', date:'2026-10-12', file:'puzzles/tile-match.html' },
  { title:'티라노 크로스 매스', desc:'빈칸에 숫자 화석을 놓아 가로식과 세로식을 모두 맞혀요! 덧셈·뺄셈부터 혼합 계산까지 4단계.', grade:'1~6학년', area:'수 퍼즐', icon:'➕', image:'puzzles/thumbs/crossmath.svg', color:'#FFE7CC', date:'2026-10-12', file:'puzzles/crossmath.html' },
  { title:'티라노 2048', desc:'판을 밀어 같은 수끼리 합쳐요! 2, 4, 8, 16… 두 배씩 커지는 수로 2048에 도전해요.', grade:'1~6학년', area:'수 퍼즐', icon:'🔢', image:'puzzles/thumbs/2048.svg', color:'#FFF1C9', date:'2026-10-17', file:'puzzles/2048.html' },
  { title:'티라노 드랍더넘버', desc:'숫자 블록을 떨어뜨려 같은 수끼리 합쳐요! 연달아 합치면 콤보 점수가 쑥쑥.', grade:'1~6학년', area:'수 퍼즐', icon:'⬇️', image:'puzzles/thumbs/drop-number.svg', color:'#DDF0FF', date:'2026-10-17', file:'puzzles/drop-number.html' },
  { title:'티라노 켄켄', desc:'줄마다 같은 수 없이, 묶음 칸의 계산 결과를 맞춰 칸을 채워요. 3×3부터 7×7까지.', grade:'2~6학년', area:'수 퍼즐', icon:'🧮', image:'puzzles/thumbs/kenken.svg', color:'#E4F5D6', date:'2026-10-17', file:'puzzles/kenken.html' },
  { title:'티라노 장기', desc:'친구와 둘이서, 또는 컴퓨터 티라노와 장기를 둬요. 외통수로 왕을 잡으면 승리!', grade:'3~6학년', area:'전략 퍼즐', icon:'🀄', image:'puzzles/thumbs/janggi.svg', color:'#F6E3C6', date:'2026-10-17', file:'puzzles/janggi.html' },
  { title:'티라노 체스', desc:'친구와 둘이서, 또는 컴퓨터 티라노와 체스를 둬요. 체크메이트로 킹을 잡으면 승리!', grade:'3~6학년', area:'전략 퍼즐', icon:'♟️', image:'puzzles/thumbs/chess.svg', color:'#EFE6FF', date:'2026-10-17', file:'puzzles/chess.html' },
  { title:'티라노 도형퍼즐', desc:'칠교판·패턴블록·펜토미노 등 여러 조각으로 그림자 모양을 맞춰요! 돌리고 뒤집어 작품을 완성해요.', grade:'1~6학년', area:'도형 퍼즐', icon:'🧩', image:'puzzles/thumbs/shape-puzzle.svg', color:'#EFE6FF', date:'2026-10-25', file:'puzzles/shape-puzzle.html' },
  { title:'티라노 10 만들기', desc:'같은 숫자나 더해서 10이 되는 짝을 찾아 지워요! 이어진 숫자만 지울 수 있고, 한 줄을 다 지우면 줄이 사라져요.', grade:'1~3학년', area:'수 퍼즐', icon:'🔟', image:'puzzles/thumbs/make-ten.svg', color:'#DDF0FF', date:'2026-11-14', file:'puzzles/make-ten.html' },
  { title:'티라노 블록 퍼즐', desc:'블록을 끌어다 놓아 가로줄·세로줄·3×3 칸을 꽉 채우면 사라져요! 모양 채우기 스테이지도 있어요.', grade:'1~6학년', area:'도형 퍼즐', icon:'🧱', image:'puzzles/thumbs/block-puzzle.svg', color:'#FFE6EC', date:'2026-11-14', file:'puzzles/block-puzzle.html' },
  { title:'티라노 보도블록 퍼즐', desc:'수레의 보도블록을 모래 바닥에 빈칸 없이 깔아 그림을 완성해요. 블록은 돌릴 수 없으니 자리를 잘 생각해요!', grade:'1~6학년', area:'도형 퍼즐', icon:'🧱', image:'puzzles/thumbs/paver-puzzle.svg', color:'#F6E3C6', date:'2026-11-14', file:'puzzles/paver-puzzle.html' },
  { title:'티라노 틱택토', desc:'✖와 ⭕를 번갈아 놓아 한 줄을 먼저 만들면 이겨요! 3×3부터 큰 판까지, 컴퓨터 티라노나 친구와 대결해요.', grade:'1~6학년', area:'전략 퍼즐', icon:'⭕', image:'puzzles/thumbs/tictactoe.svg', color:'#E4F5D6', date:'2026-11-14', file:'puzzles/tictactoe.html' },
  { title:'티라노 버블 팡', desc:'방울을 쏘아 같은 색 3개 이상을 붙이면 팡! 매달린 곳이 끊긴 방울은 우수수 떨어져 점수가 두 배. 혼자 기록 도전 또는 최대 4명.', grade:'1~6학년', area:'논리 퍼즐', icon:'🫧', image:'puzzles/thumbs/bubble.svg', color:'#DDF0FF', date:'2026-11-21', file:'puzzles/bubble.html' },
  { title:'티라노 보석 대결', desc:'떨어지는 보석을 쌓다가 같은 색 폭탄 구슬로 한꺼번에 팡! 많이 터뜨릴수록 상대 판에 숫자 보석이 쏟아지는 대결 퍼즐.', grade:'2~6학년', area:'전략 퍼즐', icon:'💎', image:'puzzles/thumbs/gem-battle.svg', color:'#EFE6FF', date:'2026-11-21', file:'puzzles/gem-battle.html' },
  { title:'티라노 세균전', desc:'옆 칸은 복제, 두 칸 떨어진 곳은 점프! 도착한 곳 둘레의 상대 세균을 감염시켜 판을 차지해요. 스테이지·컴퓨터·친구 대결.', grade:'2~6학년', area:'전략 퍼즐', icon:'🦠', image:'puzzles/thumbs/germ-war.svg', color:'#E4F5D6', date:'2026-11-21', file:'puzzles/germ-war.html' },
  { title:'티라노 젤리 팡', desc:'같은 색 젤리 4개가 이어지면 팡! 연쇄가 길수록 상대 판에 방해 젤리가 우르르 쏟아지는 대결 퍼즐.', grade:'1~6학년', area:'전략 퍼즐', icon:'🍬', image:'puzzles/thumbs/jelly-pang.svg', color:'#FFE6EC', date:'2026-11-21', file:'puzzles/jelly-pang.html' },
  { title:'티라노 마지막 사과', desc:'둘이 번갈아 사과를 1~3개씩 가져가요. 마지막 사과를 가져가면 승리! 늘 이기는 비밀 숫자를 찾아 컴퓨터를 이겨 봐요.', grade:'2~6학년', area:'전략 퍼즐', icon:'🍎', image:'puzzles/thumbs/apple-nim.svg', color:'#FFE3EA', date:'2026-11-22', file:'puzzles/apple-nim.html' },
  { title:'티라노 숫자 슬라이드', desc:'판을 밀어 같은 수를 합치면 두 배! 두 배 수, 5단 두 배, 1/8 + 1/8 = 1/4 처럼 분수를 합쳐 1을 만드는 모드까지.', grade:'2~6학년', area:'수 퍼즐', icon:'🔢', image:'puzzles/thumbs/number-slide.svg', color:'#FFE7CC', date:'2026-11-22', file:'puzzles/number-slide.html' },
  { title:'티라노 계산 십자말', desc:'숫자 카드를 빈칸에 놓아 가로·세로 식이 모두 맞게 채워요. 덧셈·뺄셈·곱셈·나눗셈을 골라 연습해요.', grade:'1~6학년', area:'수 퍼즐', icon:'➕', image:'puzzles/thumbs/math-crossword.svg', color:'#E4F5D6', date:'2026-11-22', file:'puzzles/math-crossword.html' },
  { title:'티라노 넘버 링크', desc:'같은 숫자끼리 선으로 이어요. 선은 겹치면 안 되고 판의 모든 칸을 채워야 완성! 5×5부터 9×9까지.', grade:'1~6학년', area:'논리 퍼즐', icon:'🔗', image:'puzzles/thumbs/number-link.svg', color:'#FFF3C4', date:'2026-11-22', file:'puzzles/number-link.html' },
  { title:'티라노 쌓기나무', desc:'그림과 똑같이 쌓고, 앞·옆·위에서 본 모양을 보고 쌓고, 쌓기나무 개수도 세어 봐요. 입체 모양이 바로 보여요.', grade:'3~6학년', area:'도형 퍼즐', icon:'🧱', image:'puzzles/thumbs/stack-blocks.svg', color:'#F3E6D3', date:'2026-11-22', file:'puzzles/stack-blocks.html' },
  { title:'티라노 얼음 미끄럼', desc:'한 번 미끄러지면 바위에 부딪힐 때까지 멈추지 않아요! 가장 적게 움직여 이글루까지 가는 길을 찾아요.', grade:'1~6학년', area:'논리 퍼즐', icon:'⛸️', image:'puzzles/thumbs/ice-slide.svg', color:'#DDF0FF', date:'2026-11-22', file:'puzzles/ice-slide.html' },
  { title:'티라노 그림 퍼즐', desc:'가로·세로·상자에 같은 그림이 한 번씩만! 과일·동물·탈것·간식 그림으로 즐기는 4×4~9×9 그림 스도쿠.', grade:'1~6학년', area:'논리 퍼즐', icon:'🧩', image:'puzzles/thumbs/picture-puzzle.svg', color:'#EFE6FF', date:'2026-11-22', file:'puzzles/picture-puzzle.html' },
  { title:'티라노 윷놀이', desc:'윷을 던져 도·개·걸·윷·모만큼 말을 옮겨요. 상대 말을 잡거나 윷·모가 나오면 한 번 더! 2~4팀이 함께하고 윷 확률 기록판도 볼 수 있어요.', grade:'1~6학년', area:'전략 퍼즐', icon:'🎲', image:'puzzles/thumbs/yut.svg', color:'#FFE7CC', date:'2026-11-27', file:'puzzles/yut.html' },
  { title:'티라노 마방진', desc:'가로·세로·대각선의 합이 모두 같아지도록 빈칸에 수 카드를 놓아요. 3×3부터 9×9까지! 2×2는 왜 안 되는지도 알아봐요.', grade:'3~6학년', area:'수 퍼즐', icon:'✨', image:'puzzles/thumbs/magic-square.svg', color:'#EFE6FF', date:'2026-12-06', file:'puzzles/magic-square.html' },
  { title:'티라노 지수귀문도', desc:'조선의 수학자 최석정이 남긴 육각 마방진! 거북 등 육각형마다 꼭짓점 6개의 합이 같아지게 수를 놓아요. 육각형 2개부터 9개·합 93까지 도전해요.', grade:'3~6학년', area:'수 퍼즐', icon:'🐢', image:'puzzles/thumbs/hex-magic.svg', color:'#E4F5D6', date:'2026-12-06', file:'puzzles/hex-magic.html' },
  { title:'티라노 크리스마스 트리', desc:'아래 두 장식을 더하면 바로 위 장식! 빈 장식에 알맞은 수를 넣어 트리를 완성해요. 크리스마스 달력으로 12월 1일부터 25일까지 매일 선물을 모아요.', grade:'1~4학년', area:'수 퍼즐', icon:'🎄', image:'puzzles/thumbs/xmas-tree.svg', color:'#FFE3E3', date:'2026-12-06', file:'puzzles/xmas-tree.html' },
  { title:'티라노 색 잇기', desc:'빨강은 위↕아래, 하양은 왼쪽↔오른쪽! 같은 색 점 두 개를 다리로 이어 끝에서 끝까지 먼저 이어요. 내 다리로 상대 점을 빙 둘러싸도 승리!', grade:'1~6학년', area:'전략 퍼즐', icon:'🌉', image:'puzzles/thumbs/color-bridge.svg', color:'#FFE3E3', date:'2026-12-14', file:'puzzles/color-bridge.html' },
  { title:'티라노 자석 튕기기', desc:'퍼크를 끌었다 놓아 과녁 자석에 착! 하양 1·파랑 2·노랑 3·빨강 4점을 더해 상대와 비교하고, 점수 차만큼 줄다리기 말이 움직여요.', grade:'1~6학년', area:'수 퍼즐', icon:'🎯', image:'puzzles/thumbs/magnet-flick.svg', color:'#E3E6EC', date:'2026-12-14', file:'puzzles/magnet-flick.html' },
  { title:'티라노 자리 바꾸기', desc:'선을 따라 말을 한 칸씩 옮겨 상대가 처음 있던 자리를 먼저 모두 채워요. 좁은 길에서 비켜 주기와 길 막기가 중요해요. 2개~6개 판!', grade:'1~6학년', area:'전략 퍼즐', icon:'🔄', image:'puzzles/thumbs/swap-places.svg', color:'#F6E7C8', date:'2026-12-14', file:'puzzles/swap-places.html' },
  { title:'티라노 길 막기', desc:'말을 한 칸 옮기거나 벽을 세워 상대 길을 막아요. 상대 쪽 맨 끝 줄에 먼저 닿으면 승리! 단, 길을 완전히 막을 수는 없어요.', grade:'2~6학년', area:'전략 퍼즐', icon:'🚧', image:'puzzles/thumbs/path-block.svg', color:'#E4E9FF', date:'2026-12-14', file:'puzzles/path-block.html' },
  { title:'티라노 바둑', desc:'따먹기 바둑으로 돌 따내기부터 배우고, 익숙해지면 진짜 바둑으로 집을 지어요. 9줄·13줄·19줄 판에서 티라노나 친구와 대결해요.', grade:'1~6학년', area:'전략 퍼즐', icon:'⚫', image:'puzzles/thumbs/baduk.svg', color:'#F3E6D3', date:'2026-12-14', file:'puzzles/baduk.html' },
  { title:'티라노 주사위 블록', desc:'주사위 7개를 굴려 A6·B2 같은 좌표에 막힘 칸을 만들고, 남은 29칸을 색깔 조각 9개로 빈틈없이 채워요. 어떤 주사위가 나와도 꼭 풀 수 있어요!', grade:'2~6학년', area:'도형 퍼즐', icon:'🎲', image:'puzzles/thumbs/dice-blocks.svg', color:'#DDF0FF', date:'2026-12-14', file:'puzzles/dice-blocks.html' },
  { title:'티라노 육각진', desc:'육각형 판에 1부터 19까지 한 번씩 놓아 15줄의 합을 모두 38로 맞춰요. 처음이라면 7칸 꽃 육각진부터! 세상에 하나뿐인 답을 찾아요.', grade:'3~6학년', area:'수 퍼즐', icon:'🔷', image:'puzzles/thumbs/hexjin.svg', color:'#FFE7CC', date:'2026-12-14', file:'puzzles/hexjin.html' },
  { title:'티라노 둥지 찾기', desc:'색깔 둥지마다, 가로줄·세로줄마다 아기 공룡이 딱 1마리! 공룡끼리는 바로 옆 8칸에 붙으면 안 돼요. 차근차근 따져서 모든 둥지를 채워요. 5×5~9×9.', grade:'2~6학년', area:'논리 퍼즐', icon:'🥚', image:'puzzles/thumbs/nest-puzzle.svg', color:'#F3E8FF', date:'2026-12-15', file:'puzzles/nest-puzzle.html' },
  { title:'티라노 사활 퍼즐', desc:'바둑의 죽고 사는 문제! 🎯 잡기는 백이 두 눈을 못 만들게 급소에 두고, 🛡 살기는 흑이 두 눈을 만들게 둬요. 컴퓨터가 끝까지 수읽기로 확인한 정답이 있는 문제 163개.', grade:'2~6학년', area:'전략 퍼즐', icon:'⚫', image:'puzzles/thumbs/tsumego.svg', color:'#F3E6D3', date:'2026-12-16', file:'puzzles/tsumego.html' },
  { title:'티라노 숫자야구', desc:'숫자와 자리가 맞으면 스트라이크, 숫자만 맞으면 볼! 힌트를 모아 티라노가 숨긴 세 자리·네 자리 수를 추리해요. 10단계 도전, 티라노와 대결, 친구와 대결.', grade:'3~6학년', area:'논리 퍼즐', icon:'⚾', image:'puzzles/thumbs/number-baseball.svg', color:'#DDF5E6', date:'2026-12-16', file:'puzzles/number-baseball.html' },
  { title:'티라노 아발론', desc:'육각형 판에서 구슬을 한 줄로 밀어 상대 구슬을 판 밖으로 떨어뜨려요. 내 구슬이 더 많은 쪽이 밀 수 있어요! 정한 개수를 먼저 밀어내면 승리!', grade:'2~6학년', area:'전략 퍼즐', icon:'⚪', image:'puzzles/thumbs/abalone.svg', color:'#E8ECF3', date:'2026-12-20', file:'puzzles/abalone.html' },
  { title:'티라노 패턴 큐브', desc:'하양·색·점·반쪽 세모 면이 있는 큐브 16개로 패턴 카드와 똑같은 모양을 먼저 만들어요. 티라노와 경주, 둘이서 대결, 혼자 시간 기록!', grade:'1~6학년', area:'도형 퍼즐', icon:'🧊', image:'puzzles/thumbs/pattern-cube.svg', color:'#F3E6FF', date:'2026-12-20', file:'puzzles/pattern-cube.html' },
  { title:'티라노 회전 퍼즐', desc:'네 칸씩 묶인 판을 톡 누르면 시계 방향으로 90° 돌아가요. 문제 카드와 똑같은 모양을 가장 적은 횟수로 만들어요. 미션 24개와 둘이서 대결!', grade:'1~6학년', area:'도형 퍼즐', icon:'🔄', image:'puzzles/thumbs/rotate-puzzle.svg', color:'#E1F5F0', date:'2026-12-20', file:'puzzles/rotate-puzzle.html' }
];
