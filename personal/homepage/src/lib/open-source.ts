import type { Locale } from './site-content';

// Open-source work shown on the homepage. Star counts are a dated snapshot, not live data.
export const starsAsOf = '2026-12-17';

export const featuredSlugs = ['scholay-tales', 'rssd', 'workbench'] as const;
export type FeaturedSlug = (typeof featuredSlugs)[number];
export const isFeaturedSlug = (slug: string): slug is FeaturedSlug => featuredSlugs.includes(slug as FeaturedSlug);

type Text = Record<Locale, string>;
const t = (zh: string, en: string, ja: string, fr: string, es: string): Text => ({ zh, en, ja, fr, es });

export const heroes = [
  { id: 'rhino', image: '/visuals/heroes/rhino.webp', name: t('牛犀犀', 'Niu Xixi', '牛犀犀', 'Niu Xixi', 'Niu Xixi'), animal: t('犀牛', 'Rhino', 'サイ', 'Rhinocéros', 'Rinoceronte'), weapon: t('书包投球', 'Schoolbag throw', 'カバン投げ', 'Lancer de cartable', 'Lanzamiento de mochila'), line: t('弹药无限，投球手感扎实，召唤和载具最多', 'Endless ammo, solid throws, the most summons and vehicles', '弾数無限。投げ心地が良く、召喚と乗り物が最も多い', 'Munitions infinies, lancers solides, le plus d’invocations et de véhicules', 'Munición infinita, lanzamientos sólidos, más invocaciones y vehículos') },
  { id: 'gorilla', image: '/visuals/heroes/gorilla.webp', name: t('巴克', 'Buck', 'バック', 'Buck', 'Buck'), animal: t('大猩猩', 'Gorilla', 'ゴリラ', 'Gorille', 'Gorila'), weapon: t('双管霰弹枪', 'Double-barrel shotgun', '二連ショットガン', 'Fusil à deux canons', 'Escopeta de dos cañones'), line: t('一枪 9 颗弹丸，两发后需要装弹，全队最壮', '9 pellets a shot, reloads after two, the toughest of the team', '一発 9 粒、2 発ごとに装填。チームで最もタフ', '9 plombs par tir, recharge après deux, le plus robuste', '9 perdigones por disparo, recarga tras dos, el más fuerte') },
  { id: 'giraffe', image: '/visuals/heroes/giraffe.webp', name: t('雅美', 'Yamei', '雅美', 'Yamei', 'Yamei'), animal: t('长颈鹿', 'Giraffe', 'キリン', 'Girafe', 'Jirafa'), weapon: t('弓', 'Bow', '弓', 'Arc', 'Arco'), line: t('弹药无限，冷脸淑女游侠，擅长箭雨和随从', 'Endless arrows, a cool-faced ranger of arrow rain and followers', '矢は無限。クールな淑女の遊侠、矢の雨と従者が得意', 'Flèches infinies, rôdeuse impassible, pluie de flèches et compagnons', 'Flechas infinitas, arquera impasible, lluvia de flechas y aliados') },
  { id: 'zebra', image: '/visuals/heroes/zebra.webp', name: t('热烈', 'Relie', '熱烈', 'Relie', 'Relie'), animal: t('斑马', 'Zebra', 'シマウマ', 'Zèbre', 'Cebra'), weapon: t('彩虹法杖', 'Rainbow staff', '虹の杖', 'Bâton arc-en-ciel', 'Bastón arcoíris'), line: t('不用换弹，挥杖发射法球，元素和符咒都会', 'Never reloads, swings out orbs, knows elements and charms', '装填不要。杖から魔法球を放ち、元素も呪符も使う', 'Jamais de rechargement, orbes magiques, éléments et talismans', 'Sin recarga, lanza orbes, domina elementos y talismanes') },
] as const;

export const schools = [
  { id: 'FUMBO', name: t('符巫姆', 'Fumbo', 'フンボ', 'Fumbo', 'Fumbo'), supply: t('文献', 'Literature', '文献', 'Littérature', 'Literatura'), branches: [t('驾乘 / 护甲 / 变身', 'Ride / armour / transform', '騎乗 / 装甲 / 変身', 'Monture / armure / métamorphose', 'Montura / armadura / transformación'), t('召唤', 'Summon', '召喚', 'Invocation', 'Invocación')] },
  { id: 'USTADI', name: t('乌斯塔', 'Ustadi', 'ウスタ', 'Ustadi', 'Ustadi'), supply: t('材料', 'Materials', '素材', 'Matériaux', 'Materiales'), branches: [t('速射', 'Rapid fire', '速射', 'Tir rapide', 'Fuego rápido'), t('蓄力', 'Charge', '溜め', 'Charge', 'Carga')] },
  { id: 'TAJRIBA', name: t('塔吉巴', 'Tajriba', 'タジバ', 'Tajriba', 'Tajriba'), supply: t('食物', 'Food', '食べ物', 'Nourriture', 'Comida'), branches: [t('近战技', 'Melee arts', '近接技', 'Arts de mêlée', 'Artes cuerpo a cuerpo'), t('体术', 'Martial arts', '体術', 'Arts martiaux', 'Artes marciales')] },
] as const;

export type Repo = { id: string; title: string; repo: string; url: string; stars?: number; platforms: Text; line: Text; detail?: string };
export const repoGroups: { id: string; name: Text; items: Repo[] }[] = [
  { id: 'research', name: t('研究与写作', 'Research & writing', '研究と執筆', 'Recherche et écriture', 'Investigación y escritura'), items: [
    { id: 'workbench', title: 'Scholay Workbench', repo: 'scholay-academic/workbench', url: 'https://github.com/scholay-academic/workbench', detail: 'workbench', platforms: t('Obsidian · VS Code · 桌面 · 网页', 'Obsidian · VS Code · desktop · web', 'Obsidian · VS Code · デスクトップ · Web', 'Obsidian · VS Code · bureau · web', 'Obsidian · VS Code · escritorio · web'), line: t('在 Obsidian 里做研究写作的本地工作台。', 'A local research-writing workbench inside Obsidian.', 'Obsidian で使う研究執筆のローカル作業台。', 'Un atelier local d’écriture de recherche dans Obsidian.', 'Un taller local de escritura académica dentro de Obsidian.') },
    { id: 'rssd', title: 'RSSD', repo: 'scholay-rssd/rssd', url: 'https://github.com/scholay-rssd/rssd', stars: 43, detail: 'rssd', platforms: t('Windows · macOS · Linux 无头', 'Windows · macOS · headless Linux', 'Windows · macOS · ヘッドレス Linux', 'Windows · macOS · Linux sans écran', 'Windows · macOS · Linux sin interfaz'), line: t('从 RSS 和资料出发，研究、写作、翻译，发布到自己的网站。', 'From RSS and your own material to research, writing, translation and your own sites.', 'RSS と資料から、研究・執筆・翻訳を経て自分のサイトへ。', 'Du RSS à la recherche, l’écriture, la traduction et vos propres sites.', 'Del RSS a la investigación, la escritura, la traducción y tus propios sitios.') },
    { id: 'skills', title: 'Scholay Skills', repo: 'scholay-academic/skills', url: 'https://github.com/scholay-academic/skills', stars: 131, platforms: t('智能体技能索引', 'Agent skill index', 'エージェントスキル索引', 'Index de compétences', 'Índice de habilidades'), line: t('为研究精选的开源智能体技能索引。', 'A curated index of open-source agent skills for research.', '研究のために選んだオープンソースのエージェントスキル索引。', 'Un index choisi de compétences d’agents open source pour la recherche.', 'Un índice seleccionado de habilidades de agentes de código abierto para investigar.') },
    { id: 'wiki', title: 'Scholay Wiki', repo: 'scholay-academic/wiki', url: 'https://github.com/scholay-academic/wiki', stars: 46, platforms: t('Markdown · 文档', 'Markdown · docs', 'Markdown · ドキュメント', 'Markdown · documentation', 'Markdown · documentación'), line: t('Scholay 学术工具的使用手册。', 'The user manual of Scholay’s academic tools.', 'Scholay の学術ツールの利用マニュアル。', 'Le manuel des outils académiques de Scholay.', 'El manual de las herramientas académicas de Scholay.') },
  ] },
  { id: 'input', name: t('输入', 'Input', '入力', 'Saisie', 'Entrada'), items: [
    { id: 'xsime', title: '犀术IME · XSIME', repo: 'scholay-xsime/xsime', url: 'https://github.com/scholay-xsime/xsime', stars: 1240, detail: 'rimes', platforms: t('macOS · Windows · Android · iOS · Linux', 'macOS · Windows · Android · iOS · Linux', 'macOS · Windows · Android · iOS · Linux', 'macOS · Windows · Android · iOS · Linux', 'macOS · Windows · Android · iOS · Linux'), line: t('基于 Rime 的跨平台输入法与文本工作台。', 'A cross-platform input method and text workbench powered by Rime.', 'Rime を使ったクロスプラットフォームの入力メソッドとテキスト作業台。', 'Une méthode de saisie multiplateforme et un atelier de texte basés sur Rime.', 'Un método de entrada multiplataforma y taller de texto basado en Rime.') },
  ] },
  { id: 'reading', name: t('阅读', 'Reading', '読む', 'Lecture', 'Lectura'), items: [
    { id: 'today', title: 'Scholay Today', repo: 'scholay/scholay-today', url: 'https://github.com/scholay/scholay-today', stars: 5, detail: 'scholay-today', platforms: t('桌面 · 网页', 'Desktop · web', 'デスクトップ · Web', 'Bureau · web', 'Escritorio · web'), line: t('本地优先的科研阅读器：RSS、热榜与 AI 整理。', 'A local-first research reader: RSS, trends and AI-formatted notes.', 'ローカルファーストの研究リーダー。RSS、トレンド、AI 整理。', 'Un lecteur de recherche local : RSS, tendances et notes mises en forme par IA.', 'Un lector de investigación local: RSS, tendencias y notas con IA.') },
  ] },
  { id: 'game', name: t('游戏', 'Game', 'ゲーム', 'Jeu', 'Juego'), items: [
    { id: 'scholay-tales', title: '肖莱物语 · Scholay Tales', repo: 'scholay-game/scholay-game', url: 'https://github.com/scholay-game/scholay-game', stars: 2, detail: 'scholay-tales', platforms: t('Windows x64 · macOS Universal', 'Windows x64 · macOS Universal', 'Windows x64 · macOS Universal', 'Windows x64 · macOS Universal', 'Windows x64 · macOS Universal'), line: t('横版清版动作游戏：格斗连招、魂系惩罚、肉鸽构筑。', 'A side-scrolling beat-’em-up: combos, souls-like death, roguelite builds.', '横スクロールのベルトアクション。連続技、ソウルライクな死、ローグライト構築。', 'Un beat ’em up à défilement : combos, mort façon souls, builds roguelite.', 'Un beat ’em up lateral: combos, muerte tipo souls y builds roguelite.') },
  ] },
];

export const releasesUrl = 'https://github.com/scholay-game/scholay-game/releases';

type Copy = {
  prompt: string; headline: [string, string, string]; seeWork: string; github: string; select: string; selectNote: string;
  newIndex: string; newTitle: string; starsNote: string; allIndex: string; allTitle: string; open: string; play: string;
  kbIndex: string; kbTitle: string; logIndex: string; aboutIndex: string; findMe: string; back: string;
  featured: Record<FeaturedSlug, { kicker: string; title: string; text: string; facts: string }>;
};

export const openCopy: Record<Locale, Copy> = {
  zh: {
    prompt: '> 学术 · 产品 · 开放构建_', headline: ['研究、写作、输入和一款游戏，', '都在 GitHub 上', '开放构建'], seeWork: '看开源项目', github: 'GitHub 上的我', select: 'SELECT HERO', selectNote: '肖莱物语 · 四名英雄 · 24 个流派',
    newIndex: '01 / NEW', newTitle: '最近开源的三个项目', starsNote: '★ 星标数截至 2026-12-17', allIndex: '02 / ALL REPOS', allTitle: '七个仓库，四件事', open: '查看项目', play: '下载试玩',
    kbIndex: '03 / KEYBOARD', kbTitle: '分体键盘', logIndex: '04 / LOG', aboutIndex: '05 / ABOUT', findMe: '在这些地方找到我', back: '回到全部开源项目',
    featured: {
      'scholay-tales': { kicker: '游戏 · UNITY', title: '肖莱物语', text: '横版清版动作游戏：格斗连招、魂系死亡惩罚、肉鸽构筑。四名英雄，24 个流派，主角是 Scholay 的吉祥物牛犀犀。', facts: 'Windows x64 · macOS Universal' },
      rssd: { kicker: '研究与写作 · 发布', title: 'RSSD', text: '从 RSS、网页和自己的材料出发，经过研究、写作、翻译，发布到自己的网站。桌面端、无头 Linux、内容中心和独立站点，已有 16 个站点在线。', facts: 'Windows · macOS · Linux 无头' },
      workbench: { kicker: '研究与写作 · 早期软件', title: 'Scholay Workbench', text: '在 Obsidian 里做研究写作的本地工作台。一个资料库，多个项目取用它；稿件的每次改动都是可回退的版本；PDF 和 Word 由固定输入构建。', facts: 'Obsidian · VS Code · 桌面 · 网页' },
    },
  },
  en: {
    prompt: '> RESEARCH · PRODUCT · OPEN BUILDING_', headline: ['Research, writing, input and a game,', 'all built in the open', 'on GitHub'], seeWork: 'See the open-source work', github: 'Me on GitHub', select: 'SELECT HERO', selectNote: 'Scholay Tales · four heroes · 24 schools',
    newIndex: '01 / NEW', newTitle: 'Three projects, newly open-sourced', starsNote: '★ stars as of 2026-12-17', allIndex: '02 / ALL REPOS', allTitle: 'Seven repositories, four kinds of work', open: 'View project', play: 'Download to play',
    kbIndex: '03 / KEYBOARD', kbTitle: 'Split keyboard', logIndex: '04 / LOG', aboutIndex: '05 / ABOUT', findMe: 'Find me here', back: 'Back to all open-source work',
    featured: {
      'scholay-tales': { kicker: 'GAME · UNITY', title: 'Scholay Tales', text: 'A side-scrolling beat-’em-up with fighting combos, a souls-like death penalty and roguelite builds. Four heroes, 24 schools, starring Scholay’s mascot Niu Xixi.', facts: 'Windows x64 · macOS Universal' },
      rssd: { kicker: 'RESEARCH & WRITING · PUBLISHING', title: 'RSSD', text: 'From RSS, web pages and your own material to research, writing and translation, then publishing to your own sites. Desktop, headless Linux, a content center and independent sites; 16 sites are live.', facts: 'Windows · macOS · headless Linux' },
      workbench: { kicker: 'RESEARCH & WRITING · EARLY', title: 'Scholay Workbench', text: 'A local workbench for research writing inside Obsidian. One library of sources, many projects drawing on it; every change to a manuscript is a version you can roll back; PDF and Word are built from fixed inputs.', facts: 'Obsidian · VS Code · desktop · web' },
    },
  },
  ja: {
    prompt: '> 研究 · プロダクト · オープンな開発_', headline: ['研究、執筆、入力、そしてゲーム。', 'すべて GitHub で', 'オープンに開発'], seeWork: 'オープンソースを見る', github: 'GitHub の私', select: 'SELECT HERO', selectNote: '肖莱物語 · 4 人のヒーロー · 24 流派',
    newIndex: '01 / NEW', newTitle: '新しく公開した 3 つのプロジェクト', starsNote: '★ スター数は 2026-12-17 時点', allIndex: '02 / ALL REPOS', allTitle: '7 つのリポジトリ、4 つの仕事', open: 'プロジェクトを見る', play: 'ダウンロードして遊ぶ',
    kbIndex: '03 / KEYBOARD', kbTitle: '分割キーボード', logIndex: '04 / LOG', aboutIndex: '05 / ABOUT', findMe: 'ここで会えます', back: 'オープンソース一覧に戻る',
    featured: {
      'scholay-tales': { kicker: 'ゲーム · UNITY', title: '肖莱物語', text: '連続技、ソウルライクなデスペナルティ、ローグライト構築を備えた横スクロールのベルトアクション。4 人のヒーローと 24 流派、主役は Scholay のマスコット牛犀犀。', facts: 'Windows x64 · macOS Universal' },
      rssd: { kicker: '研究と執筆 · 公開', title: 'RSSD', text: 'RSS、Web ページ、自分の資料から、研究・執筆・翻訳を経て自分のサイトに公開します。デスクトップ、ヘッドレス Linux、コンテンツセンター、独立サイト。16 サイトが稼働中。', facts: 'Windows · macOS · ヘッドレス Linux' },
      workbench: { kicker: '研究と執筆 · 初期版', title: 'Scholay Workbench', text: 'Obsidian の中で研究執筆を行うローカル作業台。資料庫はひとつ、複数のプロジェクトがそれを使い、原稿の変更はすべて戻せる版になり、PDF と Word は固定の入力から作られます。', facts: 'Obsidian · VS Code · デスクトップ · Web' },
    },
  },
  fr: {
    prompt: '> RECHERCHE · PRODUIT · OPEN SOURCE_', headline: ['Recherche, écriture, saisie et un jeu,', 'tout construit en public', 'sur GitHub'], seeWork: 'Voir les projets open source', github: 'Moi sur GitHub', select: 'SELECT HERO', selectNote: 'Scholay Tales · quatre héros · 24 écoles',
    newIndex: '01 / NEW', newTitle: 'Trois projets récemment ouverts', starsNote: '★ étoiles au 2026-12-17', allIndex: '02 / ALL REPOS', allTitle: 'Sept dépôts, quatre activités', open: 'Voir le projet', play: 'Télécharger pour jouer',
    kbIndex: '03 / KEYBOARD', kbTitle: 'Clavier séparé', logIndex: '04 / LOG', aboutIndex: '05 / ABOUT', findMe: 'Me retrouver ici', back: 'Retour aux projets open source',
    featured: {
      'scholay-tales': { kicker: 'JEU · UNITY', title: 'Scholay Tales', text: 'Un beat ’em up à défilement horizontal avec combos, pénalité de mort façon souls et builds roguelite. Quatre héros, 24 écoles, avec Niu Xixi, la mascotte de Scholay.', facts: 'Windows x64 · macOS Universal' },
      rssd: { kicker: 'RECHERCHE ET ÉCRITURE · PUBLICATION', title: 'RSSD', text: 'Du RSS, des pages web et de vos propres sources à la recherche, l’écriture et la traduction, puis à la publication sur vos sites. Bureau, Linux sans écran, centre de contenu et sites indépendants ; 16 sites en ligne.', facts: 'Windows · macOS · Linux sans écran' },
      workbench: { kicker: 'RECHERCHE ET ÉCRITURE · VERSION PRÉCOCE', title: 'Scholay Workbench', text: 'Un atelier local d’écriture de recherche dans Obsidian. Une bibliothèque de sources, plusieurs projets qui y puisent ; chaque modification du manuscrit est une version réversible ; PDF et Word sont produits à partir d’entrées fixes.', facts: 'Obsidian · VS Code · bureau · web' },
    },
  },
  es: {
    prompt: '> INVESTIGACIÓN · PRODUCTO · CÓDIGO ABIERTO_', headline: ['Investigación, escritura, entrada y un juego,', 'todo construido en abierto', 'en GitHub'], seeWork: 'Ver los proyectos abiertos', github: 'Yo en GitHub', select: 'SELECT HERO', selectNote: 'Scholay Tales · cuatro héroes · 24 escuelas',
    newIndex: '01 / NEW', newTitle: 'Tres proyectos recién abiertos', starsNote: '★ estrellas a 2026-12-17', allIndex: '02 / ALL REPOS', allTitle: 'Siete repositorios, cuatro tipos de trabajo', open: 'Ver proyecto', play: 'Descargar y jugar',
    kbIndex: '03 / KEYBOARD', kbTitle: 'Teclado dividido', logIndex: '04 / LOG', aboutIndex: '05 / ABOUT', findMe: 'Encuéntrame aquí', back: 'Volver a todos los proyectos abiertos',
    featured: {
      'scholay-tales': { kicker: 'JUEGO · UNITY', title: 'Scholay Tales', text: 'Un beat ’em up de desplazamiento lateral con combos, penalización de muerte tipo souls y builds roguelite. Cuatro héroes, 24 escuelas, protagonizado por Niu Xixi, la mascota de Scholay.', facts: 'Windows x64 · macOS Universal' },
      rssd: { kicker: 'INVESTIGACIÓN Y ESCRITURA · PUBLICACIÓN', title: 'RSSD', text: 'Del RSS, las páginas web y tu propio material a la investigación, la escritura y la traducción, y después a tus propios sitios. Escritorio, Linux sin interfaz, centro de contenido y sitios independientes; 16 sitios en línea.', facts: 'Windows · macOS · Linux sin interfaz' },
      workbench: { kicker: 'INVESTIGACIÓN Y ESCRITURA · TEMPRANO', title: 'Scholay Workbench', text: 'Un taller local de escritura académica dentro de Obsidian. Una biblioteca de fuentes, varios proyectos que la usan; cada cambio del manuscrito es una versión reversible; PDF y Word se generan a partir de entradas fijas.', facts: 'Obsidian · VS Code · escritorio · web' },
    },
  },
};

export const featuredMedia: Record<FeaturedSlug, { image?: string; alt: Text; repo: string; url: string; stars?: number }> = {
  'scholay-tales': { image: '/visuals/tales/keyart.webp', alt: t('肖莱物语主视觉：戴橙色反戴帽的犀牛牛犀犀和伙伴们站在崖边，远望夜色里的城市', 'Scholay Tales key art: Niu Xixi the rhino in an orange cap and friends on a cliff above a night city', '肖莱物語のキービジュアル：オレンジの帽子の牛犀犀と仲間が崖の上から夜の街を見下ろす', 'Visuel de Scholay Tales : Niu Xixi et ses amis sur une falaise face à une ville nocturne', 'Arte de Scholay Tales: Niu Xixi y sus amigos en un acantilado frente a una ciudad nocturna'), repo: 'scholay-game/scholay-game', url: 'https://github.com/scholay-game/scholay-game', stars: 2 },
  rssd: { image: '/visuals/rssd-workflow.svg', alt: t('RSSD 流程图：网页、订阅和书籍汇入写作设备，经内容中心保存为作品，再发布到多个网站', 'RSSD workflow: web pages, feeds and books flow into a writing device, are kept as works in a content center, then published to several sites', 'RSSD の流れ：Web、購読、書籍が執筆端末に集まり、センターで作品として保存され、複数のサイトに公開される', 'Flux RSSD : pages web, flux et livres vers l’appareil d’écriture, le centre de contenu puis plusieurs sites', 'Flujo de RSSD: páginas, suscripciones y libros hacia el equipo de escritura, el centro de contenido y varios sitios'), repo: 'scholay-rssd/rssd', url: 'https://github.com/scholay-rssd/rssd', stars: 43 },
  workbench: { alt: t('', '', '', '', ''), repo: 'scholay-academic/workbench', url: 'https://github.com/scholay-academic/workbench' },
};

export const githubHomes = [
  { label: 'scholay-game', url: 'https://github.com/scholay-game' },
  { label: 'scholay-rssd', url: 'https://github.com/scholay-rssd' },
  { label: 'scholay-academic', url: 'https://github.com/scholay-academic' },
  { label: 'scholay-xsime', url: 'https://github.com/scholay-xsime' },
  { label: 'xsime.com', url: 'https://xsime.com/' },
  { label: 'today.scholay.com', url: 'https://today.scholay.com/' },
];
