// @ts-check
/** @typedef {{slug:"lumine"|"clarus"|"fitfoco",name:string,description:string,tags:string[],accent:string,site?:string}} Project */
/** @typedef {{key:"code"|"design"|"business",tag:string,title:string,description:string,accent:string}} WorkPillar */
/** @type {Project[]} */
const projectData = [
  { slug: 'lumine', name: 'Lumine', description: 'Sistema web de custos e rentabilidade para esteticistas autônomas.', tags: ['React', 'Java', 'Spring Boot', 'PostgreSQL'], accent: '#FFC8A8' },
  { slug: 'clarus', name: 'Clarus', description: 'Controle financeiro pessoal com lançamentos em linguagem natural.', tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle'], accent: '#CDBBF5', site: 'https://www.clarusfinancas.com.br/' },
  { slug: 'fitfoco', name: 'FitFoco', description: 'App para montar treinos, marcar conclusões e acompanhar o progresso.', tags: ['Flutter', 'Dart', 'Firebase', 'Firestore'], accent: '#F9A8D4' },
];
/** @type {WorkPillar[]} */
const workPillars = [
  { key: 'code', tag: '</> código', title: 'IT WORKS', description: 'Estrutura, funcionalidade e performance para o sistema.', accent: '#CDBBF5' },
  { key: 'design', tag: '→ design', title: 'MAKES SENSE', description: 'Interfaces que cuidam da experiência de quem usa.', accent: '#F9A8D4' },
  { key: 'business', tag: '$ negócios', title: 'PAYS OFF', description: 'Tecnologia conectada à gestão, finanças, RH e administração.', accent: '#FFC8A8' },
];

function renderProjects() {
  const list = document.querySelector('[data-project-list]');
  if (!list) return;
  const rows = projectData.map((project, index) => {
    const row = document.createElement('article');
    row.className = 'project-row';
    row.style.setProperty('--project-accent', project.accent);

    const number = document.createElement('span');
    number.className = 'project-number';
    number.textContent = String(index + 1).padStart(2, '0');
    number.setAttribute('aria-hidden', 'true');

    const copy = document.createElement('div');
    copy.className = 'project-copy';
    const title = document.createElement('h3');
    title.textContent = project.name;
    const description = document.createElement('span');
    description.className = 'project-description';
    description.textContent = project.description;
    copy.append(title, description);
    if (project.site) {
      const siteLink = document.createElement('a');
      siteLink.className = 'project-link project-site-link';
      siteLink.href = project.site;
      siteLink.target = '_blank';
      siteLink.rel = 'noopener noreferrer';
      siteLink.setAttribute('aria-label', `Visitar o site do ${project.name} (abre em nova aba)`);
      const siteText = document.createElement('span');
      siteText.textContent = 'Site';
      const siteArrow = document.createElement('span');
      siteArrow.className = 'project-link-arrow';
      siteArrow.textContent = '↗';
      siteArrow.setAttribute('aria-hidden', 'true');
      siteLink.append(siteText, siteArrow);
      copy.append(siteLink);
    }

    const tags = document.createElement('span');
    tags.className = 'project-tags';
    tags.setAttribute('aria-label', `Tecnologias: ${project.tags.join(', ')}`);
    project.tags.forEach(tag => {
      const chip = document.createElement('span');
      chip.textContent = tag;
      tags.append(chip);
    });

    row.append(number, copy, tags);
    return row;
  });
  list.replaceChildren(...rows);
}

function renderWorkPillars() {
  const flow = document.querySelector('[data-work-flow]');
  if (!flow) return;
  const connection = document.createElement('div');
  connection.className = 'work-connection';
  connection.setAttribute('aria-hidden', 'true');
  const line = document.createElement('span');
  line.className = 'work-connection-line';
  connection.append(line);
  workPillars.forEach(pillar => {
    const point = document.createElement('span');
    point.className = `work-point point-${pillar.key}`;
    point.style.setProperty('--pillar-accent', pillar.accent);
    connection.append(point);
  });

  const grid = document.createElement('div');
  grid.className = 'work-grid';
  workPillars.forEach(pillar => {
    const article = document.createElement('article');
    article.className = `work-item work-${pillar.key}`;
    article.style.setProperty('--pillar-accent', pillar.accent);
    article.dataset.pillar = pillar.key;

    const tag = document.createElement('p');
    tag.className = 'work-tag';
    tag.textContent = pillar.tag;
    const title = document.createElement('h3');
    title.className = 'work-title';
    title.append(document.createTextNode(pillar.title));
    const dot = document.createElement('span');
    dot.className = 'work-title-dot';
    dot.textContent = '.';
    title.append(dot);
    const description = document.createElement('p');
    description.className = 'work-description';
    description.textContent = pillar.description;
    article.append(tag, title, description);
    grid.append(article);
  });
  flow.replaceChildren(connection, grid);
}

renderProjects();
renderWorkPillars();

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  navigation?.classList.toggle('open', !isOpen);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
  navigation.classList.remove('open');
}));

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.section-heading,.service-card,.about-grid,.timeline,.education-grid,.stack-list>div,.post-gallery').forEach(el => {
    el.classList.add('reveal'); observer.observe(el);
  });
  document.querySelectorAll('#projetos .project-row').forEach((el, index) => {
    el.style.setProperty('--reveal-delay', `${index * 80}ms`);
    el.classList.add('reveal'); observer.observe(el);
  });
  const workConnection = document.querySelector('#trabalho .work-connection');
  if (workConnection) { workConnection.classList.add('reveal'); observer.observe(workConnection); }
  document.querySelectorAll('#trabalho .work-item').forEach((el, index) => {
    el.style.setProperty('--reveal-delay', `${100 + index * 100}ms`);
    el.classList.add('reveal'); observer.observe(el);
  });
}

