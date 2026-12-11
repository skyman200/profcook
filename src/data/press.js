// 언론 보도 · 연구/학술 활동 — 전부 실재하는 URL만 수록(검증 완료).
// 없는 논문/기사는 만들지 않는다. 확인된 것만.

// 언론 보도 (네이버뉴스/언론사 원문 URL 검증됨)
// 이미지: press1~8 기존, press9=한국대학신문(2026.11.12), press10=베리타스알파(2026.11.12),
//         press11=부산일보(2026.11.12), press12=아시아경제(2026.11.12), press13=국제신문(2026.07.27)
//         press14=부산외국어대학교 연수 현장(2026.11.13, 기사 없음 → LinkedIn 피드로 연결)
//         press15=국제신문(2026.11.27, 부산외대 교수자 AI 활용 맞춤형 연수 보도 — 기사 내 특강 사진)
//         press16~18=2026.12.11 보도 3건(부산일보·아시아경제·베리타스알파) — 세 매체가 같은
//         동의과학대 제공 기념사진을 실어, 각 매체가 게재한 파일을 그대로(640×400 크롭) 썸네일로 썼다.
export const press = [
  {
    date: '2026.12.11',
    outlet: '부산일보',
    title: '동의과학대 백일훈·김강훈 교수, ‘교직원을 위한 바이브 코딩’ 특강 진행',
    url: 'https://www.busan.com/view/busan/view.php?code=2026121113563969009',
    image: 'images/press/press16.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.12.11',
    outlet: '아시아경제',
    title: '"말만 하면 척척" AI가 대학 행정 프로그램 만든다…동의과학대 교수, 교직원 실습형 강연',
    url: 'https://view.asiae.co.kr/article/2026121109271354540',
    image: 'images/press/press17.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.12.11',
    outlet: '베리타스알파',
    title: '동의과학대 백일훈/김강훈 교수 전문대 교직원 대상 ‘바이브 코딩’ 공동 특강.. ‘AI로 대학 업무 자동화’',
    url: 'https://www.veritas-a.com/news/articleView.html?idxno=642428',
    image: 'images/press/press18.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.11.27',
    outlet: '국제신문',
    title: '부산외대, ‘교수자 AI 활용 맞춤형 연수’ 성료… “직접 도구 개발하며 교육 혁신”',
    url: 'https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0300&key=20261127.99099008843',
    image: 'images/press/press15.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.11.13',
    outlet: '부산외국어대학교 PSC',
    title: '부산외국어대학교 교수자 AI 활용 맞춤형 연수 — ‘교수자를 위한 AI 활용 수업 설계와 실습’',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7526872076503203840/',
    image: 'images/press/press14.jpg',
    tag: 'AI·교육혁신',
    cta: { ko: '현장 기록 보기', en: 'Field note' },
  },
  {
    date: '2026.11.12',
    outlet: '부산일보',
    title: '동의과학대 김강훈 교수, 고등직업교육정책 연수서 ‘AI 실무 활용’ 특강',
    url: 'https://www.busan.com/view/busan/view.php?code=2026111214141369743',
    image: 'images/press/press11.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.11.12',
    outlet: '아시아경제',
    title: '대학행정 AI 맡길 일은 따로 있다… 동의과학대 김강훈 교수, 실무 적용법 소개',
    url: 'https://www.asiae.co.kr/article/2026111211170552267',
    image: 'images/press/press12.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.11.12',
    outlet: '한국대학신문',
    title: '동의과학대 김강훈 교수, 고등직업교육정책 연수서 AI 학사행정 혁신 특강 진행',
    url: 'https://news.unn.net/news/articleView.html?idxno=600475',
    image: 'images/press/press9.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.11.12',
    outlet: '베리타스알파',
    title: '동의과학대 김강훈 교수, 전문대 교무학사관리자 연수서 ‘AI 기반 학사행정 혁신’ 특강',
    url: 'https://www.veritas-a.com/news/articleView.html?idxno=636677',
    image: 'images/press/press10.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.07.27',
    outlet: '아시아경제',
    title: '반복 행정 끝, AI로 바꾼다… 동의과학대 김강훈 교수, 전국 전문대 사무국장단 특강',
    url: 'https://n.news.naver.com/mnews/article/277/0005794931',
    image: 'images/press/press1.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.07.27',
    outlet: '부산일보',
    title: '동의과학대 김강훈 교수, 전문대학 법인 관계자 대상 AI 활용 특강 성료',
    url: 'https://www.busan.com/view/busan/view.php?code=2026072714261938187',
    image: 'images/press/press2.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.07.27',
    outlet: '국제신문',
    title: '동의과학대학교 김강훈 교수, 전국 전문대학 법인 관계자 대상 AI 활용 특강',
    url: 'https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0300&key=20260727.99099007900',
    image: 'images/press/press13.jpg',
    tag: 'AI·교육혁신',
  },
  {
    date: '2026.06.22',
    outlet: '부산일보',
    title: '동의과학대 물리치료과, 제주오름트레일러닝서 피지오부스 운영',
    url: 'https://www.busan.com/view/busan/view.php?code=2026062214192599708',
    image: 'images/press/press3.jpg',
    tag: '스포츠재활',
  },
  {
    date: '2026.06.18',
    outlet: '중도일보',
    title: '동의과학대 물리치료과, 의료현장 맞춤형 인재 양성 강화',
    url: 'https://www.joongdo.co.kr/web/view.php?key=20260618010005213',
    image: 'images/press/press4.jpg',
    tag: '교육',
  },
  {
    date: '2026.05.07',
    outlet: '스포츠동아',
    title: '“산길 달리는 러너들의 든든한 버팀목” 동의과학대 물리치료과 스포츠재활 지원',
    url: 'https://n.news.naver.com/mnews/article/382/0001272171',
    image: 'images/press/press5.jpg',
    tag: '스포츠재활',
  },
  {
    date: '2026.05.07',
    outlet: '부산일보',
    title: '동의과학대 물리치료과, ‘코리아 50K’서 스포츠 재활 지원',
    url: 'https://n.news.naver.com/mnews/article/082/0001379582',
    image: 'images/press/press6.jpg',
    tag: '스포츠재활',
  },
  {
    date: '2026.02.03',
    outlet: '아시아경제',
    title: '동의과학대 마이스터 석사과정, ‘취업 넘어 창업’ 성과로 이어져',
    url: 'https://n.news.naver.com/mnews/article/277/0005716115',
    image: 'images/press/press7.jpg',
    tag: '전문기술석사',
  },
  {
    date: '2026.02.03',
    outlet: '머니투데이',
    title: '동의과학대 마이스터 석사생들 ‘줄줄이 창업’…비결은?',
    url: 'https://n.news.naver.com/mnews/article/008/0005313324',
    image: 'images/press/press8.jpg',
    tag: '전문기술석사',
  },
  {
    date: '2025.10.24',
    outlet: '머니투데이',
    title: '“AI가 어깨치료를 바꾼다” 동의과학대, 물리치료사 대상 재직자 교육',
    url: 'https://pt.dit.ac.kr/pt/index.php?pCode=MN3000028&mode=view&idx=2034',
    tag: 'AI·물리치료',
  },
]

// 연구 · 학술 활동 (학회/특화프로그램 — 검증된 것만)
export const research = [
  {
    date: '2025.10',
    kind: '지도실적',
    title: '지도학생, 대한지역사회물리치료학회 추계학술대회 학생논문 발표 부문 최우수상 (지도교수)',
    org: '대한지역사회물리치료학회',
    url: 'https://pt.dit.ac.kr/pt/index.php?pCode=MN3000028&mode=view&idx=2032',
  },
  {
    date: '2025.09',
    kind: '특화프로그램',
    title: '세계 석학 초청 근막통증 도수치료 특화프로그램 진행',
    org: '동의과학대학교 물리치료과',
    url: 'https://pt.dit.ac.kr/pt/index.php?pCode=MN3000028&mode=view&idx=2017',
  },
  {
    date: '2025.09',
    kind: '국제교육',
    title: '글로벌 스포츠 퍼포먼스 교육 ‘EXOS Phase 1’ 성료',
    org: '동의과학대학교 물리치료과',
    url: 'https://pt.dit.ac.kr/pt/index.php?pCode=MN3000028&mode=view&idx=2021',
  },
  {
    date: '2026.08',
    kind: '국제연수',
    title: '체코 프라하 DNS Specific Sports Course 수료 (전문기술석사 현장학습)',
    org: 'DNS · Prague School of Rehabilitation',
    url: 'https://pt.dit.ac.kr/pt/?pCode=MN3000030&mode=view&idx=2126',
  },
]

export const pressMeta = {
  label: { ko: '언론 · 연구', en: 'PRESS & RESEARCH' },
  pressTitle: { ko: '언론 보도', en: 'In the Press' },
  researchTitle: { ko: '연구 · 학술 활동', en: 'Research & Academic' },
  note: {
    ko: '부산 동의과학대학교 물리치료과 김강훈 교수의 언론 보도와 학술·연구 활동. 모든 항목은 원문으로 연결됩니다.',
    en: 'Press coverage and academic activity of Prof. Kim Kang-Hoon. Every item links to the original source.',
  },
}
