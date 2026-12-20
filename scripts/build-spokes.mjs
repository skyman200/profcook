// 토픽 클러스터 — 스포크 정적 페이지 6장(AI 강의) + 허브 1장(허리통증 근거) + 클러스터 B 스포크(pain-education-exercise) 생성기.
//
// 왜 public/ 에 직접 쓰는가: 이 저장소의 React SPA는 라우팅이 없는 한 장짜리다.
// public/ 은 빌드 시 그대로 사이트 루트(/profcook/...)로 복사되므로,
// 라우터를 도입하지 않고도 글마다 독립 URL과 독립 <head>(title·description·canonical·JSON-LD)을 가진다.
// 독립 URL이 필요한 이유는 GEO다 — LLM과 검색엔진은 "페이지"를 인용하지 SPA 내부를 인용하지 않는다.
//
// 실행: node scripts/build-evidence.mjs && node scripts/build-spokes.mjs && vite build && node scripts/prerender-seo.mjs
// (build-evidence.mjs 가 sitemap.xml 을 새로 쓰므로 그 뒤에 돌아야 한다.)

import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { SITE, BASE, PERSON_ID, DATE, spokes, spokesB, urlOf, hubs, hubUrlOf } from './spokes-data.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = (s = '') => String(s).replace(/\*\*|\[|\]\([^)]*\)/g, '').replace(/\s+/g, ' ').trim()

const AUTHOR = {
  name: '김강훈',
  jobTitle: '동의과학대학교 물리치료과 교수·학과장 · DIT AI 허브센터 팀장',
  email: 'cdi3477@dit.ac.kr',
}

// 전환 링크 — 클러스터 A 스포크(강의 안내)와 신청서 루트 사이트의 전용 페이지
const LECTURES_URL = 'https://skyman200.github.io/ai/lectures/'
const APPLY_URL = 'https://skyman200.github.io/apply/'

const CSS = `
:root{color-scheme:dark}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0a0a0a;color:#ecf1fa;font-family:Pretendard,-apple-system,BlinkMacSystemFont,system-ui,"Apple SD Gothic Neo",sans-serif;line-height:1.75;-webkit-font-smoothing:antialiased}
.wrap{max-width:760px;margin:0 auto;padding:56px 22px 96px}
a{color:#9db7ff;text-decoration:none}
a:hover{text-decoration:underline}
.top{display:flex;gap:14px;align-items:center;font-size:.83rem;letter-spacing:.06em;color:#7d8798;margin-bottom:40px}
.top a{color:#7d8798}
.top b{color:#ecf1fa;letter-spacing:.1em}
.mark{display:inline-block;width:14px;height:14px;flex:none;background:linear-gradient(180deg,#2f5fd0 0 8px,#c8323e 8px 14px)}
.kicker{font-size:.8rem;font-weight:700;letter-spacing:.14em;color:#6f88c8;text-transform:uppercase}
h1{font-size:2.0rem;line-height:1.3;letter-spacing:-.035em;margin:14px 0 26px;font-weight:700}
h2{font-size:1.28rem;letter-spacing:-.03em;margin:44px 0 14px;padding-top:18px;border-top:1px solid rgba(236,241,250,.14);font-weight:700}
h3{font-size:1.08rem;letter-spacing:-.02em;margin:26px 0 8px;font-weight:700;color:#fff}
p{margin:0 0 14px}
ul,ol{margin:0 0 14px;padding-left:21px}
li{margin:0 0 9px}
strong{color:#fff;font-weight:700}
hr{border:0;border-top:1px solid rgba(236,241,250,.14);margin:40px 0 24px}
.hub{margin:0 0 8px;font-size:.95rem;color:#b9c3d4}
.faq{margin-top:12px}
.faq section{border-top:1px solid rgba(236,241,250,.14);padding:18px 0}
.faq h3{font-size:1.02rem;margin-bottom:8px;letter-spacing:-.02em;color:#fff}
.faq p{color:#b9c3d4;margin:0}
.foot{margin-top:52px;padding-top:22px;border-top:1px solid rgba(236,241,250,.14);font-size:.85rem;color:#7d8798}
.foot b{color:#ecf1fa}
.foot ul{list-style:none;padding:0;margin-top:10px;display:flex;flex-wrap:wrap;gap:8px 18px}
.rel{margin-top:40px;padding-top:22px;border-top:1px solid rgba(236,241,250,.14)}
.rel .k{font-size:.78rem;font-weight:700;letter-spacing:.14em;color:#6f88c8;margin-bottom:10px}
.rel ul{list-style:none;padding:0;margin:0 0 8px;display:grid;gap:8px}
.rel li{margin:0}
.rel a{display:block;padding:14px 16px;border:1px solid rgba(236,241,250,.16);color:#ecf1fa;font-weight:700;font-size:.98rem;letter-spacing:-.02em;line-height:1.45}
.rel a:hover{border-color:rgba(157,183,255,.55);background:rgba(157,183,255,.06);text-decoration:none}
`

const header = (label = 'AI 강의') => `<div class="top"><span class="mark"></span><a href="${BASE}/"><b>PROF KIMCOOK</b></a><span>${esc(label)}</span></div>`

// 스포크: 같은 클러스터의 다른 스포크를 안내. 허브: relLinks 로 관련 페이지를 안내.
function footer(sp) {
  const others = spokes.filter((s) => s.slug !== sp.slug)
  const relKicker = sp.relKicker || 'AI 강의 · 가이드'
  const relItems = sp.relLinks
    ? sp.relLinks.map((o) => `<li><a href="${esc(o.url)}">${esc(o.title)}</a></li>`).join('\n    ')
    : others.map((o) => `<li><a href="${BASE}/${o.slug}/">${esc(o.title)}</a></li>`).join('\n    ')
  const tagline =
    sp.footerTagline || '부산 AI 강사 · 대학 AI 교육 전문가 — 바이브 코딩(Claude Code)으로 대학 업무 자동화 시스템 22종을 만들어 배포'
  return `
<div class="rel">
  <div class="k">${esc(relKicker)}</div>
  <ul>
    ${relItems}
  </ul>
</div>

<div class="foot">
  <b>${esc(AUTHOR.name)}</b> · ${esc(sp.authorTitle || AUTHOR.jobTitle)}<br>
  ${esc(tagline)}<br>
  강의 · 자문 문의 <a href="mailto:${esc(AUTHOR.email)}">${esc(AUTHOR.email)}</a><br>
  <a href="${LECTURES_URL}">AI 특강·대학 AX 연수 프로그램</a> · <a href="${APPLY_URL}">상담·프로젝트 신청서</a>
  <ul>
    <li><a href="${SITE}/">김강훈 교수 프로필</a></li>
    <li><a href="${SITE}/evidence/">근거 노트</a></li>
    <li><a href="${SITE}/low-back-pain-evidence/">허리통증 근거 허브</a></li>
  </ul>
</div>`
}

// ── 아주 작은 마크다운 렌더러 ──────────────────────────────────────────
// 이 글들에 쓰인 문법만 다룬다: ## 제목, 문단, 순서/불릿 목록, **굵게**, [라벨](URL), ---, 맨 URL·이메일 자동 링크.
function inline(s) {
  const tokens = []
  const keep = (html) => `\u0000${tokens.push(html) - 1}\u0000`
  let t = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => keep(`<a href="${esc(href)}">${esc(label)}</a>`))
  t = t.replace(/\*\*([^*]+)\*\*/g, (_, b) => keep(`<strong>${esc(b)}</strong>`))
  t = esc(t)
  t = t.replace(/https?:\/\/[^\s<>"'\u0000]+/g, (u) => `<a href="${u}">${u}</a>`)
  t = t.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (m) => `<a href="mailto:${m}">${m}</a>`)
  // 토큰 안에 토큰이 들어 있을 수 있다(예: 링크를 굵게 감싼 경우). 더 이상 토큰이 남지 않을 때까지 펼친다.
  let prev
  do {
    prev = t
    t = t.replace(/\u0000(\d+)\u0000/g, (_, i) => tokens[+i])
  } while (t !== prev)
  return t
}

function parseBlocks(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    if (line.startsWith('## ')) { blocks.push({ type: 'h2', text: line.slice(3).trim() }); i++; continue }
    if (line.startsWith('### ')) { blocks.push({ type: 'h3', text: line.slice(4).trim() }); i++; continue }
    if (line.trim() === '---') { blocks.push({ type: 'hr' }); i++; continue }
    if (/^\d+\.\s/.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s+/, '')); i++ }
      blocks.push({ type: 'ol', items }); continue
    }
    if (/^-\s/.test(line)) {
      const items = []
      while (i < lines.length && /^-\s/.test(lines[i])) { items.push(lines[i].replace(/^-\s+/, '')); i++ }
      blocks.push({ type: 'ul', items }); continue
    }
    const para = []
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('## ') && !lines[i].startsWith('### ') && !/^\d+\.\s/.test(lines[i]) && !/^-\s/.test(lines[i]) && lines[i].trim() !== '---') {
      para.push(lines[i].trim()); i++
    }
    blocks.push({ type: 'p', text: para.join('\n') })
  }
  return blocks
}

function renderArticle(sp) {
  const blocks = parseBlocks(sp.body)
  const faq = []
  let out = ''
  let inFaq = false
  for (const b of blocks) {
    if (b.type === 'h2') {
      inFaq = b.text === '자주 묻는 질문'
      out += `<h2>${esc(b.text)}</h2>\n`
      if (inFaq) out += `<div class="faq">\n`
      continue
    }
    if (b.type === 'h3') { out += `<h3>${esc(b.text)}</h3>\n`; continue }
    if (b.type === 'hr') { if (inFaq) { out += `</div>\n`; inFaq = false } out += `<hr>\n`; continue }
    if (inFaq) {
      // FAQ 문단은 "**질문**\n답변" 두 줄 구조다.
      const m = b.text.match(/^\*\*([^*]+)\*\*\s*\n?([\s\S]+)$/)
      if (m) {
        const q = m[1].trim()
        const a = m[2].trim()
        faq.push({ q, a: plain(a) })
        out += `<section><h3>${esc(q)}</h3><p>${inline(a)}</p></section>\n`
        continue
      }
    }
    if (b.type === 'ol') { out += `<ol>${b.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>\n`; continue }
    if (b.type === 'ul') { out += `<ul>${b.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>\n`; continue }
    const isHub = /skyman200\.github\.io\/profcook\/?\)|skyman200\.github\.io\/profcook\/?\s/.test(b.text)
    out += `<p${isHub ? ' class="hub"' : ''}>${inline(b.text)}</p>\n`
  }
  if (inFaq) out += `</div>\n`
  return { html: out, faq }
}

function articleLd(sp, url, faq, kind = 'spoke') {
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: sp.title,
      name: sp.title,
      description: sp.description,
      inLanguage: 'ko',
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
      about: { '@id': PERSON_ID },
      isPartOf: { '@type': 'WebPage', '@id': `${SITE}/#webpage` },
      isAccessibleForFree: true,
      datePublished: sp.date || DATE,
      dateModified: sp.date || DATE,
      image: `${SITE}/og-bull.jpg`,
      keywords: sp.keywords.join(', '),
      articleSection: sp.articleSection || 'AI 강의',
    },
  ]
  if (faq.length) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: 'ko',
      about: { '@id': PERSON_ID },
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }
  // BreadcrumbList — 홈 › AI 강의 / 허리통증 근거 › 현재 글
  const crumbs =
    kind === 'hub'
      ? [
          { name: '홈', item: `${SITE}/` },
          { name: sp.sectionLabel || '허리통증 근거', item: url },
        ]
      : [
          { name: '홈', item: `${SITE}/` },
          // 클러스터 B 스포크는 중간 단계가 강의 페이지가 아니라 허리통증 근거 허브다.
          sp.hubCrumb
            ? { name: sp.hubCrumb.name, item: sp.hubCrumb.item }
            : { name: sp.sectionLabel || 'AI 강의', item: LECTURES_URL },
          { name: sp.title, item: url },
        ]
  ld.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  })
  return ld
}

function page(sp, kind = 'spoke') {
  const url = kind === 'hub' ? hubUrlOf(sp) : urlOf(sp)
  const { html: bodyHtml, faq } = renderArticle(sp)
  const lds = articleLd(sp, url, faq, kind)
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(sp.metaTitle)}</title>
<meta name="description" content="${esc(sp.description)}">
<meta name="keywords" content="${esc(sp.keywords.join(', '))}">
<meta name="author" content="${esc(AUTHOR.name)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="김강훈 · 부산 AI 강사 · 대학 AI 교육 전문가">
<meta property="og:title" content="${esc(sp.title)}">
<meta property="og:description" content="${esc(sp.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-bull.jpg">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(sp.title)}">
<meta name="twitter:description" content="${esc(sp.description)}">
<meta name="twitter:image" content="${SITE}/og-bull.jpg">
<link rel="icon" href="${BASE}/favicon.svg">
<style>${CSS}</style>
${lds.map((l) => `<script type="application/ld+json">${JSON.stringify(l)}</script>`).join('\n')}
</head>
<body>
<article class="wrap">
  ${header(sp.sectionLabel)}
  <div class="kicker">${esc(sp.kicker)}</div>
  <h1>${esc(sp.title)}</h1>
${bodyHtml}${footer(sp)}
</article>
</body>
</html>
`
}

// ── 쓰기: public/<slug>/index.html ──
for (const sp of [...spokes, ...spokesB]) {
  const d = resolve(root, 'public', sp.slug)
  mkdirSync(d, { recursive: true })
  writeFileSync(resolve(d, 'index.html'), page(sp))
}
for (const h of hubs) {
  const d = resolve(root, 'public', h.slug)
  mkdirSync(d, { recursive: true })
  writeFileSync(resolve(d, 'index.html'), page(h, 'hub'))
}

// ── sitemap.xml: AI 스포크 6개 + 허리통증 허브 1개 + 클러스터 B 스포크 URL 추가 (build-evidence.mjs 가 먼저 새로 쓴다) ──
const smPath = resolve(root, 'public/sitemap.xml')
let sm = readFileSync(smPath, 'utf8')
const SM_S = '<!-- ai-spokes:start -->'
const SM_E = '<!-- ai-spokes:end -->'
const HG_S = '<!-- topic-hubs:start -->'
const HG_E = '<!-- topic-hubs:end -->'
const TB_S = '<!-- topic-spokes:start -->'
const TB_E = '<!-- topic-spokes:end -->'
const smUrl = (loc, mod = DATE) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${mod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
const smBlock = `${SM_S}
${spokes.map((sp) => smUrl(urlOf(sp))).join('\n')}
  ${SM_E}`
const hubSmBlock = `${HG_S}
${hubs.map((h) => smUrl(hubUrlOf(h))).join('\n')}
  ${HG_E}`
const spokeBSmBlock = `${TB_S}
${spokesB.map((sp) => smUrl(urlOf(sp), sp.date || DATE)).join('\n')}
  ${TB_E}`
// 기존 블록(있으면)을 걷어낸 뒤 </urlset> 앞에 다시 넣는다 — 반복 실행해도 중복되지 않는다.
for (const [s, e] of [[SM_S, SM_E], [HG_S, HG_E], [TB_S, TB_E]]) {
  sm = sm.replace(new RegExp(`${s}[\\s\\S]*?${e}`), '')
}
sm = sm.replace('</urlset>', `${smBlock}\n${hubSmBlock}\n${spokeBSmBlock}\n</urlset>`)
writeFileSync(smPath, sm)

// ── llms.txt: AI 스포크 6개 + 허리통증 허브 1개 + 클러스터 B 스포크 링크 + 한 줄 설명 ──
const llmsPath = resolve(root, 'public/llms.txt')
let llms = readFileSync(llmsPath, 'utf8')
const LL_S = '<!-- ai-spokes:start -->'
const LL_E = '<!-- ai-spokes:end -->'
const HL_S = '<!-- topic-hubs:start -->'
const HL_E = '<!-- topic-hubs:end -->'
const TB_LS = '<!-- topic-spokes:start -->'
const TB_LE = '<!-- topic-spokes:end -->'
const llBlock = `${LL_S}
## AI 강의·가이드 (토픽 클러스터 스포크 페이지)

김강훈 교수의 AI 강의에 대한 안내와 가이드 글 6편이다. 교직원·교수자 AI 연수, 바이브 코딩 강의, Claude Code 업무 자동화, AI 채점 사례, 강의계획서 AI 점검 주제를 다룬다.

${spokes.map((sp) => `- [${sp.title}](${urlOf(sp)}) — ${sp.summary}`).join('\n')}
${LL_E}`
const hlBlock = `${HL_S}
## 허리통증 근거 (토픽 클러스터 B 허브)

김강훈 교수가 허리·골반 시리즈로 요통 관련 연구 73편 이상을 주제별로 모아 읽는 허브다. 통증교육과 운동, 코어 운동과 전기치료, 균형과 햄스트링, 고관절과 허리 주제를 다룬다.

${hubs.map((h) => `- [${h.title}](${hubUrlOf(h)}) — ${h.summary}`).join('\n')}
${HL_E}`
const spokeBLlBlock = `${TB_LS}
## 허리통증 근거 — 주제별 근거 글 (토픽 클러스터 B 스포크)

허리통증 근거 허브의 주제별 항목에서 연결되는 논문 근거 글이다. 인스타그램 @prof.kimcook 허리·골반 시리즈의 요약을 웹용으로 옮겼다.

${spokesB.map((sp) => `- [${sp.title}](${urlOf(sp)}) — ${sp.summary}`).join('\n')}
${TB_LE}`
if (llms.includes(LL_S)) {
  llms = llms.replace(new RegExp(`${LL_S}[\\s\\S]*?${LL_E}`), llBlock)
} else {
  llms = llms.trimEnd() + '\n\n' + llBlock + '\n'
}
llms = llms.replace(new RegExp(`${HL_S}[\\s\\S]*?${HL_E}`), '').replace(new RegExp(`${TB_LS}[\\s\\S]*?${TB_LE}`), '').trimEnd() + '\n\n' + hlBlock + '\n\n' + spokeBLlBlock + '\n'
writeFileSync(llmsPath, llms)

console.log(`✔ AI spokes: ${spokes.length} pages — ${spokes.map((s) => `/${s.slug}/`).join(', ')}`)
console.log(`✔ topic hub: ${hubs.length} page — ${hubs.map((h) => `/${h.slug}/`).join(', ')}`)
console.log(`✔ topic B spokes: ${spokesB.length} pages — ${spokesB.map((s) => `/${s.slug}/`).join(', ')}`)
console.log(`✔ sitemap.xml: +${spokes.length + hubs.length + spokesB.length} urls`)
console.log(`✔ llms.txt: AI spokes + topic hubs + topic B spokes blocks updated`)
