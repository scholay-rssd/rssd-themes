// 犀术智法 cover art. Every work gets one of its section's scenes in one of three
// colourings, so listings read as one illustrated magazine whatever pictures the
// articles contain. An article's own pictures stay in the article. Drawn here, no
// outside artwork; written into the release as /design/legis/<section>-<n>.svg.
const D='#06393c',P='#ffc2cc',T='#e8432e',S='#9fd8e6',W='#ffffff',G='#b9cfd2';
// ground, main shape, second shape
const COLOURS=[{g:P,a:D,b:T},{g:S,a:D,b:T},{g:D,a:P,b:T}];
const rects=(list,fill)=>`<g fill="${fill}">${list.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`;
const SCENES={
  frontiers:[
    // Scales on a chip.
    ({a,b})=>rects([100,154,208].flatMap(x=>[[x,22,14,20],[x,198,14,20]]).concat([66,114,162].flatMap(y=>[[62,y,20,14],[238,y,20,14]])),a)+`<rect x="80" y="40" width="160" height="160" fill="${a}"/><rect x="104" y="64" width="112" height="112" fill="${W}"/><path d="M160 80V160M126 98H194M138 160H182" stroke="${D}" stroke-width="7" fill="none"/><path d="M126 98L110 130H142ZM194 98L178 130H210Z" fill="${b}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/>`,
    // Smart glasses.
    ({g,a,b})=>`<path d="M28 88H146L138 144Q133 170 106 170H70Q43 170 38 144ZM174 88H292L282 144Q277 170 250 170H214Q187 170 182 144Z" fill="${a}"/><path d="M144 100Q160 88 176 100V116Q160 104 144 116Z" fill="${a}"/><path d="M44 102H132L126 140Q123 156 104 156H72Q53 156 50 140ZM188 102H276L270 140Q267 156 248 156H216Q197 156 194 140Z" fill="${g===S?W:S}"/><g fill="${b}"><circle cx="88" cy="120" r="11"/><path d="M68 156Q68 134 88 134T108 156Z"/><circle cx="232" cy="120" r="11"/><path d="M212 156Q212 134 232 134T252 156Z"/></g><circle cx="282" cy="96" r="5" fill="${W}"/><circle cx="38" cy="96" r="5" fill="${W}"/>`,
    // A page and a pointer.
    ({a,b})=>`<rect x="66" y="44" width="188" height="140" fill="${a}"/><rect x="76" y="68" width="168" height="106" fill="${W}"/><g fill="${W}"><circle cx="82" cy="56" r="4"/><circle cx="96" cy="56" r="4"/><circle cx="110" cy="56" r="4"/></g><rect x="90" y="84" width="56" height="72" fill="${S}"/>${rects([[160,86,68,9],[160,104,46,9]],G)}<rect x="160" y="128" width="68" height="24" fill="${b}"/><path d="M204 140L204 206L219 192L231 218L245 211L233 186L254 184Z" fill="${W}" stroke="${D}" stroke-width="6" stroke-linejoin="round"/>`,
  ],
  cases:[
    // Gavel.
    ({a,b})=>`<rect x="62" y="190" width="196" height="24" fill="${a}"/><path d="M104 164H216V190H104Z" fill="${b}"/><g transform="rotate(-28 160 92)"><rect x="146" y="112" width="17" height="104" fill="${W}"/><rect x="106" y="54" width="96" height="58" fill="${a}"/><rect x="94" y="46" width="17" height="74" fill="${W}"/><rect x="197" y="46" width="17" height="74" fill="${W}"/></g>`,
    // The judge's chair behind the bench.
    ({g,a,b})=>`<path d="M112 160V84Q112 34 160 34T208 84V160Z" fill="${b}"/><path d="M126 160V88Q126 50 160 50T194 88V160Z" fill="#a92516"/><rect x="28" y="146" width="264" height="16" fill="${W}"/><path d="M40 162H280V240H40Z" fill="${a}"/>${rects([[58,180,58,60],[131,180,58,60],[204,180,58,60]],g)}`,
    // Scales.
    ({a,b})=>`<path d="M152 44H168V196H152Z" fill="${a}"/><circle cx="160" cy="40" r="13" fill="${b}"/><path d="M70 66H250V78H70Z" fill="${a}"/><path d="M110 196H210V214H110Z" fill="${a}"/><path d="M82 78L52 142H112ZM238 78L208 142H268Z" fill="none" stroke="${W}" stroke-width="5" stroke-linejoin="round"/><path d="M44 142H120Q116 176 82 176T44 142Z" fill="${b}"/><path d="M200 142H276Q272 176 238 176T200 142Z" fill="${W}"/>`,
  ],
  ip:[
    // Light bulb.
    ({a,b})=>`<path d="M160 24A68 68 0 0 1 199 148V170H121V148A68 68 0 0 1 160 24Z" fill="${W}"/><path d="M160 24A68 68 0 0 1 199 148V170H160Z" fill="${b}"/>${rects([[121,178,78,14],[130,198,60,14]],a)}<circle cx="160" cy="94" r="24" fill="none" stroke="${D}" stroke-width="9"/>`,
    // A factory line.
    ({g,a,b})=>`<circle cx="262" cy="50" r="22" fill="${W}"/><path d="M42 164V92L92 62V92L142 62V92L192 62V164Z" fill="${a}"/><path d="M204 164V34H228V164Z" fill="${b}"/><rect x="204" y="50" width="24" height="13" fill="${W}"/>${rects([[60,112,26,22],[104,112,26,22],[148,112,26,22]],g)}<rect x="-1280" y="164" width="2880" height="1200" fill="${g===D?'#0f6469':D}"/><rect x="-1280" y="186" width="2880" height="8" fill="${W}"/>${rects([[18,158,34,28],[82,158,34,28],[146,158,34,28],[210,158,34,28],[274,158,34,28]],b)}${rects([[42,158,10,28],[106,158,10,28],[170,158,10,28],[234,158,10,28],[298,158,10,28]],'#a92516')}`,
    // A drawing and its pencil.
    ({a,b})=>`<rect x="62" y="40" width="172" height="168" fill="${a}"/><rect x="52" y="30" width="172" height="168" fill="${W}"/><circle cx="130" cy="112" r="46" fill="none" stroke="${D}" stroke-width="6"/><circle cx="130" cy="112" r="17" fill="${S}" stroke="${D}" stroke-width="6"/><path d="M130 46V178M64 112H196" stroke="${D}" stroke-width="2.5" stroke-dasharray="9 6"/><g transform="rotate(38 232 128)"><path d="M219 40H245V172H219Z" fill="${b}"/><path d="M219 172H245L232 200Z" fill="${P}"/><path d="M227 189H237L232 200Z" fill="${D}"/><rect x="219" y="28" width="26" height="18" fill="${S}"/></g>`,
  ],
  regulations:[
    // A sealed document.
    ({a,b})=>`<g transform="rotate(-6 160 120)"><rect x="100" y="34" width="150" height="190" fill="${a}"/><rect x="86" y="22" width="150" height="190" fill="${W}"/><rect x="106" y="44" width="110" height="16" fill="${D}"/>${rects([[106,78,110,8],[106,96,110,8],[106,114,72,8]],G)}<circle cx="194" cy="166" r="30" fill="${b}"/><circle cx="194" cy="166" r="21" fill="none" stroke="${W}" stroke-width="4"/></g>`,
    // A public building.
    ({g,a,b})=>`<path d="M160 34L286 96H34Z" fill="${b}"/><path d="M160 56L222 86H98Z" fill="${W}"/><rect x="46" y="96" width="228" height="18" fill="${a}"/>${rects([[62,114,24,76],[119,114,24,76],[177,114,24,76],[234,114,24,76]],W)}${rects([[78,114,8,76],[135,114,8,76],[193,114,8,76],[250,114,8,76]],G)}<rect x="46" y="190" width="228" height="14" fill="${a}"/><rect x="28" y="204" width="264" height="16" fill="${a}"/>`,
    // An open code of laws.
    ({a,b})=>`<path d="M36 62Q98 40 160 66Q222 40 284 62V198Q222 176 160 202Q98 176 36 198Z" fill="${a}"/><path d="M48 52Q104 34 160 58V188Q104 164 48 182Z" fill="${W}"/><path d="M272 52Q216 34 160 58V188Q216 164 272 182Z" fill="#dce9ea"/><path d="M66 78Q104 68 142 80M66 100Q104 90 142 102M66 122Q104 112 142 124M66 144Q104 134 142 146" fill="none" stroke="${G}" stroke-width="7"/><path d="M202 34H234V122L218 106L202 122Z" fill="${b}"/><path d="M178 146Q216 134 254 144" fill="none" stroke="${G}" stroke-width="7"/>`,
  ],
};
const PER_SECTION=9;
const sectionOf=id=>Object.hasOwn(SCENES,id)?id:'regulations';
export const legisArtPath=(section,n)=>`/design/legis/${sectionOf(section)}-${n%PER_SECTION}.svg`;
/** Custom properties for a page that opens with a work's cover: the picture, its ground, the colour of text on that ground, and a title band that differs from it. */
export const legisArtStyle=(section,n)=>`--lx-cover:url(${legisArtPath(section,n)});--lx-ground:${COLOURS[n%COLOURS.length].g};--lx-on-ground:${COLOURS[n%COLOURS.length].g===D?W:D};--lx-band:var(${COLOURS[n%COLOURS.length].g===P?'--lx-sky':'--lx-pink'})`;
/** Neighbouring numbers change both the scene and the colouring. */
export function legisArtSvg(section,n){
  const c=COLOURS[n%3],scene=SCENES[sectionOf(section)][(n+Math.floor(n%PER_SECTION/3))%3];
  // No width or height, and a ground far wider than the drawing: a wide box then shows more ground, not a crop.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect x="-1280" y="-960" width="2880" height="2160" fill="${c.g}"/>${scene(c)}</svg>`;
}
export function legisArtFiles(){
  return Object.fromEntries(Object.keys(SCENES).flatMap(s=>Array.from({length:PER_SECTION},(_,n)=>[legisArtPath(s,n).slice(1),legisArtSvg(s,n)])));
}
/** Numbers each work within its section from the oldest, so a new work never changes an older one's cover. */
export function legisArtNumbers(records){
  const next=new Map(),numbers=new Map();
  for(const r of records.slice().sort((a,b)=>String(a.publication?.date||'').localeCompare(String(b.publication?.date||''))||b.id.localeCompare(a.id))){
    const section=sectionOf(r.collectionId),n=next.get(section)||0;next.set(section,n+1);numbers.set(r.id,n);
  }
  return numbers;
}

// Small signs for the same four sections, in the text's own colour, and one for past issues.
const ICONS={
  frontiers:'<path fill-rule="evenodd" d="M6 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm3 4v6h6V9z"/><path d="M8 1.5h2V4H8zM14 1.5h2V4h-2zM8 20h2v2.5H8zM14 20h2v2.5h-2zM1.5 8H4v2H1.5zM1.5 14H4v2H1.5zM20 8h2.5v2H20zM20 14h2.5v2H20z"/>',
  cases:'<path d="M3 20h12v2.5H3z"/><g transform="rotate(-45 12 9)"><path d="M7.5 5.5h9v7h-9zM5 4h2v10H5zM17 4h2v10h-2zM10.9 13.5h2.2V24h-2.2z"/></g>',
  ip:'<path d="M12 1.5a7.2 7.2 0 0 1 4 13.2V17H8v-2.3A7.2 7.2 0 0 1 12 1.5zM8 18.3h8v1.9H8zM9.5 21.3h5v1.7h-5z"/>',
  regulations:'<path fill-rule="evenodd" d="M5 1.5h10l4.5 4.5V22.5H5zM8 8v1.800h8V8zm0 4v1.800h8V12zm0 4v1.800h5V16z"/>',
  issues:'<path d="M6 1.5h12v2H6zM4 5h16v2H4z"/><path fill-rule="evenodd" d="M2.5 8.5h19v14h-19zM6 12v2h12v-2zm0 4.5v2h8v-2z"/>',
};
export const legisIcon=id=>`<svg class="lx-icon" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">${ICONS[id]||ICONS.regulations}</svg>`;
