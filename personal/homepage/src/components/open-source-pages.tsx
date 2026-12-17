import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/site-content';
import { localePath, projectCopy } from '@/lib/project-content';
import { featuredMedia, heroes, openCopy, releasesUrl, schools, starsAsOf, type FeaturedSlug } from '@/lib/open-source';
import { PortfolioFrame } from './portfolio-frame';

type Text = Record<Locale, string>;
const t = (zh: string, en: string, ja: string, fr: string, es: string): Text => ({ zh, en, ja, fr, es });

const flow = [
  [t('资料库', 'Library', '資料庫', 'Bibliothèque', 'Biblioteca'), t('一个库收齐所有来源', 'One library holds every source', 'すべての出典をひとつの庫に', 'Une bibliothèque pour toutes les sources', 'Una biblioteca para todas las fuentes')],
  [t('项目', 'Projects', 'プロジェクト', 'Projets', 'Proyectos'), t('多个项目取用同一个库', 'Many projects draw on it', '複数のプロジェクトが同じ庫を使う', 'Plusieurs projets y puisent', 'Varios proyectos la usan')],
  [t('稿件', 'Manuscript', '原稿', 'Manuscrit', 'Manuscrito'), t('每次改动都是可回退的版本', 'Every change is a version you can roll back', '変更はすべて戻せる版になる', 'Chaque modification est une version réversible', 'Cada cambio es una versión reversible')],
  [t('PDF · Word', 'PDF · Word', 'PDF · Word', 'PDF · Word', 'PDF · Word'), t('由固定输入构建', 'Built from fixed inputs', '固定の入力から構築', 'Produits à partir d’entrées fixes', 'Generados a partir de entradas fijas')],
] as const;

export function HeroSelect({ locale, size = 200 }: { locale: Locale; size?: number }) {
  return <ol className="hero-select">{heroes.map((hero, index) => <li className={index === 0 ? 'px-o is-selected' : 'px'} key={hero.id}>
    <span className="hero-tag">P{index + 1}</span>
    <Image className="pixelated" src={hero.image} alt={`${hero.name[locale]} · ${hero.animal[locale]}`} width={size} height={size} unoptimized />
    <b>{hero.name[locale]}</b><span className="hero-kind">{hero.animal[locale]} ◆ {hero.weapon[locale]}</span><span className="hero-line">{hero.line[locale]}</span>
  </li>)}</ol>;
}

export function WorkbenchFlow({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  return <ol className={`workbench-flow${compact ? ' is-compact' : ''}`} aria-label="Scholay Workbench">{flow.map(([name, note], i) => <li key={name.en} className={i === 2 ? 'px-c is-key' : 'px'}><b>{name[locale]}</b>{!compact && <span>{note[locale]}</span>}</li>)}</ol>;
}

const page = {
  zh: { home: '首页', work: '开源项目', screens: '游戏画面', pillars: '四根支柱', roster: '四名英雄', rosterNote: '牛犀犀是 Scholay 的吉祥物。每名英雄 6 个流派。', schoolsTitle: '三条主干，24 个流派', schoolsNote: '每名英雄 6 个流派，分在三条主干下；四名英雄共 24 个。', get: '下载试玩', getNote: '可玩版本在 GitHub Releases。源码公开，采用社区创作许可。', source: '源码', repo: '仓库', stars: '星标', engine: '引擎', platform: '平台', license: '许可', licenseValue: '社区创作许可', flowTitle: '从资料库到成稿', rules: '它守住的三件事', shells: '同一个工作台，四种打开方式', shellsNote: '助手可以是任何讲 Agent Client Protocol 的智能体。', state: '现在的状态：早期软件', stateNote: '还在早期，为作者日常使用而写，按原样公开。欢迎试用，在 GitHub 上提 issue。', issue: '提 issue', how: '它怎么工作', view: '在 GitHub 上查看', ways: '三种用法', sitesLive: '16 个站点在线', repos: '相关仓库' },
  en: { home: 'Home', work: 'Open source', screens: 'Screens', pillars: 'Four pillars', roster: 'Four heroes', rosterNote: 'Niu Xixi is Scholay’s mascot. Each hero has six schools.', schoolsTitle: 'Three trunks, 24 schools', schoolsNote: 'Each hero has six schools under three trunks; 24 across the four heroes.', get: 'Download to play', getNote: 'Playable builds are on GitHub Releases. The source is public under a community creation license.', source: 'Source', repo: 'Repository', stars: 'Stars', engine: 'Engine', platform: 'Platforms', license: 'License', licenseValue: 'Community creation license', flowTitle: 'From library to manuscript', rules: 'Three things it keeps', shells: 'One workbench, four ways in', shellsNote: 'The assistant can be any agent that speaks the Agent Client Protocol.', state: 'State: early software', stateNote: 'Written for its author’s daily use and published as it is. Try it and open an issue on GitHub.', issue: 'Open an issue', how: 'How it works', view: 'View on GitHub', ways: 'Three ways to use it', sitesLive: '16 sites live', repos: 'Repositories' },
  ja: { home: 'ホーム', work: 'オープンソース', screens: 'ゲーム画面', pillars: '4 つの柱', roster: '4 人のヒーロー', rosterNote: '牛犀犀は Scholay のマスコット。各ヒーローに 6 流派。', schoolsTitle: '3 つの幹、24 流派', schoolsNote: '各ヒーローは 3 つの幹に 6 流派、4 人で 24 流派。', get: 'ダウンロードして遊ぶ', getNote: 'プレイ版は GitHub Releases にあります。ソースはコミュニティ創作ライセンスで公開。', source: 'ソース', repo: 'リポジトリ', stars: 'スター', engine: 'エンジン', platform: '対応', license: 'ライセンス', licenseValue: 'コミュニティ創作ライセンス', flowTitle: '資料庫から原稿まで', rules: '守っている 3 つのこと', shells: 'ひとつの作業台、4 つの入口', shellsNote: 'アシスタントは Agent Client Protocol を話すどのエージェントでも構いません。', state: '現状：初期版', stateNote: '作者の日常利用のために書かれ、そのまま公開しています。試して GitHub で issue をどうぞ。', issue: 'issue を書く', how: '仕組み', view: 'GitHub で見る', ways: '3 つの使い方', sitesLive: '16 サイト稼働中', repos: '関連リポジトリ' },
  fr: { home: 'Accueil', work: 'Open source', screens: 'Captures', pillars: 'Quatre piliers', roster: 'Quatre héros', rosterNote: 'Niu Xixi est la mascotte de Scholay. Chaque héros a six écoles.', schoolsTitle: 'Trois branches, 24 écoles', schoolsNote: 'Chaque héros a six écoles réparties en trois branches ; 24 pour les quatre héros.', get: 'Télécharger pour jouer', getNote: 'Les versions jouables sont sur GitHub Releases. Le code est public sous licence de création communautaire.', source: 'Code', repo: 'Dépôt', stars: 'Étoiles', engine: 'Moteur', platform: 'Plateformes', license: 'Licence', licenseValue: 'Licence de création communautaire', flowTitle: 'De la bibliothèque au manuscrit', rules: 'Trois principes', shells: 'Un atelier, quatre entrées', shellsNote: 'L’assistant peut être n’importe quel agent parlant l’Agent Client Protocol.', state: 'État : version précoce', stateNote: 'Écrit pour l’usage quotidien de son auteur et publié tel quel. Essayez-le et ouvrez une issue sur GitHub.', issue: 'Ouvrir une issue', how: 'Fonctionnement', view: 'Voir sur GitHub', ways: 'Trois usages', sitesLive: '16 sites en ligne', repos: 'Dépôts' },
  es: { home: 'Inicio', work: 'Código abierto', screens: 'Capturas', pillars: 'Cuatro pilares', roster: 'Cuatro héroes', rosterNote: 'Niu Xixi es la mascota de Scholay. Cada héroe tiene seis escuelas.', schoolsTitle: 'Tres ramas, 24 escuelas', schoolsNote: 'Cada héroe tiene seis escuelas en tres ramas; 24 entre los cuatro.', get: 'Descargar y jugar', getNote: 'Las versiones jugables están en GitHub Releases. El código es público con licencia de creación comunitaria.', source: 'Código', repo: 'Repositorio', stars: 'Estrellas', engine: 'Motor', platform: 'Plataformas', license: 'Licencia', licenseValue: 'Licencia de creación comunitaria', flowTitle: 'De la biblioteca al manuscrito', rules: 'Tres principios', shells: 'Un taller, cuatro entradas', shellsNote: 'El asistente puede ser cualquier agente que hable el Agent Client Protocol.', state: 'Estado: versión temprana', stateNote: 'Escrito para el uso diario de su autor y publicado tal cual. Pruébalo y abre una issue en GitHub.', issue: 'Abrir una issue', how: 'Cómo funciona', view: 'Ver en GitHub', ways: 'Tres formas de usarlo', sitesLive: '16 sitios en línea', repos: 'Repositorios' },
} as const;

const pillars = [
  [t('清版', 'Clear the stage', 'ステージ制圧', 'Nettoyer', 'Limpiar'), t('章节线性推进，房间清完才能前进；普通房、精英房，再到关底首领。', 'Linear chapters: clear each room to move on, through normal and elite rooms to a boss.', '章を順に進み、部屋を制圧して先へ。通常、精鋭、そしてボス。', 'Chapitres linéaires : chaque salle nettoyée ouvre la suivante, jusqu’au boss.', 'Capítulos lineales: limpia cada sala para avanzar hasta el jefe.')],
  [t('格斗', 'Fight', '格闘', 'Combat', 'Combate'), t('远程、近战、跳跃、翻滚互相衔接，体术流派能打出挑空追击的连段。', 'Ranged, melee, jumps and rolls chain together; martial schools juggle and slam.', '遠距離、近接、ジャンプ、回避がつながり、体術は打ち上げと追撃の連続技に。', 'Tir, mêlée, sauts et roulades s’enchaînent ; les arts martiaux jonglent et écrasent.', 'Distancia, cuerpo a cuerpo, saltos y giros se encadenan; las artes marciales elevan y aplastan.')],
  [t('魂系', 'Souls-like', 'ソウルライク', 'Façon souls', 'Tipo souls'), t('倒下后房间重开，经费掉在原地；没捡回又倒下，那份经费就永久消失。', 'Fall and the room restarts; your funds stay where you fell, lost for good if you fall again first.', '倒れると部屋がやり直しになり、資金はその場に落ちる。拾う前にまた倒れると消える。', 'Tombez et la salle recommence ; vos fonds restent sur place, perdus si vous retombez avant.', 'Si caes, la sala se reinicia; tus fondos quedan allí y se pierden si vuelves a caer.')],
  [t('构筑', 'Build', '構築', 'Builds', 'Builds'), t('文献、材料、食物分别培养三条主干，每局选一个主修流派学到终极技能。', 'Literature, materials and food feed three trunks; pick one school a run and learn it to its ultimate.', '文献、素材、食べ物で 3 つの幹を育て、毎回ひとつの流派を極める。', 'Littérature, matériaux et nourriture nourrissent trois branches ; une école par partie, jusqu’à l’ultime.', 'Literatura, materiales y comida alimentan tres ramas; elige una escuela por partida hasta su técnica final.')],
] as const;

const shots = [
  ['four-heroes', t('四名英雄同屏作战', 'Four heroes fighting on one screen', '4 人のヒーローが同じ画面で戦う', 'Quatre héros à l’écran', 'Cuatro héroes en pantalla')],
  ['rhino-lotus', t('牛犀犀的体术「莲华」：挑空', 'Niu Xixi’s martial art Lotus: the launch', '牛犀犀の体術「蓮華」：打ち上げ', 'L’art martial Lotus de Niu Xixi : l’envol', 'El arte marcial Loto de Niu Xixi: el lanzamiento')],
  ['rhino-slam', t('落地砸出冲击环', 'The slam and its shock ring', '着地の衝撃波', 'L’impact et son onde de choc', 'El golpe y su onda expansiva')],
  ['buck-ape-rig', t('巴克穿上「猿之重械」开火', 'Buck firing in the Ape Rig', 'バックが「猿の重機」で射撃', 'Buck tire dans l’Ape Rig', 'Buck dispara con el Ape Rig')],
  ['buck-relay-toss', t('巴克把空枪抛给小猴装弹', 'Buck tosses the empty gun to a little ape to reload', 'バックが空の銃を小猿に投げて装填', 'Buck lance l’arme vide à un petit singe', 'Buck lanza el arma vacía a un monito')],
] as const;

const rules = [
  [t('一个资料库', 'One library', 'ひとつの資料庫', 'Une bibliothèque', 'Una biblioteca'), t('来源只收一次，各个项目从同一个库里取用。', 'A source is kept once; every project draws on the same library.', '出典は一度だけ収め、各プロジェクトが同じ庫から使う。', 'Une source est rangée une fois ; tous les projets y puisent.', 'Cada fuente se guarda una vez; todos los proyectos la usan.')],
  [t('改动都是版本', 'Changes are versions', '変更は版になる', 'Chaque changement est une version', 'Cada cambio es una versión'), t('稿件里的每一次改动都记成可以回退的版本。', 'Every change to a manuscript is recorded as a version you can roll back.', '原稿の変更はすべて戻せる版として記録される。', 'Chaque modification du manuscrit devient une version réversible.', 'Cada cambio del manuscrito queda como versión reversible.')],
  [t('固定输入，固定输出', 'Fixed inputs, fixed outputs', '固定の入力、固定の出力', 'Entrées fixes, sorties fixes', 'Entradas fijas, salidas fijas'), t('PDF 和 Word 由固定的输入构建出来。', 'PDF and Word are built from fixed inputs.', 'PDF と Word は固定の入力から作られる。', 'PDF et Word sont produits à partir d’entrées fixes.', 'PDF y Word se generan a partir de entradas fijas.')],
] as const;

const shells = [
  ['A', t('Obsidian 插件', 'Obsidian plugin', 'Obsidian プラグイン', 'Extension Obsidian', 'Complemento de Obsidian'), 'https://github.com/scholay-academic/workbench-obsidian'],
  ['B', t('VS Code 扩展', 'VS Code extension', 'VS Code 拡張', 'Extension VS Code', 'Extensión de VS Code'), 'https://github.com/scholay-academic/workbench-vscode'],
  ['C', t('桌面应用', 'Desktop app', 'デスクトップアプリ', 'Application de bureau', 'Aplicación de escritorio'), 'https://github.com/scholay-academic/workbench-desktop'],
  ['D', t('网页面板', 'Web panel', 'Web パネル', 'Panneau web', 'Panel web'), 'https://github.com/scholay-academic/workbench-web'],
] as const;

const rssdWays = [
  [t('个人阅读与写作', 'Personal reading and writing', '個人の読書と執筆', 'Lecture et écriture personnelles', 'Lectura y escritura personal'), t('在 Windows / macOS 上订阅 RSS、读原文、选素材，结合自己的写法完成文章，草稿留在本地。', 'On Windows or macOS: subscribe to RSS, read the originals, pick material and write in your own way, with drafts kept locally.', 'Windows / macOS で RSS を購読し、原文を読み、素材を選んで自分の書き方で仕上げる。下書きはローカルに。', 'Sous Windows ou macOS : abonnez-vous au RSS, lisez les originaux, choisissez vos sources et écrivez à votre façon, brouillons en local.', 'En Windows o macOS: suscríbete a RSS, lee los originales, elige material y escribe a tu manera, con borradores locales.')],
  [t('接入内容中心', 'Connect a content center', 'コンテンツセンターにつなぐ', 'Se connecter à un centre de contenu', 'Conectar un centro de contenido'), t('集中管理需求、作品、语言版本、修订和发布记录，让自己的设备参与同一套工作。', 'Manage requests, works, language versions, revisions and publishing in one place, with your devices joining the same work.', '依頼、作品、言語版、修正、公開記録をまとめて管理し、自分の端末も同じ仕事に参加させる。', 'Gérez demandes, œuvres, versions linguistiques, révisions et publications en un seul endroit.', 'Gestiona solicitudes, obras, versiones de idioma, revisiones y publicaciones en un solo lugar.')],
  [t('持续维护多个站点', 'Run several sites', '複数サイトを運営する', 'Faire vivre plusieurs sites', 'Mantener varios sitios'), t('在桌面或 Linux 无头环境执行写作、翻译和更新，为不同领域配置独立栏目、写法与主题。', 'Write, translate and update on the desktop or headless Linux, with each field’s own sections, style and theme.', 'デスクトップやヘッドレス Linux で執筆・翻訳・更新を行い、分野ごとに栏目、書き方、テーマを設定。', 'Écrivez, traduisez et mettez à jour sur le bureau ou sous Linux sans écran, chaque domaine avec ses rubriques et son thème.', 'Escribe, traduce y actualiza en escritorio o Linux sin interfaz, cada área con sus secciones y tema.')],
] as const;

const rssdRepos = ['rssd', 'rssd-center', 'rssd-obsidian', 'rssd-themes', 'rssd-sites'];

function Crumb({ locale, name }: { locale: Locale; name: string }) {
  const p = page[locale];
  return <nav className="project-breadcrumb" aria-label="Breadcrumb"><Link href={localePath(locale)}>{p.home}</Link><span>/</span><Link href={localePath(locale) + '#work'}>{p.work}</Link><span>/</span><span aria-current="page">{name}</span></nav>;
}

function Heading({ index, title, note }: { index: string; title: string; note?: string }) {
  return <div className="px-heading"><span className="section-index">{index}</span><h2>{title}</h2>{note && <p>{note}</p>}</div>;
}

function TalesDetail({ locale }: { locale: Locale }) {
  const p = page[locale]; const f = openCopy[locale].featured['scholay-tales']; const m = featuredMedia['scholay-tales'];
  return <>
    <header className="tales-hero">
      <Image className="tales-keyart" src={m.image!} alt={m.alt[locale]} width={1600} height={900} priority unoptimized />
      <div className="tales-panel px-c"><span className="micro-label">OPEN SOURCE · UNITY</span><h1>{f.title}</h1><p className="tales-latin">SCHOLAY TALES</p><p>{f.text}</p>
        <div className="featured-actions"><a className="px-button px-o" href={releasesUrl} target="_blank" rel="noopener noreferrer">Windows x64<ArrowDown size={15} /></a><a className="px-button px-o" href={releasesUrl} target="_blank" rel="noopener noreferrer">macOS Universal<ArrowDown size={15} /></a></div>
        <small>GitHub Releases · <a href={m.url} target="_blank" rel="noopener noreferrer">{m.repo}</a> · ★ {m.stars}</small></div>
    </header>
    <section className="px-section"><Heading index="01 / GAMEPLAY" title={p.pillars} /><ol className="pillar-grid">{pillars.map(([name, text], i) => <li className="px" key={name.en}><span className="section-index">0{i + 1}</span><h3>{name[locale]}</h3><p>{text[locale]}</p></li>)}</ol></section>
    <section className="px-section"><Heading index="02 / ROSTER" title={p.roster} note={p.rosterNote} /><HeroSelect locale={locale} /></section>
    <section className="px-section"><Heading index="03 / SCHOOLS" title={p.schoolsTitle} note={p.schoolsNote} /><ol className="school-grid">{schools.map(s => <li className="px" key={s.id}><span className="micro-label">{s.id}</span><h3>{s.name[locale]}</h3><span className="school-supply">{s.supply[locale]}</span><ul>{s.branches.map(b => <li key={b.en}>{b[locale]}</li>)}</ul></li>)}</ol></section>
    <section className="px-section"><Heading index="04 / SCREENS" title={p.screens} /><div className="shot-grid">{shots.map(([file, caption], i) => <figure className={i === 0 ? 'is-wide' : undefined} key={file}><Image className="px" src={`/visuals/tales/${file}.webp`} alt={caption[locale]} width={i === 0 ? 1600 : 1280} height={i === 0 ? 900 : 720} unoptimized /><figcaption>{caption[locale]}</figcaption></figure>)}</div></section>
    <section className="px-section"><Heading index="05 / DOWNLOAD" title={p.get} note={p.getNote} />
      <div className="featured-actions"><a className="px-button px-o" href={releasesUrl} target="_blank" rel="noopener noreferrer">Windows x64<ArrowDown size={15} /></a><a className="px-button px-o" href={releasesUrl} target="_blank" rel="noopener noreferrer">macOS Universal<ArrowDown size={15} /></a><a className="px-button is-ghost px-c" href={m.url} target="_blank" rel="noopener noreferrer">{p.source}<ArrowUpRight size={15} /></a></div>
      <dl className="fact-list px"><dt>{p.repo}</dt><dd>{m.repo}</dd><dt>{p.stars}</dt><dd>★ {m.stars} · {starsAsOf}</dd><dt>{p.engine}</dt><dd>Unity</dd><dt>{p.platform}</dt><dd>Windows x64 · macOS Universal</dd><dt>{p.license}</dt><dd>{p.licenseValue}</dd></dl>
    </section>
  </>;
}

function WorkbenchDetail({ locale }: { locale: Locale }) {
  const p = page[locale]; const f = openCopy[locale].featured.workbench; const m = featuredMedia.workbench;
  return <>
    <header className="px-detail-hero"><span className="micro-label">OPEN SOURCE · {f.kicker}</span><h1>{f.title}</h1><p>{f.text}</p>
      <div className="featured-actions"><a className="px-button px-o" href={m.url} target="_blank" rel="noopener noreferrer">{p.view}<ArrowUpRight size={15} /></a><a className="px-button is-ghost px-c" href="#how">{p.how}<ArrowDown size={15} /></a></div><small>{m.repo}</small></header>
    <section className="px-section" id="how"><Heading index="01 / FLOW" title={p.flowTitle} note={p.shellsNote} /><WorkbenchFlow locale={locale} /></section>
    <section className="px-section"><Heading index="02 / RULES" title={p.rules} /><ol className="pillar-grid is-three">{rules.map(([name, text], i) => <li className="px" key={name.en}><span className="section-index">0{i + 1}</span><h3>{name[locale]}</h3><p>{text[locale]}</p></li>)}</ol></section>
    <section className="px-section"><Heading index="03 / SHELLS" title={p.shells} /><ul className="code-homes is-shells">{shells.map(([key, name, url]) => <li key={key}><a className="px hop" href={url} target="_blank" rel="noopener noreferrer"><b>{key}</b>{name[locale]}<ArrowUpRight size={14} /></a></li>)}</ul></section>
    <section className="px-section"><Heading index="04 / STATE" title={p.state} note={p.stateNote} /><a className="px-button is-ghost px-c" href={`${m.url}/issues`} target="_blank" rel="noopener noreferrer">{p.issue}<ArrowUpRight size={15} /></a></section>
  </>;
}

function RssdDetail({ locale }: { locale: Locale }) {
  const p = page[locale]; const f = openCopy[locale].featured.rssd; const m = featuredMedia.rssd;
  return <>
    <header className="px-detail-hero"><span className="micro-label">OPEN SOURCE · {f.kicker}</span><h1>{f.title}</h1><p>{f.text}</p>
      <div className="featured-actions"><a className="px-button px-o" href={`${m.url}/releases`} target="_blank" rel="noopener noreferrer">{projectCopy[locale].download}<ArrowUpRight size={15} /></a><a className="px-button is-ghost px-c" href={m.url} target="_blank" rel="noopener noreferrer">{p.view}<ArrowUpRight size={15} /></a></div><small>{m.repo} · ★ {m.stars} · {p.sitesLive}</small></header>
    <section className="px-section"><Heading index="01 / FLOW" title={p.how} /><Image className="rssd-diagram px" src={m.image!} alt={m.alt[locale]} width={960} height={420} unoptimized /></section>
    <section className="px-section"><Heading index="02 / USES" title={p.ways} /><ol className="pillar-grid is-three">{rssdWays.map(([name, text], i) => <li className="px" key={name.en}><span className="section-index">0{i + 1}</span><h3>{name[locale]}</h3><p>{text[locale]}</p></li>)}</ol></section>
    <section className="px-section"><Heading index="03 / REPOS" title={p.repos} /><ul className="code-homes">{rssdRepos.map(name => <li key={name}><a className="px hop" href={`https://github.com/scholay-rssd/${name}`} target="_blank" rel="noopener noreferrer">scholay-rssd/{name}<ArrowUpRight size={14} /></a></li>)}</ul></section>
  </>;
}

export function featuredName(locale: Locale, slug: FeaturedSlug) { return openCopy[locale].featured[slug].title; }
export function featuredSummary(locale: Locale, slug: FeaturedSlug) { return openCopy[locale].featured[slug].text; }

export function FeaturedDetail({ locale, slug }: { locale: Locale; slug: FeaturedSlug }) {
  return <PortfolioFrame locale={locale} path={`projects/${slug}`}><main className="shell project-main pixel-detail">
    <Crumb locale={locale} name={featuredName(locale, slug)} />
    {slug === 'scholay-tales' ? <TalesDetail locale={locale} /> : slug === 'workbench' ? <WorkbenchDetail locale={locale} /> : <RssdDetail locale={locale} />}
    <Link className="project-return" href={localePath(locale) + '#work'}><ArrowLeft size={17} />{openCopy[locale].back}</Link>
  </main></PortfolioFrame>;
}

