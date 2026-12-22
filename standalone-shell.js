/* UE5 Learning Hub v3.48.3 — consistent shell for standalone reference pages */
(() => {
  'use strict';

  const path = location.pathname.toLowerCase();
  const page = path.endsWith('blueprint-checks.html') ? 'checks' : 'cheat';
  const pageTitle = page === 'checks' ? 'Blueprint Checks' : 'UE5 Cheat Sheet';
  const pageGroup = page === 'checks' ? 'Study tools' : 'Reference';

  const groups = [
    ['', [['home','Home','index.html#/'],['snippets','Blueprint Library','index.html#/snippets']]],
    ['Workspace', [
      ['paths','Paths','index.html#/paths'],['learn','Learn','index.html#/learn'],
      ['build','Build','index.html#/build'],['study','Study','index.html#/study'],['level4','Level 4','index.html#/level4']
    ]],
    ['Shortcuts', [
      ['tutorials','Quick tutorials','index.html#/tutorials'],['projects','Mini-projects','index.html#/mini-projects'],
      ['homework','Homework','index.html#/homework'],['revision','Revision quizzes','index.html#/revision']
    ]],
    ['More &amp; reference', [
      ['news','News &amp; Industry','index.html#/news'],['resources','Resource Library','index.html#/resources'],
      ['glossary','Glossary','index.html#/glossary'],
      ['keyboard','UE5 Cheat Sheet','cheatsheet.html'],['checks','Blueprint Checks','blueprint-checks.html']
    ]],
    ['Study tools', [['learn','Building Blocks','index.html#/blocks'],['projects','Challenge Board','index.html#/challenges']]]
  ];

  const activeHref = page === 'checks' ? 'blueprint-checks.html' : 'cheatsheet.html';

  const navHtml = groups.map(([heading, links]) => `
    <div class="standalone-nav-heading">${heading}</div>
    ${links.map(([code,label,href]) =>
      `<a class="${href===activeHref?'active':''}" href="${href}">
        ${Studio.icon(code)}
        <span>${label}</span>
      </a>`
    ).join('')}
  `).join('');

  const aside = document.createElement('aside');
  aside.className = 'standalone-sidebar';
  aside.id = 'standaloneSidebar';
  aside.innerHTML = `
    <a class="standalone-brand" href="index.html#/">
      <svg class="st-logo" viewBox="0 0 40 44" fill="none" aria-hidden="true"><path fill="#53efd2" d="M20 0 39 10 20 21 1 10Z"/><path fill="#23bda9" d="M1 14 18 24v19L1 33Z"/><path fill="#85f9d8" d="m39 14-17 10v19l17-10Z"/></svg>
      <span><b>UE5 <i>Hub</i></b><small>Games Development</small></span>
    </a>
    <nav class="standalone-nav">${navHtml}</nav>
    <div class="standalone-side-note">COURSE HUB<br><span>Learn • make • check • reference</span></div>
  `;

  const contextual = page === 'checks'
    ? `<a href="index.html#/pathways/blueprint-foundations-lab">Blueprint Foundations</a><a href="cheatsheet.html">Cheat Sheet</a>`
    : `<a href="blueprint-checks.html">Blueprint Checks</a><a href="index.html#/tutorials">Quick Tutorials</a>`;

  const bar = document.createElement('header');
  bar.className = 'hub-shell-bar';
  bar.innerHTML = `
    <button class="standalone-menu" type="button" aria-label="Open navigation">☰</button>
    <div class="hub-shell-crumb">
      <span>${pageGroup}</span>
      <strong>${pageTitle}</strong>
    </div>
    <nav class="hub-shell-actions">${contextual}<a class="hub-return" href="index.html#/">Hub home</a></nav>
  `;

  document.body.prepend(bar);
  document.body.prepend(aside);
  document.body.classList.add('standalone-shell-ready', `standalone-${page}`);

  const dock=document.createElement('nav');
  dock.id='st-dock';dock.setAttribute('aria-label','Main sections');
  const dockLinks=groups.slice(0,2).flatMap(group=>group[1]);
  dockLinks.splice(4,0,...dockLinks.splice(1,1));
  dock.innerHTML=dockLinks.map(([code,label,href])=>
    `<a href="${href}" aria-label="${label}">${Studio.icon(code)}<span>${code==='snippets'?'Library':label}</span></a>`).join('');
  document.body.append(dock);
  const close=document.createElement('button');
  close.id='st-close-menu';close.textContent='×';close.setAttribute('aria-label','Close navigation');
  aside.prepend(close);
  close.onclick=()=>{aside.classList.remove('open');menu.focus()};
  const menu = bar.querySelector('.standalone-menu');
  const syncMenu = () => {
    const open=aside.classList.contains('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open?'Close navigation':'Open navigation');
    aside.inert=!!menu.offsetWidth&&!open;
  };
  menu.setAttribute('aria-controls',aside.id);
  menu.addEventListener('click', () => {
    if(aside.classList.toggle('open')) { syncMenu();aside.querySelector('a')?.focus(); }
  });
  new MutationObserver(syncMenu).observe(aside,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',syncMenu);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&aside.classList.contains('open')) {aside.classList.remove('open'); menu.focus();}
  });
  syncMenu();

  aside.addEventListener('click', event => {
    if (event.target.closest('a') && matchMedia('(max-width: 820px)').matches) {
      aside.classList.remove('open');
    }
  });

  document.addEventListener('click', event => {
    if (!matchMedia('(max-width: 820px)').matches || !aside.classList.contains('open')) return;
    if (event.target.closest('.standalone-sidebar') || event.target.closest('.standalone-menu')) return;
    aside.classList.remove('open');
  });

  // The old standalone headers duplicate only a few links. The shared shell
  // now supplies full Hub navigation, so keep one interface rather than two.
  document.querySelector('body > .cheat-topbar')?.setAttribute('hidden','');
  document.querySelector('body > header.topbar:not(.hub-shell-bar)')?.setAttribute('hidden','');

  console.info('[standalone-shell] v3.48.3 active');
})();
