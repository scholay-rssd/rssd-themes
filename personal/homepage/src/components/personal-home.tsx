import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PortfolioHeader, PortfolioFooter, journalLabels } from './portfolio-frame';
import { SplitKeyboard } from './split-keyboard';
import { localePath, projectCopy } from '@/lib/project-content';
import { featuredMedia, featuredSlugs, githubHomes, heroes, openCopy, releasesUrl, repoGroups } from '@/lib/open-source';
import { HeroSelect, WorkbenchFlow } from './open-source-pages';
import { copy, socialLinks, type Locale } from '@/lib/site-content';

const labels: Record<Locale, {
  greeting: string; profile: string; open: string; bench: string; benchTitle: string;
  benchText: string; keyboardAlt: string; rhinoAlt: string; pixelAlt: string; credit: string; capCredit: string;
}> = {
  zh: {
    greeting: '你好，我是学术之海。欢迎来到我的小角落。',
    profile: '学术软件产品经理 / Scholay', open: '打开项目',
    bench: 'FROM THE WORKBENCH / 工作台', benchTitle: '输入，也是一种思考方式。',
    benchText: '我也在探索分体式实体键盘。这里是我在 Blender 制作的模型：点按键帽，或在 3D 区域里用键盘试按，看看输入发生的瞬间。',
    keyboardAlt: '模块化键盘的三维模型渲染', rhinoAlt: '戴橙色帽子的 Scholay 3D 犀牛',
    pixelAlt: 'Scholay 2D 像素犀牛', credit: '页面灵感来自', capCredit: '3D 帽子改作自',
  },
  en: {
    greeting: "Hello, I'm Xueshuhai. Welcome to my little corner.",
    profile: 'Academic software product manager / Scholay', open: 'Open project',
    bench: 'FROM THE WORKBENCH', benchTitle: 'Input is a way of thinking.',
    benchText: 'I also explore split physical keyboards. This is my Blender model: click a keycap, or focus the 3D scene and try your keyboard to see input in motion.',
    keyboardAlt: '3D render of a modular keyboard model', rhinoAlt: 'Scholay 3D rhino wearing an orange cap',
    pixelAlt: 'Scholay 2D pixel rhino', credit: 'Site inspired by', capCredit: '3D cap adapted from',
  },
  ja: {
    greeting: 'こんにちは、学術海です。私の小さな場所へようこそ。',
    profile: '学術ソフトウェアのプロダクトマネージャー / Scholay', open: 'プロジェクトを開く',
    bench: 'FROM THE WORKBENCH / 作業台', benchTitle: '入力も、思考のひとつ。',
    benchText: '分割式の物理キーボードも探求しています。Blenderで制作したモデルのキーをクリックするか、3D領域にフォーカスしてキーボードを試してみてください。',
    keyboardAlt: 'モジュール式キーボードの3Dレンダリング', rhinoAlt: 'オレンジ色の帽子をかぶった Scholay の3Dサイ',
    pixelAlt: 'Scholay の2Dピクセルサイ', credit: 'サイトの着想元', capCredit: '3D 帽子の原作者',
  },
  fr: {
    greeting: 'Bonjour, je suis Xueshuhai. Bienvenue dans mon petit univers.',
    profile: 'Product manager de logiciels académiques / Scholay', open: 'Ouvrir le projet',
    bench: "FROM THE WORKBENCH / À L'ATELIER", benchTitle: 'Saisir, c’est aussi penser.',
    benchText: "J’explore aussi les claviers physiques séparés. Voici mon modèle Blender : cliquez sur une touche ou activez la scène 3D et essayez votre clavier.",
    keyboardAlt: "Rendu 3D d'un clavier modulaire", rhinoAlt: 'Rhinocéros Scholay en 3D avec une casquette orange',
    pixelAlt: 'Rhinocéros Scholay en pixels 2D', credit: 'Site inspiré par', capCredit: 'Casquette 3D adaptée de',
  },
  es: {
    greeting: 'Hola, soy Xueshuhai. Bienvenido a mi pequeño rincón.',
    profile: 'Product manager de software académico / Scholay', open: 'Abrir proyecto',
    bench: 'FROM THE WORKBENCH / EN EL TALLER', benchTitle: 'Escribir también es pensar.',
    benchText: 'También exploro teclados físicos divididos. Este es mi modelo de Blender: pulsa una tecla o enfoca la escena 3D y prueba tu teclado.',
    keyboardAlt: 'Render 3D de un teclado modular', rhinoAlt: 'Rinoceronte 3D de Scholay con gorra naranja',
    pixelAlt: 'Rinoceronte 2D de Scholay en píxeles', credit: 'Sitio inspirado en', capCredit: 'Gorra 3D adaptada de',
  },
};


export function PersonalHome({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const l = labels[locale];
  const o = openCopy[locale];
  const detail = (slug: string) => localePath(locale, `projects/${slug}`);
  return (
    <div className="portfolio pixel-site" lang={locale === 'zh' ? 'zh-CN' : locale}>
      <PortfolioHeader locale={locale} />
      <main className="shell">
        <section className="px-hero" aria-labelledby="hero-title">
          <p className="px-prompt">{o.prompt}</p>
          <div className="px-identity">
            <div><h1 id="hero-title">{locale === 'zh' ? '学术之海' : 'Xueshuhai'}<span>.</span></h1><p className="identity-role">{l.profile}</p></div>
            <p className="px-headline">{o.headline[0]}<br />{o.headline[1]} <em>{o.headline[2]}</em></p>
          </div>
          <div className="px-intro"><p>{t.intro}</p><blockquote className="px-o">{t.slogan}</blockquote></div>
          <div className="px-actions"><a className="px-button px-o hop" href="#work">{o.seeWork}<ArrowDown size={16} /></a><a className="px-button is-ghost px-c hop" href="#connect">{o.github}<ArrowUpRight size={16} /></a></div>
          <div className="select-heading"><h2>{o.select}</h2><span>{o.selectNote}</span></div>
          <HeroSelect locale={locale} />
        </section>

        <section className="px-section" id="work" aria-labelledby="new-title">
          <div className="px-heading"><span className="section-index">{o.newIndex}</span><h2 id="new-title">{o.newTitle}</h2><small>{o.starsNote}</small></div>
          <div className="featured-grid">{featuredSlugs.map(slug => { const f = o.featured[slug]; const m = featuredMedia[slug]; return <article className="featured-card px hop" key={slug}>
            {m.image ? <Image className="featured-art" src={m.image} alt={m.alt[locale]} width={1600} height={900} unoptimized /> : <WorkbenchFlow locale={locale} compact />}
            <div className="featured-copy"><span className="micro-label">{f.kicker}</span><h3>{f.title}</h3><p>{f.text}</p>
              <ul className="repo-facts"><li>{m.repo}</li>{m.stars !== undefined && <li>★ {m.stars}</li>}<li>{f.facts}</li></ul>
              <div className="featured-actions"><Link className="px-button px-o" href={detail(slug)}>{o.open}<ArrowRight size={15} /></Link>
                <a className="px-button is-ghost px-c" href={slug === 'scholay-tales' ? releasesUrl : m.url} target="_blank" rel="noopener noreferrer">{slug === 'scholay-tales' ? o.play : 'GitHub'}<ArrowUpRight size={15} /></a></div>
            </div></article>; })}</div>
        </section>

        <section className="px-section" aria-labelledby="all-title">
          <div className="px-heading"><span className="section-index">{o.allIndex}</span><h2 id="all-title">{o.allTitle}</h2></div>
          <div className="repo-groups">{repoGroups.map(group => <div className="repo-group" key={group.id}>
            <h3>{group.name[locale]}<span>{String(group.items.length).padStart(2, '0')}</span></h3>
            {group.items.map(item => { const inner = <><span className="repo-top"><strong>{item.title}</strong>{item.stars !== undefined && <span className="repo-stars">★ {item.stars}</span>}</span><span className="repo-path">{item.repo}</span><span className="repo-line">{item.line[locale]}</span><span className="repo-platforms">{item.platforms[locale]}</span></>;
              return item.detail ? <Link className="repo-card px hop" href={detail(item.detail)} key={item.id}>{inner}</Link> : <a className="repo-card px hop" href={item.url} target="_blank" rel="noopener noreferrer" key={item.id}>{inner}</a>; })}
          </div>)}</div>
          <Link className="project-archive-link" href={localePath(locale, 'projects')}>{projectCopy[locale].projects}<ArrowRight size={17} /></Link>
        </section>

        <section className="px-section" id="keyboard" aria-labelledby="kb-title">
          <div className="px-heading"><span className="section-index">{o.kbIndex}</span><h2 id="kb-title">{o.kbTitle}</h2></div>
          <div className="workbench px"><SplitKeyboard locale={locale} /></div>
        </section>

        <section className="px-section" id="journal" aria-labelledby="log-title">
          <div className="px-heading"><span className="section-index">{o.logIndex}</span><h2 id="log-title">{journalLabels[locale][2]}</h2><p>{journalLabels[locale][3]}</p></div>
          <div className="social-grid"><a className="px hop" href={locale === 'en' ? '/en/journal/' : '/journal/'}><span>01</span><strong>{journalLabels[locale][0]}</strong><ArrowUpRight size={16} /></a><a className="px hop" href={locale === 'en' ? '/en/archive/' : '/archive/'}><span>02</span><strong>{journalLabels[locale][1]}</strong><ArrowUpRight size={16} /></a></div>
        </section>

        <section className="px-section" id="about" aria-labelledby="about-title">
          <div className="about-row"><Image className="pixelated px-o" src="/visuals/heroes/rhino.webp" width={96} height={96} alt={heroes[0].name[locale]} unoptimized />
            <div className="px-heading"><span className="section-index">{o.aboutIndex}</span><h2 id="about-title">{t.aboutTitle}</h2><p className="about-lead">{t.aboutText}</p></div></div>
        </section>

        <section className="px-section" id="connect" aria-labelledby="connect-title">
          <div className="px-heading"><h2 id="connect-title">{o.findMe}</h2><p>{t.connectIntro}</p></div>
          <ul className="code-homes">{githubHomes.map(home => <li key={home.url}><a className="px hop" href={home.url} target="_blank" rel="noopener noreferrer">{home.label}<ArrowUpRight size={14} /></a></li>)}</ul>
          <div className="social-grid">{socialLinks.map((social, index) => (
            <a className="px hop" key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
              <span>{String(index + 1).padStart(2, '0')}</span><strong>{social.name}</strong><ArrowUpRight size={16} />
            </a>
          ))}</div>
        </section>
      </main>
      <PortfolioFooter locale={locale} />
    </div>
  );
}
