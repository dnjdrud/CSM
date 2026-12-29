/* English for the static parts of demo.html. Runs only when the language is English. */
(() => {
const q = new URLSearchParams(location.search).get('lang');
if ((q || localStorage.getItem('pf-lang')) !== 'en') return;
const D = {
'← 우원경 이력서':'← Wonkyoung Woo resume',
'AI 쓰기 안전 · 답변 검증':'Safe AI writes · answer checks',
'메일 발송, 결재 같은 쓰기는 사용자가 확인 카드를 누른 뒤에만 실행합니다. Agent는 허용된 컬럼만 읽는 읽기 도구로 조회하고, 외부 AI에는 대화를 저장하지 않습니다(store=False). 실패한 작업을 완료라고 답하면 응답을 다시 만들고, 사람별 대화 기억을 둡니다.':'Writes such as sending mail or approvals run only after the user taps a confirm card. The agent reads through read-only tools limited to allowed columns, and conversations are not stored at the external AI (store=False). If an answer claims a failed task succeeded, it is regenerated; each person has their own conversation memory.',
'한 가지 파랑, Pretendard, 다크 모드, 바텀시트·토스트로 앱과 어드민을 다시 그렸고, 로고 글자로 만든 비서 캐릭터를 직접 디자인했습니다. 시안을 먼저 보여 주고 승인된 것만 반영했습니다. 설치형 앱(PWA)·웹 푸시와 이용안내 25쪽(한국어·영어·태국어)도 만들었습니다.':'I redrew the app and admin with one blue, Pretendard, dark mode, bottom sheets and toasts, and designed assistant characters from the logo letters. Mockups came first and only approved designs shipped. I also built the installable app (PWA), web push and a 25-page user guide (Korean, English, Thai).',
'그룹웨어 비밀번호 검증 브릿지로 SSO, 2차 인증 로그인, 월마감 운영 리포트 자동화. 서버 정리로 디스크 91% → 48%, DB 14GB → 1.9GB, 컨테이너 34 → 29개.':'SSO through a groupware password bridge, two-factor login and an automated monthly operations report. Server cleanup: disk 91% → 48%, DB 14 GB → 1.9 GB, containers 34 → 29.',
'비용 · 모델 통제':'Cost · model control',
'부서·사람별 토큰 사용량을 모으고 한도를 넘으면 막습니다. 어드민에서 AI 모델과 추론 강도를 바꿀 수 있습니다.':'Token usage is collected per team and person and blocked past the limit. Admins can switch the AI model and reasoning level.',
'파일 생성 · 문서 번역':'File generation · document translation',
'대화로 Excel·PPT·Word 파일을 만들고, 원본 서식을 그대로 둔 채 문서를 번역합니다.':'Creates Excel, PPT and Word files from a chat, and translates documents while keeping the original layout.',
'← 우원경 포트폴리오':'← Wonkyoung Woo portfolio','데모':'Demo','설계':'Design','다른 프로젝트':'Other projects',
'대표 프로젝트 · Enterprise AI · 2026.07 ~ 운영·개선 중':'Featured project · Enterprise AI · 2026.07 – in operation',
'전사 Generative AI 플랫폼 재설계·고도화':'Redesign of a company-wide Generative AI platform','리드':'Lead',
'약 550명이 매일 쓰는 사내 AI 플랫폼(3개 법인 · AI 서비스 7개 · 한국어/영어/태국어)의 구조를 재설계하고, 보안·권한·비용 통제·사용성을 전면 고도화했습니다. 아래 데모는 실제 화면 구성을 그대로 옮기고 데이터만 예시로 바꾼 것입니다. 비서를 누르고 말을 걸어 보세요.':'I redesigned the structure of an in-house AI platform used daily by about 550 people (3 entities · 7 AI services · Korean/English/Thai) and upgraded security, permissions, cost control and usability. The demo below copies the real screen layout with sample data only. Tap an assistant and talk to it.',
'실제 서비스가 아닌 포트폴리오용 예시 데모입니다 · 백엔드 연결 없음 · 화면 속 이름과 문서는 모두 예시 데이터':'Portfolio demo, not the real service · no backend · all names and documents are sample data',
'이렇게 해 보세요':'Try this','결재 비서에게 품의서 맡기기':'Ask the approval assistant for a request','사내 지식 검색 (RAG)':'Company knowledge search (RAG)',
'회의노트':'Meeting notes','통합 AI':'Unified AI','관리자 대시보드':'Admin dashboard','＋ 새 대화':'＋ New chat','기본 메뉴':'Main','홈':'Home',
'나만의 AI 비서':'My AI Assistant','업무 도우미':'Work tools','문서 번역':'Document translation','사내 지식 검색':'Knowledge search','관리자':'Admin',
'대시보드':'Dashboard','토큰 사용량':'Token usage','대화 기록 · 오류':'Chat logs · Errors','운영 점검':'Operations check','사용자 · 권한':'Users · Permissions',
'문서 관리':'Documents','AI 모델 설정':'AI model settings','공지 · 이용안내':'Notices · Guide','홍':'G','홍길동':'Gildong Hong','기획팀 · 예시 계정':'Planning · sample account',
'데모 안의 답변은 미리 만든 예시입니다. 실제 서비스에서는 LangGraph Agent가 그룹웨어·사내 문서를 권한 안에서 조회해 답합니다.':'Answers in the demo are prepared examples. In the real service a LangGraph agent reads the groupware and company documents within the user’s permissions to answer.',
'화면 예시':'Sample screens','사용자 앱 홈 (PC) · 로고 옆 AI 비서 캐릭터':'User app home (PC) · AI assistant characters beside the logo','모바일 앱 (PWA)':'Mobile app (PWA)',
'나만의 AI 비서 · 대화 + 문서 미리보기':'My AI Assistant · chat + document preview','비서 캐릭터 (직접 디자인)':'Assistant characters (my own design)',
'모든 화면은 실제 화면 구성을 따른 예시화면이며, 이름·문서 내용은 예시 데이터입니다.':'All screens follow the real layout; names and document contents are sample data. Screens are in Korean as used at the company.',
'무엇을 만들었나':'What I built','문제':'Problem',
'기존 사내 AI 플랫폼은 권한이 부서 단위로 상속돼 보안 경계가 흐렸고, 비용 통제와 모바일 사용성이 약했습니다. 직원들이 실제로 매일 쓰기엔 화면도 복잡했습니다.':'The old platform inherited permissions by department, which blurred security boundaries, and it had weak cost control and mobile usability. The screens were also too complex for daily use.',
'내 역할':'My role','재설계·고도화 리드. 백엔드 Agent 구조, RAG 파이프라인, 권한·인증, 운영 서버, 사용자 앱·어드민 UI/UX와 비서 캐릭터 디자인까지 맡았습니다.':'Lead of the redesign: backend agent structure, RAG pipeline, permissions and authentication, production servers, user app and admin UI/UX, and the assistant character design.',
'원칙':'Principles','판단은 규칙, 설명은 LLM. 검증을 통과한 것만 운영으로. 확인하지 않은 기능은 "개발 완료, 테스트 전"으로 구분해 기록합니다.':'Rules decide, the LLM explains. Only verified work goes to production. Unverified features are recorded as "built, not yet tested".',
'구조':'Architecture','사용자 앱 · 어드민':'User app · Admin','React · TypeScript · PWA · 웹 푸시':'React · TypeScript · PWA · Web push',
'ReAct Agent · 도구 호출 · SSE 스트리밍':'ReAct agent · tool calling · SSE streaming','VLM 문서 파싱 → 문맥 청킹 → Milvus 하이브리드 검색 · 권한 필터':'VLM parsing → contextual chunking → Milvus hybrid search · permission filter',
'그룹웨어 도구':'Groupware tools','읽기 전용 조회 · 쓰기는 확인 카드 후에만':'Read-only lookups · writes only after a confirm card','업무 DB · MES':'Business DB · MES',
'문서 수집은 Celery·Redis, 운영 관측은 Langfuse·Prometheus·cAdvisor. Docker Compose와 Nginx로 운영합니다.':'Document ingestion runs on Celery and Redis, observability on Langfuse, Prometheus and cAdvisor, all operated with Docker Compose and Nginx.',
'핵심 설계':'Key design','AI 쓰기 안전':'Safe AI writes',
'메일 발송, 결재 같은 쓰기는 사용자가 확인 카드를 누른 뒤에만 실행합니다. Agent는 허용된 컬럼만 읽는 읽기 도구로 조회하고, 외부 AI에는 대화를 저장하지 않습니다(store=False).':'Writes such as sending mail or approving run only after the user presses a confirm card. The agent reads through read-only tools limited to allowed columns, and conversations are not stored at the AI provider (store=False).',
'권한 안의 RAG':'RAG within permissions','부서·개인 권한을 비상속 구조로 바꾸고, 검색 단계에서 내가 볼 수 있는 문서만 후보로 남깁니다. 답변에는 근거 문서를 함께 보여 줍니다.':'Department and personal permissions no longer inherit, and only documents the user may see stay as search candidates. Answers show their source documents.',
'AI 품질 평가 자동화':'Automated AI quality testing','직원 관점 80문항(7개 영역 + 업무 시나리오 4개)을 운영 서버에서 별도 프로세스로 실행하고 LLM이 채점합니다. 고친 문항은 3가지 표현으로 다시 확인해 문항별 최종 결과 80/80을 통과했습니다.':'80 employee-view questions (7 areas + 4 work scenarios) run in a separate process on the production server and are graded by an LLM. Fixed questions were rechecked in 3 phrasings; final result per question 80/80 passed.',
'Apple 스타일 UI/UX':'Apple-style UI/UX','한 가지 파랑, Pretendard, 다크 모드, 바텀시트·토스트로 앱과 어드민을 다시 그렸고, 로고 글자로 만든 비서 캐릭터를 직접 디자인했습니다. 시안을 먼저 보여 주고 승인된 것만 반영했습니다.':'I redrew the app and admin with one blue, Pretendard, dark mode, bottom sheets and toasts, and designed assistant characters from the logo letters. Mockups came first and only approved designs shipped.',
'운영 · 보안':'Operations · Security','그룹웨어 SSO와 2차 인증, 토큰 사용량 제한, 월마감 운영 리포트 자동화. 서버 정리로 디스크 91% → 48%, DB 14GB → 1.9GB, 컨테이너 34 → 29개.':'Groupware SSO and 2FA, token limits, automated monthly operations report. Server cleanup: disk 91% → 48%, DB 14 GB → 1.9 GB, containers 34 → 29.',
'메일·결재·일정을 말로 맡기면 Agent가 조회하고 결재 문서를 쓰고 결재선을 바꿉니다. 바로 상신, 메일 발송, 휴대폰 승인/반려는 개발 완료, 테스트 전입니다.':'Ask for mail, approvals or schedules in plain words and the agent looks them up, writes approval documents and changes approval lines. Direct submit, mail send and mobile approve/reject are built, not yet tested.',
'기술':'Tech','회사 내부 데이터, 소스 코드, 서버 정보는 공개하지 않습니다. 이 데모는 화면 구성과 동작 방식을 보여 주기 위한 정적 페이지입니다.':'Internal company data, source code and server details are not published. This demo is a static page that shows the screen layout and behavior.',
'© 2026 우원경 · 회사 내부 데이터, 소스 코드, 서버 정보는 공개하지 않습니다. 데모와 화면은 예시 데이터입니다.':'© 2026 Wonkyoung Woo · Internal company data, source code and server details are not published. Demo and screens use sample data.',
'메뉴 닫기':'Close menu','메뉴 열기':'Open menu','알림':'Notifications','새 알림 2건 · 결재 비서, 주간보고 비서':'2 new notifications · Approval assistant, Weekly report assistant',
'다크 모드':'Dark mode','사용자 앱 홈 PC 예시화면':'User app home, PC sample screen','모바일 앱 예시화면':'Mobile app sample screen','AI 비서 결재 예시화면':'AI assistant approval sample screen',
'비서 캐릭터':'Assistant characters','시스템 구조':'System architecture','닫기':'Close'
};
document.documentElement.lang = 'en'; document.title = 'AI Officer demo · Wonkyoung Woo portfolio';
const tr = v => { const k = v.trim(); return D[k] ? v.replace(k, D[k]) : v; };
const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = w.nextNode());) if (n.nodeValue.trim()) n.nodeValue = tr(n.nodeValue);
document.querySelectorAll('[alt],[aria-label],[title],[data-toast]').forEach(e => ['alt','aria-label','title','data-toast'].forEach(a => { if (e.hasAttribute(a)) e.setAttribute(a, tr(e.getAttribute(a))); }));
})();
