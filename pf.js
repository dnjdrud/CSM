(() => {
'use strict';
const S = {
 menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
 x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 brief:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
 star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
 folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 play:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m10 8 6 4-6 4Z"/>',
 git:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
 mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 right:'<path d="m9 18 6-6-6-6"/>',
 phone:'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
 copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 ext:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${S[k] || ''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = s => document.querySelector(s);
const set = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; };
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
document.querySelectorAll('[data-ic]').forEach(e => { const c = e.className; e.outerHTML = ic(e.dataset.ic).replace('class="i"', `class="i ${c}"`); });

const CAREER = [
 {co:'에이테크솔루션', when:'2026.07 ~ 현재', role:'AI 서비스 개발 · IT 운영 (정보전략 · 정규직)', now:1, items:[
  'AI Officer 전사 Generative AI 플랫폼 재설계·고도화 리드 (약 554명, AI 서비스 7개 · FastAPI + LangGraph ReAct Agent · Milvus RAG)',
  'RAG: VLM 문서 파싱 → 문맥 청킹 → Milvus 하이브리드 검색, 권한 안의 문서만 검색, 처리된 고객센터 문의도 색인',
  'LLM 설계: 쓰기(메일·결재)는 확인 카드 후에만 실행, 실패를 완료라고 하면 응답 재생성, 사람별 대화 기억, store=False',
  'AI 품질 평가: 직원 관점 80문항을 운영 서버에서 자동 실행·LLM 채점, 3가지 표현으로 재확인 → 문항별 최종 결과 80/80 통과',
  'UI/UX: 사용자 앱·어드민 Apple 스타일 재설계, 설치형 앱(PWA)·웹 푸시, 비서 캐릭터 디자인, 이용안내 25쪽(KO/EN/TH)',
  '서버 점검을 월마감 운영 리포트로 자동화, 서버 정리 (디스크 91% → 48%, DB 14GB → 1.9GB, 컨테이너 34 → 29개)',
  '보안·권한 설계: SSO·2FA, 그룹웨어 비밀번호 검증 브릿지, 보안평가 대응 점검',
  '그룹웨어 연동 나만의 AI 비서: 메일·결재·일정을 말로 맡기면 Agent가 조회·결재 문서 작성·결재선 변경, 업무 비서 알림·예약 (바로 상신·메일 발송·휴대폰 승인/반려는 개발 완료, 테스트 전)',
  '사내 IT 고객센터 신규 오픈 · AI Officer 사이드 채팅·문의 자동 작성·문의 RAG',
  '구매마감 검증 AI Agent 개발, ERP 데이터 연동 (검증 응답 32.5초 → 1.3초)',
  '회의노트(STT)·설치형 앱(PWA)·웹 푸시 출시, VIEWCS 변경 감지·배포 자동화']},
 {co:'코코도르', when:'2026.03 ~ 2026.07', role:'데이터 분석 · 경영기획 (계약직)', items:[
  'Python 기반 국가별 판매 · 매출 · 재고 · 추이 · 광고 데이터 분석','아마존 국가별 통합 대시보드와 대만지사 BI 개발','PyQt5 기반 사내 데이터 분석 도구 개발']},
 {co:'에잇핀', when:'2025.11 ~ 2026.01', role:'스마트팩토리 MES 개발', items:[
  'React·DevExtreme 기반 품질검사 화면과 변경분 저장 기능 개발','Java·JAX-RS·MyBatis·MSSQL API 및 데이터 연동','품질 데이터 조인·키·타입 불일치 문제 해결']},
 {co:'ND · Neural Decode', when:'2025.07 ~ 2025.10', role:'AI·데이터 기반 웹 서비스 개발', items:[
  'Python·Java·Spring Boot·FastAPI 기반 API와 WebSocket 서버 개발','NLP 데이터 파이프라인과 AWS·Docker 배포 환경 구축']},
 {co:'아이앤씨테크놀로지', when:'2024.10 ~ 2024.12', role:'경영기획팀 · 총무·자산 관리', items:[
  '사옥·법인 차량과 유·무형 자산 관리','전산·비품 자산 전수조사와 관리대장 정비']},
 {co:'넛지헬스케어', when:'2024.05 ~ 2024.10', role:'경영지원팀 · 총무', items:[
  '특허·상표권 취득·관리','사옥·사업장과 법인 유·무형 자산 관리']}
];
const FOCUS = [
 ['AI Backend · LLM','Python, FastAPI, Agent 흐름, Rule Engine, LLM 응답 검증','구매 AI Agent, AI Officer'],
 ['ERP · Data','MSSQL/PostgreSQL, ERP 조회와 데이터 표준화, API','구매·재무 AI Agent'],
 ['Web Automation','Next.js, React, TypeScript, Prisma, 크롤링, 승인·알림','VIEWCS, 고객센터'],
 ['Infrastructure','Docker, Linux, 프록시·HTTPS, DB 전환, 운영 장애 대응','VIEWCS, AI Officer'],
 ['IT Security','접근권한, 감사로그, 보안평가 증빙과 개선과제','고객사 보안평가 대응']];
const DEC = [
 ['조회 성능 개선','구매마감 특정 Summary 조회를 SQL 날짜 조건과 DB 단계 필터링으로 32.5초에서 1.3초로 개선'],
 ['AI/규칙 분리','금액 계산과 업무 규칙은 Rule Engine, 설명 및 초안 생성은 LLM으로 역할 구분'],
 ['운영 가능한 시스템','VIEWCS의 크롤링 실패 격리·중복 방지·승인 및 배포 이력 추적'],
 ['AI 플랫폼 재설계','AI Officer에 부서·개인 권한 비상속 구조, 그룹웨어 SSO·2차 인증, 토큰 사용량 제한·모델/추론 설정을 더해 보안과 비용을 통제'],
 ['운영 자동화·정리','캡처로 만들던 서버 검사 보고서를 Prometheus·cAdvisor·Langfuse·OpenAI 비용을 모은 월마감 리포트로 자동화, 로그 97GB → 5.9GB 압축(해시 검증)·DB 캐시 적중률 78 → 86%, 모든 변경에 롤백 명령'],
 ['AI 쓰기 안전','그룹웨어 AI 비서는 읽기 도구(SELECT 전용, 허용 컬럼만)로 조회하고, 메일 발송·결재 같은 쓰기는 사용자가 확인 버튼을 누른 뒤에만 실행, 외부 AI 대화 저장 안 함(store=False)'],
 ['AI 품질 검증','직원 관점 80문항(7개 영역 + 업무 시나리오 4개)을 운영 서버에서 별도 프로세스로 자동 실행·LLM 채점(메일·상신·결재 저장 차단). 원인은 실제 데이터로 먼저 증명하고 고친 뒤 3가지 표현으로 재확인 → 문항별 최종 결과 80/80 통과'],
 ['UI/UX','사용자 앱·어드민을 Apple 스타일(한 가지 파랑, Pretendard, 다크 모드, 바텀시트·토스트)로 재설계, 시안을 먼저 보여 주고 승인된 것만 반영'],
 ['IT 통제','고객사 보안평가 항목의 담당 부서·개선사항·증빙 책임 정리']];
const P = [
 {g:'featured', ico:'🧠', name:'AI Officer 전사 Generative AI 플랫폼 재설계·고도화', kind:'Enterprise AI', when:'2026.07 – 현재', st:'운영·개선 중',
  short:'약 550명이 쓰는 전사 AI 플랫폼의 보안·권한·비용·사용성 한계를 재설계 (리드)',
  tech:['Python','FastAPI','LangGraph','Milvus','RAG','React','TypeScript','Docker'], demo:1,
  call:'약 550명이 쓰는 전사 Generative AI 플랫폼을 재설계·고도화한 프로젝트 (리드)',
  sec:[['프로젝트 개요',['본사·태국법인·관계사 약 550명이 사용하는 사내 AI 플랫폼(AI 서비스 7종, 한국어·영어·태국어)의 구조를 재설계하고, 보안·권한·비용 통제·사용성을 전면 고도화']],
   ['담당 범위',['FastAPI + LangGraph Tool-calling Agent, Milvus 하이브리드 검색 RAG(VLM 문서 파싱·문맥 청킹), Celery·Redis 문서 수집 파이프라인 기반 구조 재설계','부서별·개인별 권한 부여 기능과 권한 비상속 구조 설계, 보안·접근 통제 강화','그룹웨어 브릿지 기반 SSO 로그인, 2차 인증 로그인 개발','Excel·PPT·Word 파일 생성, 원본 형식을 보존한 문서 번역 기능 개발','토큰 사용량 수집·사용 제한, AI 모델 변경·추론 강도 설정 기능 개발','사용자 앱·어드민 Apple 스타일 재설계, 설치형 앱(PWA)·웹 푸시, 비서 캐릭터 직접 디자인','LLM 설계: 쓰기(메일·결재)는 확인 카드 후에만 실행, 실패를 완료라고 하면 응답 재생성, 사람별 대화 기억, store=False','AI 품질 평가: 직원 관점 80문항 자동 실행·LLM 채점, 3가지 표현으로 재확인 → 문항별 최종 결과 80/80 통과','나만의 AI 비서: 메일·결재·일정을 말로 맡기면 Agent가 조회하고 결재 문서 작성 (바로 상신·메일 발송·휴대폰 승인/반려는 개발 완료, 테스트 전)']]],
  kpi:[['~550명','사용자'],['7개','AI 서비스'],['80/80','품질 평가'],['91→48%','디스크']]},
 {g:'featured', ico:'🤖', name:'천안사업장 구매마감 AI Agent 개발', kind:'AI Agent', when:'2026.08 ~ 2026.10', st:'운영 중',
  short:'ERP 구매마감 데이터 검증과 반복 조회 개선 · ERP(MSSQL)·Rule Engine·LLM 분리',
  tech:['Python','FastAPI','MSSQL','PostgreSQL','OpenAI API','SQLAlchemy'],
  call:'ERP 실데이터와 결정론적 Rule Engine을 LLM Agent에 연결한 구매마감 업무자동화 프로젝트',
  sec:[['해결하려는 업무 문제',['ERP 입고자료 취합부터 업체별 통보, 회신 검증, 세금계산서 대사, 예외처리, 승인과 보고까지 수작업으로 이어지는 구매마감 절차를 하나의 업무 시스템으로 연결']],
   ['담당 범위',['ERP(MSSQL)의 입고·반품·거래처·품목·발주 데이터를 read-only로 연동','구매 데이터 표준화와 업체별 마감 Workflow 설계','ERP 자료·업체 회신 Excel·세금계산서 대사 및 예외 탐지 로직 구현','Decimal 기반 Rule Engine과 LLM의 책임 분리','업무 Intent 분류와 VendorFacts·MonthFacts 데이터 Gateway 구현','OpenAI API 기반 예외 원인 설명, 다음 작업 안내, 이메일·보고문구 초안 생성','업체명·업체코드·금액·사업자번호 마스킹','LLM 응답 검증 및 실패 시 Rule 기반 fallback 적용','낙관적 동시성 제어, RBAC, 감사로그, 파일 보안 및 자동화 테스트 구축']],
   ['검증된 결과',['실제 ERP 데이터 기준 <b>97개 업체, 약 5,138건, 약 140억 원 규모</b>의 입고 데이터 검증','입고 Summary 조회 <b>약 32.5초 → 1.3초</b>','업체 목록 조회 <b>60초 이상 → 1.1초</b>','SQL 날짜 범위 조건으로 DB 단계에서 데이터를 필터링하도록 개선']]],
  kpi:[['97개','거래처'],['~5,138건','검증'],['32.5→1.3초','Summary 조회'],['60→1.1초','업체 목록']]},
 {g:'featured', ico:'🗂️', name:'VIEWCS ERP 유지보수 이력관리·업무자동화', kind:'Enterprise Web', when:'2026.08 – 현재', st:'운영 중',
  short:'외부 게시판과 내부 승인·테스트·배포 이력의 단절을 하나의 운영 시스템으로',
  tech:['Next.js','React','TypeScript','Prisma','PostgreSQL','Docker','Nginx'],
  call:'외부 ERP 유지보수 게시판과 내부 승인·테스트·배포 절차를 연결한 실운영 Enterprise Web 시스템',
  sec:[['해결하려는 업무 문제',['외부 게시판만으로는 내부 승인문서, 테스트 담당자, 사용자 승인, 배포자와 변경 이력을 증빙하기 어려워, 중복 입력과 누락을 줄이고 감사에 필요한 이력을 한곳에서 관리하도록 처음부터 구축']],
   ['담당 범위',['게시판 자동 로그인과 세션 만료 재인증','문의·답변·상태·첨부파일 수집 및 변경 탐지, 신규 게시글 탐지와 미완료 게시글 재조회','해시 기반 첨부파일 중복 방지와 게시글별 수집 실패 격리','승인문서·긴급처리·테스트·사용자 승인·배포 Workflow 구현','역할별 권한, DB 세션 인증 및 감사 기록','SMTP 알림, 중복 발송 방지, 동시 실행 선점 및 실패 재시도','대시보드, 통합 검색, 필터·정렬·페이지네이션과 반응형 상세 화면, 인쇄용 감사 증빙 화면','Docker·Nginx·PostgreSQL 기반 배포·운영']],
   ['운영 적용',['실제 운영 데이터를 수집하고 업무 규칙에 따라 관리','기존 게시글 약 <b>200건</b>에 기존 건 승인 규칙을 적용','자동 수집과 내부 승인·테스트·배포 이력을 하나의 관리 체계로 통합']]],
  note:'서비스 자체에는 AI·LLM 기능이 없습니다. Claude Code와 Codex는 요구사항을 코드로 구현하고 테스트하는 개발 보조 도구로만 사용했습니다.'},
 {g:'featured', ico:'📊', name:'재무 AI Agent · AFN-main 업무자동화', kind:'AI Agent', when:'2026.09 ~ 2026.11', st:'개발·검증 중',
  short:'경비마감·매입부가세 대사·리스회계 모듈 분석 및 검증 체계 설계',
  tech:['업무설계','LLM Application'],
  call:'재무팀의 반복적인 마감·대사·회계 업무를 시스템화하기 위한 AI Agent 프로젝트. 구현 범위와 미완성 범위를 분리해 설명합니다.',
  sec:[['해결하려는 업무 문제',['경비마감·매입부가세 대사·리스회계 등 재무 프로세스가 여러 원본 파일과 시스템에 분산되어 있어 데이터 수집, 대사와 예외 검증을 체계화할 필요']],
   ['프로젝트 및 담당 기록',['기존 Finance AI Agent와 통합 기준 프로젝트 AFN-main을 비교하여 중복·누락 범위 확인','재무팀 모듈 요구사항을 상당부분 구현·부분구현·미구현으로 분류','모듈별 세부 개발 프롬프트, 검증 프롬프트 및 UI/UX 일관성 개선 지침 구성','원본 데이터 매칭, 그룹웨어 수집, ERP 연계, 리스 데이터 저장·변경회계 등을 후속 과제로 구분']],
   ['기능 상태',['상당부분 구현: 경비마감','부분구현: 매입부가세 대사, 리스회계','나머지 전용 업무 흐름: 구현 필요 항목으로 분류']]]},
 {g:'additional', ico:'💬', name:'사내 고객센터 신규 오픈 × AI Officer 연동', kind:'Enterprise AI', st:'운영 중',
  short:'AI Embedded Web Agent 및 사내 RAG 양방향 통합',
  tech:['업무설계','백엔드','RAG'],
  call:'업무용 고객센터 안에 Enterprise AI를 임베딩하고, 문의 응답 흐름과 사내 문서 RAG를 연결한 통합 프로젝트',
  sec:[['해결하려는 업무 문제',['고객센터의 문의 데이터와 사내 문서 지식이 분리되어 있어, 운영자는 AI가 문의를 분석해 답변 초안을 쓰게 하고, 사용자도 사내 지식을 검색할 수 있어야 했음']],
   ['목표 아키텍처',['고객센터의 문의·답변 흐름을 AI Officer 백엔드와 연결','AI Officer가 문의 맥락을 읽어 관련 문서 검색 및 답변 생성','고객센터 UI에 AI 채팅을 임베딩해 기존 RAG 기능 제공','사용자 권한·사내 문서 접근 범위를 존중하도록 API 경계 설계']],
   ['개발 내용',['내부 사용자 CS 문의 접수 플랫폼(사내 고객센터) 신규 오픈','고객센터 화면에 AI Officer 임베드 사이드 채팅','고객센터 문의글 AI 자동 작성','전체 문의글 RAG 등록 및 조회']]]},
 {g:'additional', ico:'🛡️', name:'고객사 보안평가 대응 · IT Security Compliance', kind:'Enterprise Web', when:'2026.10 ~ 2026.11', st:'완료',
  short:'계정·권한, 데이터 보호, 반출입, 감사 증빙 및 부서별 개선조치',
  tech:['업무설계','운영·유지보수'],
  call:'제조업 고객사 보안평가 대응 과정에서 사내 IT 통제 현황, 개선 필요사항, 담당 부서와 감사 증빙을 체계화한 실무 경험',
  sec:[['해결하려는 업무 문제',['평가 항목이 시스템·시설·인사·협력사 운영에 걸쳐 있어, 실제 통제 상태와 증빙 자료를 부서별로 정리할 필요']],
   ['참여 범위',['반출입 절차, 보호구역 관리, CCTV 등 물리적 보안 통제 점검','계정 및 접근권한, 데이터 보호, 백업, 보안점검 등 IT 통제 항목 분류','사고 대응과 협력사 보안교육 및 문서화 요구사항 검토','개선 필요사항을 부서별로 분리하고 자료 보완 요청, 책임 범위와 증빙 제출 내용 조율']],
   ['기술·운영 관점의 강점',['기술적 통제와 관리적 통제를 함께 이해','평가 질문을 실제 프로세스·정책·점검 항목으로 전환','IT 인프라 운영과 보안 감사 요구사항을 연결']]],
  note:'내부 문서·점수·감사 결과는 공개하지 않습니다.'},
 {g:'additional', ico:'🖥️', name:'AI Officer 운영 · 보안 (서버 점검 · 월마감 · 보안)', kind:'Operations', st:'운영 중',
  short:'운영 서버·컨테이너 29개 월마감 리포트 자동화, 서버 정리, 그룹웨어 비밀번호 검증 브릿지',
  tech:['Docker','Prometheus','cAdvisor','Langfuse','Nginx'],
  call:'캡처로 만들던 서버 점검을 월마감 운영 리포트로 자동화하고, 운영 서버를 정리하고, 외부 로그인 보안을 설계',
  sec:[['핵심 포인트',['운영 서버·컨테이너 29개 월마감 리포트 자동화 (Prometheus·cAdvisor·Langfuse·OpenAI 비용)','그룹웨어 비밀번호 검증 브릿지 (IP 허용·호출 제한·잠금·감사 로그)','모든 변경에 롤백 명령, 로그 압축은 해시로 검증']]],
  kpi:[['91→48%','디스크'],['14→1.9GB','DB'],['34→29개','컨테이너'],['97→5.9GB','로그'],['78→86%','DB 캐시 적중률']],
  note:'내부 시스템명은 일반화해 표기했습니다.'},
 {g:'additional', ico:'🗣️', name:'나만의 AI 비서 · 그룹웨어 업무 AI Agent', kind:'Enterprise AI', st:'개발·검증 중',
  short:'메일·결재·일정을 말로 맡기면 Agent가 조회하고 결재 문서 작성·결재선 변경', demo:1,
  tech:['LangGraph','FastAPI','React'],
  call:'메일·결재·일정을 말로 맡기면 Agent가 그룹웨어 읽기 도구로 조회하고 결재 문서를 작성하며, 반복 업무는 업무 비서가 알림·예약',
  sec:[['설계',['쓰기는 확인 버튼 후에만 실행','민감 양식·컬럼 제외, 외부 AI 대화 저장 안 함','로고 글자로 만든 비서 캐릭터, 비서마다 알림 여러 개']],
   ['상태',['바로 상신·메일 발송·휴대폰 승인/반려는 개발 완료, 테스트 전']]]},
 {g:'semi', ico:'🗨️', name:'ND: Neural Decode (사회성 번역기)', when:'2025.07', short:'카카오톡 내보내기 데이터로 상대의 말투·감정·관계를 분석해 상황에 맞는 대화 표현을 추천', tech:['KoNLPy','Word2Vec','KoBERT','GPT/Claude API'],
  sec:[['역할',['총 2명 (백엔드 1, Flutter 1)','KoNLPy·Word2Vec·KoBERT 기반 3단계 감정 분석 파이프라인 구축, GPT/Claude API 프롬프트 설계, 백엔드 및 데이터 처리']],['성과',['9차원 관계 분석 모델 구현, 초기 사용자 100명 테스트에서 긍정 피드백 <b>85% 이상</b>','ICT 여성창업공모전 <b>수상</b>','팀원 1명이 해당 프로젝트로 창업하여 수익 창출 중']]]},
 {g:'semi', ico:'💞', name:'I:mean (커플 심리상담 서비스)', when:'2025.08', short:'실제 커플 상담 프로세스를 학습한 AI가 중립적 상담사 역할을 하는 실시간 대화 플랫폼', tech:['FastAPI','WebSocket','JWT','GPT API'],
  sec:[['역할',['총 3명 (프론트 2, 백엔드 1)','FastAPI 기반 WebSocket 서버, JWT 인증·세션 관리, 감정 키워드 실시간 필터링 및 개입 로직, GPT API 연동']],['성과',['대화 리포트 자동 생성','감정 유형 분류 정확도 <b>80% 이상</b>','시범 운영 재이용률 <b>70% 이상</b>']]]},
 {g:'semi', ico:'🥗', name:'Are you OK B? (비만 예측 서비스)', when:'2025.08', short:'웨어러블과 음식 사진으로 칼로리·생체 데이터를 모아 CNN·MLP로 비만 위험 예측', tech:['CNN','MLP','통계 분석'],
  sec:[['역할',['총 3명 (백엔드 3)','데이터 수집 파이프라인 설계, CNN 기반 음식 이미지 칼로리 추출, 통계 분석(P-value, 상관관계) 및 시각화']]]},
 {g:'semi', ico:'🎬', name:'Netflex for you (영화 추천 시스템)', when:'2025.08', short:'줄거리 텍스트 유사도로 넷플릭스 콘텐츠를 추천하는 프로그램', tech:['Python','TF-IDF','PyQt'],
  sec:[['역할',['단독 프로젝트','Python 기반 TF-IDF 모델 구현, PyQt GUI 설계, 추천 로직 개선']],['성과',['텍스트 유사도 기반 추천 정확도 <b>70% 이상</b>','사용자 만족도 조사 “유용하다” <b>60%</b>']]]},
 {g:'semi', ico:'🦺', name:"Don't Worry (작업자 행동 분류 시스템)", when:'2025.09', short:'OpenPose 관절 데이터와 심박수로 작업자의 피로/흥분/정상 상태를 분류해 사고 예방', tech:['OpenCV','OpenPose','MLP'],
  sec:[['역할',['총 3명 (백엔드 3)','실험 설계 및 진행, OpenPose 기반 관절 위치 추출, MLP 모델 개발 및 최적화']],['성과',['작업자 상태 분류 정확도 <b>78%</b>','위험 행동 감지 알림으로 사고 가능성 <b>30% 감소</b> 효과 확인']]]}
];
const SK = [
 ['Hard Skills', [
  ['AI Backend · API','Python, FastAPI, SQLAlchemy, Alembic, Celery, Redis, SSE, Java, Spring/JAX-RS, REST API, WebSocket'],
  ['Database','PostgreSQL, Oracle, MS SQL Server, MySQL, MongoDB, Prisma, Alembic, Milvus'],
  ['Test · Operations','pytest, Playwright, Postman, Docker, Nginx, AWS, Git/GitHub, Swagger/OpenAPI'],
  ['LLM Application · Enterprise AI','LangGraph, LangChain, ReAct Agent·도구 호출, Milvus 하이브리드 검색, VLM 문서 파싱·문맥 청킹, Langfuse, STT(faster-whisper)·화자 분리, OpenAI API, Rule Engine, LLM 응답 검증·fallback, 토큰 사용량 제한·모델/추론 설정',1],
  ['Enterprise Web · Automation','Next.js, React, TypeScript, Prisma, 외부 게시판 크롤링, SMTP Workflow, Pandas, PyQt5',1],
  ['Security · Data Integration','SSO(그룹웨어 브릿지), 2차 인증, 부서·개인 권한(비상속), RBAC, 감사로그, 데이터 마스킹, 파일 검증, ERP MSSQL 연동, SQL 성능 최적화',1]]],
 ['Soft Skills', [
  ['커뮤니케이션','내외부 파트너 협업, 외부 업체 핸들링'],
  ['꼼꼼함','세부 사항까지 철저히 검토, 오류 및 누락 최소화'],
  ['리더십','팀원 멘토링, 프로젝트 방향성 제시 및 의사결정',1],
  ['스케줄링','일정 관리, 리소스 조율 및 마감 기한 준수',1]]],
 ['Tools', [
  ['개발·협업','Git, GitHub, Swagger/OpenAPI'],
  ['AI 개발 보조','Codex, Claude Code — 코드 생성·수정·테스트 보조 도구'],
  ['검증·테스트','Postman'],
  ['배포·운영','Docker Compose, Nginx, PostgreSQL 튜닝, Prometheus, cAdvisor, Grafana, 이미지 기반 배포·롤백, SMTP, AWS · CI/CD 경험',1]]]
];

/* language */
const qLang = new URLSearchParams(location.search).get('lang');
if (qLang === 'en' || qLang === 'ko') localStorage.setItem('pf-lang', qLang);
const EN = !!window.PF_EN && (qLang || localStorage.getItem('pf-lang')) === 'en';
const U = EN ? PF_EN.ui : {rep:'대표 프로젝트:', demo:'데모 보기', detail:'자세히', more: n => `${n}개 더 보기`, fold:'접기', tech:'기술 · 역할', tryDemo:'데모 해 보기', copied:'복사했어요', dark:'다크 모드로 바꿨어요', light:'라이트 모드로 바꿨어요', lang:'한국어로 바꿨어요'};
const PK = P;
if (EN) {
  CAREER.splice(0, CAREER.length, ...PF_EN.CAREER);
  FOCUS.splice(0, FOCUS.length, ...PF_EN.FOCUS);
  DEC.splice(0, DEC.length, ...PF_EN.DEC);
  SK.splice(0, SK.length, ...PF_EN.SK);
  const pe = P.map((p, i) => ({...p, ...PF_EN.P[i], tech: p.tech && p.tech.map(t => PF_EN.TECH[t] || t), stKo: p.st}));
  P.splice(0, P.length, ...pe);
  document.documentElement.lang = 'en'; document.title = PF_EN.title;
  const D = PF_EN.dict, tr = v => { const k = v.trim(); return D[k] ? v.replace(k, D[k]) : v; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (n.nodeValue.trim()) n.nodeValue = tr(n.nodeValue);
  document.querySelectorAll('[aria-label],[title],[alt],[data-msg],[data-title]').forEach(e => ['aria-label','title','alt','data-msg','data-title'].forEach(a => { if (e.hasAttribute(a)) e.setAttribute(a, tr(e.getAttribute(a))); }));
}

/* career: first 4 items shown, rest folded */
set('timeline', CAREER.map((c, n) => {
  const head = c.items.slice(0, n ? 3 : 4), rest = c.items.slice(n ? 3 : 4);
  return `<div class="row"><span class="lab">${esc(c.when.replace(' ~ ', ' –\n'))}</span><span class="tx"><b>${esc(c.co)}</b><small>${esc(c.role)}</small>${c.now ? `<span class="rep"><span>${U.rep} <b>AI Officer</b></span><button type="button" class="btn sm pri" data-demo>${U.demo}</button><button type="button" class="btn sm" data-p="0">${U.detail}</button></span>` : ''}${li(head.map(esc))}${rest.length ? `<div class="fold" hidden>${li(rest.map(esc))}</div><button type="button" class="more" data-fold data-t="${U.more(rest.length)}">${U.more(rest.length)}</button>` : ''}</span></div>`;
}).join(''));
document.querySelectorAll('#timeline .lab').forEach(l => l.style.whiteSpace = innerWidth > 600 ? 'pre-line' : 'normal');

set('focusGrid', FOCUS.map(f => `<div class="row"><span class="lab">${esc(f[0])}</span><span class="tx">${esc(f[1])}<small>${esc(f[2])}</small></span></div>`).join(''));
set('decisions', DEC.map(d => `<div class="row"><span class="tx"><b>${esc(d[0])}</b><small>${esc(d[1])}</small></span></div>`).join(''));

const stCls0 = s => !s ? '' : (s.includes('개발') ? 'wip' : (s === '완료' ? '' : 'live'));
const row = (p, i) => `<button type="button" class="row" data-p="${i}"><span class="tx"><b>${esc(p.name)}</b><small>${esc(p.short)}</small></span>${p.st ? `<span class="state ${stCls0(p.stKo || p.st)}">${esc(p.st)}</span>` : (p.when ? `<span class="state">${esc(p.when)}</span>` : '')}${ic('right').replace('class="i"', 'class="i go"')}</button>`;
set('featuredList', P.map((p, i) => p.g === 'featured' ? row(p, i) : '').join(''));
set('additional', P.map((p, i) => p.g === 'additional' ? row(p, i) : '').join(''));
set('semi', P.map((p, i) => p.g === 'semi' ? row(p, i) : '').join(''));

const dlg = $('#pd');
const open = i => {
  const p = P[i];
  const meta = [p.kind, p.when, p.st].filter(Boolean).join(' · ');
  $('#pdBody').innerHTML = `${meta ? `<p class="kicker">${esc(meta)}</p>` : ''}<h3>${esc(p.name)}</h3>
   <p class="lead">${esc(p.call || p.short)}</p>
   ${p.kpi ? `<div class="kv">${p.kpi.map(k => `<div><b>${k[0]}</b><span>${k[1]}</span></div>`).join('')}</div>` : ''}
   ${p.sec.map(s => `<h4>${s[0]}</h4>${li(s[1])}`).join('')}
   ${p.tech ? `<h4>${U.tech}</h4><p class="techs">${p.tech.map(esc).join(' · ')}</p>` : ''}
   ${p.note ? `<div class="note">${esc(p.note)}</div>` : ''}
   ${p.demo ? `<div class="acts"><button type="button" class="btn pri" data-demo>${U.tryDemo}</button></div>` : ''}`;
  dlg.showModal(); dlg.querySelector('.sheet-scroll').scrollTop = 0;
};
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* drag the grab bar down to close a sheet (phones) */
document.querySelectorAll('.sheet .grab').forEach(g => {
  let y0 = null; const d = g.closest('dialog');
  g.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, {passive: true});
  g.addEventListener('touchmove', e => { if (y0 != null) { const dy = Math.max(0, e.touches[0].clientY - y0); d.style.transform = `translateY(${dy}px)`; } }, {passive: true});
  g.addEventListener('touchend', e => { const dy = e.changedTouches[0].clientY - y0; d.style.transform = ''; y0 = null; if (dy > 90) d.close(); });
});

/* skills: segmented tabs */
let tab = 0;
const drawSkills = () => {
  set('skillTabs', SK.map((s, i) => `<button type="button" role="tab" class="${i === tab ? 'on' : ''}" data-tab="${i}">${s[0]}</button>`).join(''));
  set('skillGrid', SK[tab][1].map(x => `<div class="row"><span class="tx"><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span></div>`).join(''));
};
drawSkills();

/* toasts */
const toast = msg => {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, 2800);
};

const ds = $('#demoSheet'), df = $('#demoFrame');
const openDemo = () => {
  if (dlg.open) dlg.close();
  if (!df.getAttribute('src')) df.src = 'demo.html?embed=1';
  ds.showModal(); $('#shell').classList.remove('open');
};
ds.addEventListener('click', e => { if (e.target === ds) ds.close(); });
const copyText = async (t, msg) => {
  try { await navigator.clipboard.writeText(t); }
  catch { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast(msg || U.copied);
};
const ps = $('#phoneSheet');
$('#phoneRow').addEventListener('click', () => ps.showModal());
ps.addEventListener('click', e => { if (e.target === ps) ps.close(); });
document.addEventListener('click', e => {
  const cp = e.target.closest('[data-copy]'); if (cp) { copyText(cp.dataset.copy, cp.dataset.msg); if (cp.hasAttribute('data-close-act')) ps.close(); return; }
  if (e.target.closest('[data-close-act]')) { setTimeout(() => ps.close(), 50); }
  const dt = e.target.closest('[data-dt]'); if (dt) { document.querySelectorAll('#demoTabs button').forEach(b => b.classList.toggle('on', b === dt)); df.src = dt.dataset.dt + (dt.dataset.dt.startsWith('admin') && document.documentElement.classList.contains('dk') ? '&dark=1' : ''); $('#demoNew').href = dt.dataset.dt.split('?')[0]; return; }
  const dm = e.target.closest('[data-demo]'); if (dm) { e.preventDefault(); openDemo(); return; }
  const p = e.target.closest('[data-p]'); if (p) { open(+p.dataset.p); return; }
  const f = e.target.closest('[data-fold]'); if (f) { const box = f.previousElementSibling; box.hidden = !box.hidden; f.textContent = box.hidden ? f.dataset.t : U.fold; return; }
  const tb = e.target.closest('[data-tab]'); if (tb) { tab = +tb.dataset.tab; drawSkills(); return; }
  if (e.target.closest('[data-close]')) $('#shell').classList.remove('open');
  if (e.target.closest('.nav a[href^="#"]')) $('#shell').classList.remove('open');
});
$('#ham').addEventListener('click', () => $('#shell').classList.add('open'));

/* language menu */
const lm = $('#langMenu'), lb = $('#langBtn');
lm.querySelectorAll('[data-lang]').forEach(b => { const on = (b.dataset.lang === 'en') === EN; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
lb.addEventListener('click', e => { e.stopPropagation(); lm.hidden = !lm.hidden; lb.setAttribute('aria-expanded', !lm.hidden); });
document.addEventListener('click', e => { if (!lm.hidden && !e.target.closest('#langMenu')) { lm.hidden = true; lb.setAttribute('aria-expanded', 'false'); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lm.hidden = true; });
lm.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b) return;
  lm.hidden = true; if ((b.dataset.lang === 'en') === EN) return;
  localStorage.setItem('pf-lang', b.dataset.lang); sessionStorage.setItem('pf-y', scrollY);
  const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); u.hash = ''; location.replace(u.href); } else location.reload();
});
const y0 = sessionStorage.getItem('pf-y');
if (y0 != null) { sessionStorage.removeItem('pf-y'); requestAnimationFrame(() => { scrollTo(0, +y0); toast(U.lang); }); }

/* theme */
const applyTheme = d => { document.documentElement.classList.toggle('dk', d); $('#theme').innerHTML = ic(d ? 'sun' : 'moon'); document.querySelector('meta[name=theme-color]').content = d ? '#000000' : '#f5f5f7'; };
let dark = localStorage.getItem('pf-dark') === '1'; applyTheme(dark);
$('#theme').addEventListener('click', () => { dark = !dark; localStorage.setItem('pf-dark', dark ? '1' : '0'); applyTheme(dark); toast(dark ? U.dark : U.light); });

/* copy mail */


/* active section */
const secs = [...document.querySelectorAll('.page section')];
const bar = $('.bar');
const onScroll = () => {
  bar.classList.toggle('sh', scrollY > 8);
  let cur = secs[0];
  for (const s of secs) if (s.getBoundingClientRect().top < 120) cur = s;
  $('#barTitle').textContent = cur.dataset.title;
  document.querySelectorAll('.nav a[data-sec]').forEach(a => a.classList.toggle('on', a.dataset.sec === cur.id));
};
addEventListener('scroll', onScroll, {passive: true}); onScroll();
})();
