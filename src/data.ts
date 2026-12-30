export const profile = {
  name: 'Geovanne Navalta',
  role: 'Full-Stack Developer & Technical Project Manager',
  location: 'Davao City, Philippines',
  email: 'geovannenavalta20234@gmail.com',
  website: 'https://geovannenavalta.com/',
  studio: 'https://automatedhacks.com/',
  github: 'https://github.com/automatedhackscom',
  portfolio: 'https://geovannenavalta.com/Portfolio',
  about: 'https://geovannenavalta.com/About',
}
export const categories = ['All', 'Web & CMS', 'Cloud & APIs', 'Automation', 'SEO & Data'] as const
export type Category = typeof categories[number]
export type Project = {
  id: string; title: string; category: Exclude<Category, 'All'>; label: string;
  description: string; stack: string[]; problem: string; approach: string[];
  evidence: string; source: string; flow: string[]; color: string
}
export const projects: Project[] = [
  {id:'leadgen', title:'LeadGen Command Center', category:'Cloud & APIs', label:'Multi-site operations · 2026', description:'A centralized workspace for SEO operations, project tracking and operational reporting.', stack:['Cloudflare Pages','D1','R2','Search Console','Apps Script'], problem:'Distributed website campaigns needed consolidated task records, search visibility reporting and repeatable follow-up workflows.', approach:['Centralized project and task records with searchable activity and checklists.','Connected Search Console data to trend monitoring and scheduled reporting.','Designed access controls and recovery workflows for operational data.'], evidence:'Public case study with historical, redacted documentation. Current rankings, uptime and business outcomes are not asserted.', source:profile.portfolio, flow:['Search Console','Cloudflare API','D1 / R2','Operations UI'], color:'teal'},
  {id:'onboarding', title:'Role-based Onboarding Portal', category:'Cloud & APIs', label:'Business workflow · documented project', description:'A workflow portal for onboarding steps, document management, review and status visibility.', stack:['Cloudflare','KV','R2','Apps Script'], problem:'Distributed onboarding required controlled document access and clear progress visibility for different user roles.', approach:['Implemented role-aware candidate and review workflows.','Integrated document storage and upload/download endpoints.','Designed transactional notifications and diagnostic logs.'], evidence:'Described in the public portfolio and professional resume; no private client documents or source code included.', source:profile.portfolio, flow:['Candidate UI','Role checks','Workflow store','Reviewer UI'], color:'blue'},
  {id:'wordpress', title:'WordPress Engineering', category:'Web & CMS', label:'CMS & local service websites', description:'Custom website components, publishing tools, maintenance and technical quality assurance.', stack:['PHP','WordPress','MySQL','JavaScript','CSS'], problem:'Business sites needed maintainable layouts, reliable conversion paths and ongoing technical troubleshooting.', approach:['Developed custom themes, plugins and responsive components.','Worked on metadata, structured content, redirects and performance.','Investigated indexing, hosting and database issues while preserving existing functionality.'], evidence:'Public website and case-study documentation describe selected work; client source files are withheld.', source:profile.portfolio, flow:['Content model','Theme / Plugin','WordPress','Website QA'],color:'amber'},
  {id:'workspace', title:'Google Workspace Automation', category:'Automation', label:'Operational tooling', description:'Scheduled workflows connecting spreadsheets, files, email and structured operational records.', stack:['Apps Script','Google Sheets','Drive','Gmail','REST'], problem:'Repetitive reporting and document processing required consistent execution and recoverable workflows.', approach:['Built time-driven jobs, structured exports and email templates.','Designed checkpoints, batching and duplicate prevention.','Added execution logs and diagnostic output for troubleshooting.'], evidence:'Public project summary and saved resume describe the work. No private mail or operational files are published.', source:profile.portfolio, flow:['Trigger','Validate','Process batch','Report / log'],color:'violet'},
  {id:'extraction', title:'Data Extraction & Browser Tools', category:'SEO & Data', label:'Data workflows', description:'Browser utilities and extraction pipelines for structured, reviewable data.', stack:['Python','JavaScript','Chrome MV3','CSV','JSON'], problem:'Product and operational data from heterogeneous sources needed normalization before downstream review.', approach:['Built or supported structured extraction and browser automation.','Normalized fields, validated identifiers and removed duplicates.','Produced structured exports with progress and diagnostic logs.'], evidence:'Described on the public About and Portfolio pages; no harvested datasets or credentials are distributed.', source:profile.about, flow:['Source data','Extract','Normalize','CSV / JSON'],color:'rose'},
  {id:'studio', title:'Automated Hacks', category:'Web & CMS', label:'Public professional website', description:'Developer-led web engineering and automation service website with a clear technical delivery focus.', stack:['Web development','WordPress','Technical SEO','Automation'], problem:'A professional service presence needs clear service information and examples of technical work.', approach:['Organized service offerings around project scope and implementation.','Presented custom web engineering and automation capabilities.','Emphasized maintainable delivery, documentation and technical validation.'], evidence:'Public website is available; the portfolio does not make claims about revenue or client results.', source:profile.studio, flow:['Requirements','Build','Validate','Handoff'],color:'blue'},
]
export const skillGroups = [
  {title:'Frontend engineering', items:['HTML5','CSS3','JavaScript','TypeScript','React','Next.js','Tailwind CSS','Responsive UI']},
  {title:'Backend & integrations', items:['PHP','Node.js','Python','FastAPI','REST APIs','GraphQL','Webhooks','Authentication']},
  {title:'CMS & commerce', items:['WordPress','ACF','Custom themes','Custom plugins','WooCommerce','Shopify','Liquid','Elementor']},
  {title:'Cloud & data', items:['Cloudflare Pages','Workers','D1','KV','R2','Google Cloud','MySQL','PostgreSQL']},
  {title:'Automation & AI', items:['Google Apps Script','Chrome MV3','n8n','Make','Zapier','OpenAI','Claude','Gemini']},
  {title:'Technical SEO & delivery', items:['Search Console','GA4','GTM','Core Web Vitals','Screaming Frog','Git','QA','Project management']},
]
export const experience = [
  {period:'2026',title:'Multi-site engineering & technical SEO',description:'Remote seasonal client engagement involving WordPress implementation, search monitoring, operational reporting and maintenance.'},
  {period:'2023–2026',title:'Independent full-stack development & consulting',description:'Web applications, integrations, cloud workflows, codebase troubleshooting, automation and remote technical delivery.'},
  {period:'2021–2023',title:'Web development & automation',description:'Remote commerce and business operations work involving dashboards, web platforms, APIs and scheduled processes.'},
  {period:'2017–2021',title:'Freelance web & full-stack development',description:'Client projects involving websites, WordPress, administrative tools and business workflows.'},
  {period:'May 2014',title:'Started remote professional work',description:'Began with virtual assistance and blog writing, then progressed toward web development and technical work.'},
]
export function filterProjects(category: Category, query: string) {
  const needle = query.trim().toLowerCase()
  return projects.filter(p => (category === 'All' || p.category === category) && [p.title,p.description,p.category,...p.stack].join(' ').toLowerCase().includes(needle))
}
