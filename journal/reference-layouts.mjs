// Reference-led presentation of existing published records. Routes, dates,
// counts and artwork always come from the publication, never from mock data.
import {escapeHtml as esc} from '../../modules/shared.mjs';
import {recordsInCollection} from '../../engine/site-organization.mjs';
import {blogExcerpt} from './blog-presets.mjs';
import {legisIcon,legisArtStyle,legisArtNumbers,legisArtPath} from './legis-art.mjs';

export const referenceSites=new Set(['xsime','piggytuck','personal','pets','legis','metho','enter','xsiching','study']);
// Every page of a reference site loads its reference stylesheet, the site's single visual
// source; only these pages also take the reference layout (`data-design`). xsiching keeps
// its own folio homepage, styled by rules that do not require `data-design`.
export function referencePage(site,path){
  return referenceSites.has(site.id)&&!(site.id==='xsiching'&&path==='/');
}
// The site's eyepatch piglet (from its logo) as a felt toy, waving from the top of its planet.
const petsMascot='<img class="pt-pig" src="/design/pets-pig.webp" alt="" width="800" height="870" loading="eager" decoding="async">';
export function referenceHome({site,records,sections,directory,pictureRatio=()=>undefined}){
  const recent=records.slice().sort((a,b)=>String(b.publication.date||'').localeCompare(String(a.publication.date||''))||a.id.localeCompare(b.id));
  const first=recent.find(r=>r.media?.length)||recent[0];
  const sectionName=r=>sections.find(s=>s.id===r.collectionId)?.name||'';
  const image=(r,cls='ref-cover')=>r?.media?.[0]?`<img class="${cls}" src="${esc(r.media[0].src)}" alt="${esc(r.media[0].alt||'')}" width="720" height="450" loading="lazy" decoding="async">`:'';
  const meta=r=>`<div class="entry-meta"><span>${esc(sectionName(r))}</span><time>${esc(r.publication.date||'')}</time></div>`;
  const card=r=>`<article class="ref-card">${r.media?.length?`<a href="${esc(r.route)}" tabindex="-1" aria-hidden="true">${image(r)}</a>`:''}<div class="ref-copy">${meta(r)}<h2><a href="${esc(r.route)}">${esc(r.title)}</a></h2><p>${esc(blogExcerpt(r))}</p><a class="read" href="${esc(r.route)}">阅读全文 →</a></div></article>`;
  const entry=r=>`<article class="ref-entry">${meta(r)}<h2><a href="${esc(r.route)}">${esc(r.title)}</a></h2><p>${esc(blogExcerpt(r))}</p></article>`;
  const heading=(title,href='/archive/')=>`<div class="section-heading"><h2>${title}</h2><a href="${href}">查看全部 →</a></div>`;
  const count=s=>recordsInCollection({records,collections:sections},s.id).length;
  const topics=`<nav class="ref-topics" aria-label="内容栏目">${sections.map(s=>`<a href="${esc(s.route)}">${esc(s.name)}<small>${count(s)}</small></a>`).join('')}</nav>`;
  switch(site.id){
    case 'xsime':return `<section class="ime-product-hero"><p class="eyebrow">XSIME · 犀术输入法</p><h1>每一次输入，<br>都更顺手。</h1><p>从熟悉的拼音，到自己的输入方案。</p><div class="ime-actions"><a class="ref-button" href="/projects/xsime/">安装与下载</a><a href="${esc(sections.find(s=>s.id==='tutorials')?.route||'/archive/')}">查看使用教程 →</a></div><div class="ime-device-stage"><figure><img src="/design/xsime-typing.png" alt="犀术 IME 拼音键盘界面" width="390" height="844"><figcaption>拼音输入</figcaption></figure><figure><img src="/design/xsime-ninekey.png" alt="犀术 IME 九宫格键盘界面" width="390" height="844"><figcaption>九宫格输入</figcaption></figure><div><h2>找到自己的输入节奏</h2><p>方案、外观与使用方法，<br>按你的习惯慢慢调整。</p><a href="/projects/xsime/">了解犀术 IME →</a></div></div></section>${directory}${heading('开发与使用记录')}${recent.slice(0,4).map(entry).join('')}`;
    case 'pets':{
      // Picture almanac. Every picture box takes its picture's own shape (less
      // the site-name band at the foot of published pictures), so differently
      // shaped pictures are never cropped to one box: the newest cat and dog sit
      // on equal mats, stories form justified rows, exotic pets sit on equal mats.
      const withPhoto=r=>r?.media?.length;
      const ratio=r=>{const value=withPhoto(r)&&pictureRatio(r.media[0].src);return Number.isFinite(value)?Math.min(2.4,Math.max(.55,value)):4/3;};
      const box=r=>(ratio(r)/.96).toFixed(4);
      const photo=(r,eager=false)=>withPhoto(r)?`<img src="${esc(r.media[0].src)}" alt="${esc(r.media[0].alt||'')}" width="1000" height="${Math.round(1000/ratio(r))}" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async">`:'';
      const chip=r=>`<span class="pt-chip" data-section="${esc(r.collectionId||'')}">${esc(sectionName(r))}</span>`;
      const cat=recent.find(r=>r.collectionId==='daily-cat'&&withPhoto(r)),dog=recent.find(r=>r.collectionId==='daily-dog'&&withPhoto(r));
      // Card titles are short centred lines: they may break between words, not inside one.
      const words=new Intl.Segmenter('zh',{granularity:'word'}),byWord=text=>[...words.segment(text)].map((part,i)=>(i&&part.isWordLike?'<wbr>':'')+esc(part.segment)).join('');
      // The two cards beside the piglet are twins: same size, a line saying what
      // the card is, then the whole picture mounted on a square mat.
      const daily=(r,label)=>r?`<a class="pt-daily" data-section="${esc(r.collectionId||'')}" style="--ar:${box(r)}" href="${esc(r.route)}"><b class="pt-label">${esc(label)}</b><span class="pt-photo">${photo(r,true)}</span><h2>${byWord(r.title)}</h2><time>${esc(r.publication.date||'')}</time></a>`:'';
      // The slogan may only break after its comma, never inside a phrase.
      const slogan=String(site.slogan||site.name).split(/(?<=，)|(?<=,)(?=\s)/).map(part=>`<span>${esc(part.trim())}</span>`).join(/，/.test(site.slogan||'')?'':' ');
      const shown=new Set([cat,dog].filter(Boolean));
      // Every recent story can appear here, with or without a picture; exotic
      // pets with pictures have their own index below.
      const stories=recent.filter(r=>!shown.has(r)&&!(r.collectionId==='exotic-pets'&&withPhoto(r))).slice(0,6);
      // One tile per species: several articles can cover the same animal.
      const speciesName=r=>{const head=r.title.split(/[：:]/)[0].trim(),short=head.split('的')[0];return short.length>=2&&short.length<=8?short:head;},seen=new Set();
      const exotic=recent.filter(r=>r.collectionId==='exotic-pets'&&withPhoto(r)&&!seen.has(speciesName(r))&&seen.add(speciesName(r))).slice(0,8);
      // Gallery: each story is its picture at its own shape, in justified rows of
      // three, with chip, title and summary below it.
      const story=r=>`<a class="pt-card" data-section="${esc(r.collectionId||'')}" style="--ar:${box(r)}" href="${esc(r.route)}">${withPhoto(r)?`<span class="pt-photo">${photo(r)}</span>`:''}<div class="pt-copy">${chip(r)}<h3>${esc(r.title)}</h3><p>${esc(blogExcerpt(r))}</p></div></a>`;
      const gallery=[];for(let i=0;i<stories.length;i+=3)gallery.push(`<div class="pt-row">${stories.slice(i,i+3).map(story).join('')}</div>`);
      // Specimen cards: one size for all, each picture whole on its mat.
      const tile=r=>`<a class="pt-tile" data-section="exotic-pets" style="--ar:${box(r)}" href="${esc(r.route)}"><span class="pt-photo">${photo(r)}</span><b>${byWord(speciesName(r))}</b></a>`;
      const exoticRoute=sections.find(s=>s.id==='exotic-pets')?.route||'/archive/';
      return `<section class="pt-hero"><div class="pt-greeting"><h1>${slogan}</h1><p>${esc(site.description||'')}</p></div><div class="pt-stage">${daily(cat,'猫咪图鉴')}${petsMascot}${daily(dog,'狗狗图鉴')}</div></section><nav class="pt-sections" aria-label="内容栏目">${sections.map(s=>`<a class="pt-section" data-section="${esc(s.id)}" href="${esc(s.route)}"><b>${esc(s.name)}</b><small>${esc(s.description||'')}</small><em>${count(s)} 篇</em></a>`).join('')}</nav><section class="pt-block" aria-labelledby="pt-latest"><div class="pt-head"><h2 id="pt-latest">最近的故事</h2><a href="/archive/">全部文章 →</a></div><div class="pt-gallery">${gallery.join('')}</div></section>${exotic.length?`<section class="pt-block pt-band" aria-labelledby="pt-exotic"><div class="pt-head"><h2 id="pt-exotic">异宠图鉴</h2><a href="${esc(exoticRoute)}">查看全部 →</a></div><div class="pt-tiles">${exotic.map(tile).join('')}</div></section>`:''}${directory}`;
    }
    case 'legis':{
      // Picture magazine in issues: every publication date is an issue. Its lead
      // fills the opening, the newest work of each other section follows as
      // coloured panels, then the section lists and the past issues. Pictures are
      // the section scenes of legis-art.mjs; an article's own photos stay in it.
      const dates=[...new Set(recent.map(r=>r.publication.date).filter(Boolean))];
      const issueNo=d=>dates.length-dates.indexOf(d),longDate=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||'');return m?`${m[1]} 年 ${Number(m[2])} 月 ${Number(m[3])} 日`:esc(d||'');};
      const lead=recent[0];if(!lead)return null;
      const numbers=legisArtNumbers(records),number=r=>numbers.get(r.id)||0;
      // The lead's drawing fills its band closely; its ground carries on to both edges.
      const LEAD_VIEW='#svgView(viewBox(0,14,320,218))';
      const art=(r,eager=false)=>`<img src="${esc(legisArtPath(r.collectionId,number(r)))}${eager?LEAD_VIEW:''}" alt="" width="640" height="480" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async">`;
      const panels=sections.filter(s=>s.id!==lead.collectionId).map(s=>recent.find(r=>r!==lead&&r.collectionId===s.id)).filter(Boolean).sort((x,y)=>recent.indexOf(x)-recent.indexOf(y)).slice(0,3);
      const panel=r=>`<article class="lx-panel"><a class="lx-art" href="${esc(r.route)}" tabindex="-1" aria-hidden="true">${art(r)}</a><div><p class="lx-section">${legisIcon(r.collectionId)}${esc(sectionName(r))}</p><h2><a href="${esc(r.route)}">${esc(r.title)}</a></h2><p class="lx-text">${esc(blogExcerpt(r))}</p></div></article>`;
      const list=s=>{const items=recent.filter(r=>r.collectionId===s.id).slice(0,4);return `<section class="lx-list"><h2><a href="${esc(s.route)}"><span class="lx-tile">${legisIcon(s.id)}</span>${esc(s.name)}</a></h2><ul>${items.map(r=>`<li><a href="${esc(r.route)}">${esc(r.title)}</a></li>`).join('')}</ul><a class="lx-more" href="${esc(s.route)}">全部 ${count(s)} 篇</a></section>`;};
      const past=dates.slice(1,7).map(d=>{const items=recent.filter(r=>r.publication.date===d);return `<li><h3>第 ${issueNo(d)} 期</h3><p><time datetime="${esc(d)}">${longDate(d)}</time><span>${items.length} 篇</span></p><ul>${items.slice(0,3).map(r=>`<li>${legisIcon(r.collectionId)}<a href="${esc(r.route)}">${esc(r.title)}</a></li>`).join('')}</ul></li>`;}).join('');
      return `<article class="lx-hero" style="${legisArtStyle(lead.collectionId,number(lead))}"><div class="lx-band"><a class="lx-art" href="${esc(lead.route)}" tabindex="-1" aria-hidden="true">${art(lead,true)}</a><div class="lx-motto"><p>第 ${issueNo(lead.publication.date)} 期</p>${site.slogan?`<p class="lx-slogan">${esc(site.slogan).replace(/([，,])\s*/,'$1<br>')}</p>`:''}<p>${longDate(lead.publication.date)}</p></div></div><div class="lx-title"><p class="lx-section">${legisIcon(lead.collectionId)}${esc(sectionName(lead))}</p><h1><a href="${esc(lead.route)}">${esc(lead.title)}</a></h1></div><p class="lx-text">${esc(blogExcerpt(lead))}</p></article>${panels.length?`<div class="lx-panels">${panels.map(panel).join('')}</div>`:''}<div class="lx-lists">${sections.map(list).join('')}</div>${past?`<section class="lx-past" aria-labelledby="lx-past-title"><h2 id="lx-past-title"><span class="lx-tile">${legisIcon('issues')}</span>往期</h2><ol>${past}</ol><a class="lx-more" href="/archive/">浏览全部文章</a></section>`:''}${directory}`;
    }
    case 'metho':{
      // Lab-notebook home: one figure-led lead, a numbered table of contents
      // and a dated log. The lead picture is the first paint, so it is eager.
      const lead=first?`<a class="mx-figure" href="${esc(first.route)}"><figure>${first.media?.length?`<img src="${esc(first.media[0].src)}" alt="${esc(first.media[0].alt||'')}" width="720" height="450" loading="eager" fetchpriority="high" decoding="async">`:''}<figcaption><span>图 1 · 最新图解</span><strong>${esc(first.title)}</strong></figcaption></figure></a>`:'';
      const latest=recent[0]?.publication.date||'';
      const contents=sections.map((s,i)=>`<li><a href="${esc(s.route)}"><span class="mx-num">${String(i+1).padStart(2,'0')}</span><strong>${esc(s.name)}</strong><small>${esc(s.description||'')}</small><em>${count(s)} 篇</em></a></li>`).join('');
      const log=recent.slice(0,8).map(r=>`<li><time>${esc(r.publication.date||'')}</time><span>${esc(sectionName(r))}</span><a href="${esc(r.route)}"><strong>${esc(r.title)}</strong><small>${esc(blogExcerpt(r))}</small></a></li>`).join('');
      return `<section class="mx-hero"><div class="mx-hero-copy"><p class="mx-kicker"><span>METHODS</span>研究方法 · 统计与实验</p><h1>仪式可以模仿，<br><mark>理解</mark>无法伪装。</h1><p class="mx-lede">概念、假设、步骤与结果解释，用可以复算的例子读懂研究方法。</p><div class="mx-actions"><a class="mx-button" href="/archive/">开始阅读</a><a href="#contents">按主题浏览 ↓</a></div><dl class="mx-stats"><div><dt>文章</dt><dd>${records.length}</dd></div><div><dt>主题</dt><dd>${sections.length}</dd></div><div><dt>最近更新</dt><dd>${esc(latest)}</dd></div></dl></div>${lead}</section><section class="mx-contents" id="contents" aria-labelledby="mx-contents-title"><h2 class="mx-label" id="mx-contents-title">目录 <span>CONTENTS</span></h2><ol>${contents}</ol></section><section class="mx-log" aria-labelledby="mx-log-title"><div class="mx-log-head"><h2 class="mx-label" id="mx-log-title">最近更新 <span>LOG</span></h2><a href="/archive/">全部文章 →</a></div><ol>${log}</ol></section>${directory}`;
    }
    case 'enter':{
      // Wayfinding: the site is a gateway, so each section is a coloured line,
      // its latest articles are stops, and the newest arrivals form a board.
      const no=s=>sections.indexOf(s)+1,md=d=>(/^\d{4}-(\d{2}-\d{2})$/.exec(d||'')||[])[1]||esc(d||'');
      const chips=sections.map(s=>`<a class="gx-chip" data-line="${esc(s.id)}" href="${esc(s.route)}"><b>${no(s)}</b>${esc(s.name)}<small>${count(s)}</small></a>`).join('');
      const line=s=>{const stops=recent.filter(r=>r.collectionId===s.id).slice(0,5);return `<section class="gx-line" data-line="${esc(s.id)}"><a class="gx-line-name" href="${esc(s.route)}"><b>${no(s)}</b><span><strong>${esc(s.name)}</strong><small>${esc(s.description||'')}</small></span></a><ol class="gx-stops">${stops.map(r=>`<li><a href="${esc(r.route)}"><span>${esc(r.title)}</span><time>${esc(r.publication.date||'')}</time></a></li>`).join('')}</ol><a class="gx-terminal" href="${esc(s.route)}">全部 ${count(s)} 篇 →</a></section>`;};
      const thumb=r=>r.media?.[0]?`<img src="${esc(r.media[0].src)}" alt="" width="160" height="100" loading="lazy" decoding="async">`:'';
      const arrival=r=>{const s=sections.find(x=>x.id===r.collectionId);return `<li data-line="${esc(r.collectionId)}"><time datetime="${esc(r.publication.date||'')}">${md(r.publication.date)}</time><span class="gx-badge">${s?`<b>${no(s)}</b>`:''}${esc(sectionName(r))}</span><a href="${esc(r.route)}"><strong>${esc(r.title)}</strong><small>${esc(blogExcerpt(r))}</small></a>${thumb(r)}</li>`;};
      return `<section class="gx-sign"><p class="gx-kicker">${esc(site.name)} · ENTER</p><h1>要去哪里？</h1><p class="gx-slogan">${esc(site.slogan||site.description||'')}</p><form class="gx-search" action="/archive/" role="search"><label for="resource-query">搜索资源</label><input id="resource-query" name="q" type="search" placeholder="工具、检索入口、论坛或课程"><button type="submit">出发</button></form><nav class="gx-legend" aria-label="内容栏目">${chips}</nav></section><section class="gx-map" aria-labelledby="gx-map-title"><h2 class="gx-label" id="gx-map-title">线路图 <span>LINES</span></h2><div class="gx-lines">${sections.map(line).join('')}</div></section><section class="gx-board" aria-labelledby="gx-board-title"><h2 class="gx-label" id="gx-board-title">最近到站 <span>ARRIVALS</span></h2><ol>${recent.slice(0,8).map(arrival).join('')}</ol><a class="gx-more" href="/archive/">全部文章 →</a></section>${directory}`;
    }
    case 'study':return `<section class="ref-title"><h1>学习资源</h1><p>选择一个方向，从已有课程和资料开始。</p></section><div class="learn-grid">${sections.map((s,i)=>{const items=recordsInCollection({records,collections:sections},s.id),r=items.find(x=>x.media?.length);return `<a class="learn-course course-${i}" href="${esc(s.route)}">${image(r)}<div><h2>${esc(s.name)}</h2><p>${esc(s.description||'')}</p><small>查看 ${items.length} 篇资料 →</small></div></a>`;}).join('')}</div>${heading('最近收录')}<div class="ref-grid">${recent.slice(0,4).map(card).join('')}</div>${directory}`;
    default:return null;
  }
}
