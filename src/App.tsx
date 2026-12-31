import { useEffect, useRef, useState } from 'react'
import { software } from './software'
import { androidProjects, androidSourceRepository } from './android'
import { publishedWordPressThemes, wordpressSourceLink } from './wordpress'
import { categories, experience, filterProjects, profile, skillGroups, type Category, type Project } from './data'

function Icon({name, size=20}: {name:string;size?:number}) {
  const paths:Record<string,string> = {
    arrow:'M7 17 17 7M7 7h10v10', right:'M4 12h15m-6-6 6 6-6 6',
    sun:'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    moon:'M20.9 13.3A9 9 0 1 1 10.7 3.1a7 7 0 0 0 10.2 10.2Z',
    code:'m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16',
    search:'M21 21l-5-5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
    close:'m6 6 12 12M18 6 6 18', menu:'M4 6h16M4 12h16M4 18h16',
    mail:'M3 5h18v14H3zM3 6l9 7 9-7', pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    download:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
    check:'m5 12 4 4L19 6'
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.code}/></svg>
}
function ProjectFlow({project}: {project:Project}) {
  return <div className={'project-flow '+project.color} aria-label={'Illustrative architecture: '+project.flow.join(' to ')}>
    <div className="flow-head"><span><i/> SYSTEM OVERVIEW</span><Icon name="code" size={16}/></div>
    <div className="flow-nodes">{project.flow.map((node,i)=><div className="node-wrap" key={node}><span className="node">{node}</span>{i<project.flow.length-1&&<span aria-hidden="true" className="connector">→</span>}</div>)}</div>
    <span className="flow-caption">Illustrative architecture</span>
  </div>
}
function ProjectDialog({project,onClose}:{project:Project|null;onClose:()=>void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(()=>{ const d=ref.current; if(project && d && !d.open)d.showModal(); else if(!project && d?.open)d.close() },[project])
  return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}} aria-labelledby="dialog-title">
    {project && <div className="dialog-content">
      <div className="flex justify-between items-start gap-4"><div><p className="eyebrow">{project.category}</p><h2 id="dialog-title">{project.title}</h2></div><button className="icon-button" aria-label="Close case study" onClick={onClose}><Icon name="close"/></button></div>
      <ProjectFlow project={project}/><h3>Problem</h3><p>{project.problem}</p><h3>Implementation</h3>
      <ul className="detail-list">{project.approach.map(item=><li key={item}>{item}</li>)}</ul>
      <h3>Evidence & limitations</h3><p>{project.evidence}</p>
      <div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <a className="button primary" href={project.source} target="_blank" rel="noreferrer">View public reference <Icon name="arrow"/></a>
    </div>}
  </dialog>
}
export default function App(){
  const [theme,setTheme]=useState<'dark'|'light'>(()=>{try{const t=localStorage.getItem('gn-theme');if(t==='dark'||t==='light')return t}catch{}return window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'})
  const [category,setCategory]=useState<Category>('All')
  const [query,setQuery]=useState('')
  const [selected,setSelected]=useState<Project|null>(null)
  const [mobileOpen,setMobileOpen]=useState(false)
  const opener=useRef<HTMLButtonElement|null>(null)
  const visible=filterProjects(category,query)
  useEffect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;try{localStorage.setItem('gn-theme',theme)}catch{}},[theme])
  function closeProject(){setSelected(null);requestAnimationFrame(()=>opener.current?.focus())}
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header"><div className="shell nav">
      <a className="brand" href="#top"><span className="monogram">GN<span>.</span></span><span>Geovanne Navalta<small>Developer portfolio</small></span></a>
      <nav aria-label="Main navigation" className={mobileOpen?'nav-links open':'nav-links'}>{[['Work','work'],['Software','software'],['Themes','themes'],['Android','android'],['Skills','skills'],['Experience','experience'],['Contact','contact']].map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMobileOpen(false)}>{label}</a>)}</nav>
      <div className="flex items-center gap-2"><button className="icon-button" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'} onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}><Icon name={theme==='dark'?'sun':'moon'}/></button><button className="icon-button mobile-menu" aria-label="Toggle navigation" aria-expanded={mobileOpen} onClick={()=>setMobileOpen(v=>!v)}><Icon name={mobileOpen?'close':'menu'}/></button><a className="nav-github" href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="arrow" size={15}/></a></div>
    </div></header>
    <main id="main">
      <section id="top" className="hero shell">
        <div className="hero-copy">
          <div className="availability"><span/> Open to remote opportunities</div>
          <p className="eyebrow mt-6">FULL-STACK ENGINEERING / TECHNICAL DELIVERY</p>
          <h1>Geovanne<br/>Navalta<span className="accent">.</span></h1>
          <h2>I build systems that work beyond the interface.</h2>
          <p>Full-stack developer and technical project manager based in Davao City. I build web applications, custom WordPress solutions, APIs, cloud infrastructure and automation that connect business needs with maintainable technology.</p>
          <div className="flex flex-wrap gap-3 mt-7"><a className="button primary" href="#work">Explore projects <Icon name="right"/></a><a className="button secondary" href="#contact">Get in touch <Icon name="arrow"/></a></div>
          <div className="hero-meta"><span><Icon name="pin" size={16}/> Davao City, Philippines</span><span>Remote since May 2014</span></div>
        </div>
        <aside className="engineering-panel" aria-label="Professional focus">
          <div className="panel-top"><div className="dots"><b/><b/><b/></div><span>developer.profile.ts</span><Icon name="code" size={17}/></div>
          <div className="code-body"><div><em>01</em> <span className="syntax">const</span> developer = &#123;</div><div><em>02</em> &nbsp; name: <span className="string">'Geovanne Navalta'</span>,</div><div><em>03</em> &nbsp; focus: [</div><div><em>04</em> &nbsp;&nbsp; <span className="string">'Web & APIs'</span>,</div><div><em>05</em> &nbsp;&nbsp; <span className="string">'Cloud & automation'</span>,</div><div><em>06</em> &nbsp;&nbsp; <span className="string">'WordPress & SEO'</span></div><div><em>07</em> &nbsp; ],</div><div><em>08</em> &nbsp; timezone: <span className="string">'UTC+8'</span></div><div><em>09</em> &#125;;</div></div>
          <div className="panel-bottom"><div><span className="panel-number">12+</span><small>Years of remote work</small></div><div><span className="panel-number">5</span><small>Years in project management (approx.)</small></div></div>
        </aside>
      </section>
      <div className="stack-strip"><div className="shell"><span>Core toolkit</span><div>React <i/> TypeScript <i/> PHP <i/> WordPress <i/> Python <i/> Cloudflare <i/> Apps Script</div></div></div>
      <section id="work" className="shell section">
        <div className="section-heading"><div><p className="eyebrow">PROJECT PORTFOLIO</p><h2>Selected work<span className="accent">.</span></h2><p>Applications, automation and technical delivery documented in my professional portfolio.</p></div><a className="text-link" href={profile.portfolio} target="_blank" rel="noreferrer">Public portfolio <Icon name="arrow" size={17}/></a></div>
        <div className="filters"><div className="filter-buttons" aria-label="Filter projects">{categories.map(c=><button className={'filter '+(c===category?'active':'')} aria-pressed={c===category} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search"><Icon name="search" size={18}/><input type="search" aria-label="Search projects" placeholder="Search projects…" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
        <p className="result-count" role="status" aria-live="polite">{visible.length} {visible.length===1?'project':'projects'}</p>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{visible.map(p=><article className="project-card" key={p.id}><ProjectFlow project={p}/><div className="project-content"><p className="project-label">{p.label}</p><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><button className="text-link project-link" onClick={e=>{opener.current=e.currentTarget;setSelected(p)}} aria-label={'Read case study: '+p.title}>Read case study <Icon name="arrow" size={17}/></button></div></article>)}</div>
        {visible.length===0&&<div className="empty"><h3>No matching projects</h3><p>Try another search or reset the filters.</p><button className="button secondary" onClick={()=>{setCategory('All');setQuery('')}}>Reset filters</button></div>}
      </section>
      <section id="software" className="section band"><div className="shell">
        <div className="section-heading"><div><p className="eyebrow">INDEPENDENT SOFTWARE</p><h2>Personal projects<span className="accent">.</span></h2><p>Recovered source releases from my personal development archives, with validation scope and known limitations.</p></div><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">GitHub profile <Icon name="arrow" size={17}/></a></div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">{software.map(p=><article className="skill-card software-card" key={p.id}>
          <div className="flex items-center justify-between gap-3"><Icon name="code"/><span className="software-version">{p.version}</span></div><p className="project-label">{p.platform}</p><h3>{p.title}</h3><p className="software-description">{p.description}</p>
          <div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
          <div className="software-validation"><strong>Validation</strong><p>{p.validation}</p><p>{p.limitations}</p></div>
          {p.repository ? <a className="text-link mt-3" href={p.repository} target="_blank" rel="noreferrer">View source repository <Icon name="arrow" size={16}/></a> : <p className="source-status">Source archive reviewed; publication withheld pending further verification.</p>}
        </article>)}</div>
      </div></section>
      <section id="themes" className="section shell">
        <div className="section-heading"><div><p className="eyebrow">WORDPRESS ENGINEERING</p><h2>Custom WordPress themes<span className="accent">.</span></h2><p>Reviewed original WordPress theme source projects with documentation and public source links.</p></div></div>
        <div className="wp-theme-grid">{publishedWordPressThemes.map(t=><article className="wp-theme-card" key={t.id}><Icon name="code" size={19}/><div><h3>{t.title}</h3><p>WordPress · {t.id === 'atlanta-lumina' ? 'original archived theme' : 'sanitized source preview'}</p><a className="text-link" href={wordpressSourceLink(t.id)} target="_blank" rel="noreferrer">View source project <Icon name="arrow" size={15}/></a></div><span className="software-version">v{t.version}</span></article>)}</div>
        <p className="wp-archive-note">Three reviewed historical source projects; two use sanitized configuration and replacement artwork. WordPress runtime testing has not been performed.</p>
      </section>
      <section id="android" className="section shell">
        <div className="section-heading"><div><p className="eyebrow">NATIVE MOBILE DEVELOPMENT</p><h2>Android Studio projects<span className="accent">.</span></h2><p>17 original Android Studio source projects with Gradle configuration, Java implementation and resources.</p></div></div>
        <div className="wp-theme-grid">{androidProjects.map(t=><article className="wp-theme-card" key={t.id}><Icon name="code" size={19}/><div><h3>{t.title}</h3><p>Native Android project</p><a className="text-link" href={androidSourceRepository+'/tree/main/apps/'+t.id} target="_blank" rel="noreferrer">View full source project <Icon name="arrow" size={15}/></a><a className="text-link" href={androidSourceRepository+'/blob/main/downloads/'+t.id+'.zip'} target="_blank" rel="noreferrer">Download source ZIP <Icon name="arrow" size={15}/></a></div><span className="software-version">v{t.version}</span></article>)}</div>
        <p className="wp-archive-note">Source integrity and Java syntax checked. Full APK builds and device tests are not claimed. The GPS release uses a placeholder network endpoint.</p>
      </section>
      <section id="skills" className="section band"><div className="shell"><div className="section-heading"><div><p className="eyebrow">TECHNICAL TOOLKIT</p><h2>Skills & technologies<span className="accent">.</span></h2><p>Tools used across development, integrations, automation and delivery.</p></div></div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">{skillGroups.map(g=><article className="skill-card" key={g.title}><Icon name="code"/><h3>{g.title}</h3><div className="tags">{g.items.map(s=><span key={s}>{s}</span>)}</div></article>)}</div></div>
      </section>
      <section id="experience" className="section shell"><div className="section-heading"><div><p className="eyebrow">CAREER JOURNEY</p><h2>Experience<span className="accent">.</span></h2><p>From remote content support to engineering, automation and technical leadership.</p></div></div><div className="timeline">{experience.map(e=><article className="timeline-item" key={e.period}><div className="period">{e.period}</div><div><h3>{e.title}</h3><p>{e.description}</p></div></article>)}</div><a href={profile.about} className="text-link mt-6" target="_blank" rel="noreferrer">More professional background <Icon name="arrow" size={16}/></a></section>
      <section id="contact" className="shell section contact-section"><div className="contact-panel"><div><p className="eyebrow">LET'S CONNECT</p><h2>Have a project in mind?</h2><p>I'm open to remote engineering roles, long-term engagements and contract opportunities.</p><a className="button primary mt-6" href={'mailto:'+profile.email}><Icon name="mail"/> Email me</a></div><div className="contact-links"><a href={'mailto:'+profile.email}><span>Email</span><strong>{profile.email}</strong><Icon name="arrow"/></a><a href={profile.website} target="_blank" rel="noreferrer"><span>Personal website</span><strong>geovannenavalta.com</strong><Icon name="arrow"/></a><a href={profile.studio} target="_blank" rel="noreferrer"><span>Developer-led services</span><strong>automatedhacks.com</strong><Icon name="arrow"/></a><a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>automatedhackscom</strong><Icon name="arrow"/></a><a href={import.meta.env.BASE_URL+'resume.txt'} download><span>Career summary</span><strong>Download resume summary</strong><Icon name="download"/></a></div></div></section>
    </main>
    <footer><div className="shell footer"><span>© 2026 Geovanne Navalta · v1.3.0</span><span>Project references are self-published; architecture diagrams are illustrative.</span><a href="#top">Back to top ↑</a></div></footer>
    <ProjectDialog project={selected} onClose={closeProject}/>
  </>
}
