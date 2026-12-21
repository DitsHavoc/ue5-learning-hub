/* UE5 Learning Hub v3.48.3 — consistent shell for standalone reference pages */
(() => {
  'use strict';

  const path = location.pathname.toLowerCase();
  const page = path.endsWith('blueprint-checks.html') ? 'checks' : 'cheat';
  const pageTitle = page === 'checks' ? 'Blueprint Checks' : 'UE5 Cheat Sheet';
  const pageGroup = page === 'checks' ? 'Study tools' : 'Reference';

  const groups = [
    ['Main areas', [
      ['HOME','Home','index.html#/'],
      ['01','Paths','index.html#/paths'],
      ['02','Learn','index.html#/learn'],
      ['03','Build','index.html#/build'],
      ['04','Study','index.html#/study'],
      ['05','Level 4','index.html#/level4'],
      ['NEWS','News & Industry','index.html#/news']
    ]],
    ['Unreal learning', [
      ['TERM','Building Blocks','index.html#/blocks'],
      ['MAKE','Quick Tutorials','index.html#/tutorials']
    ]],
    ['Study tools', [
      ['TASK','Challenge Board','index.html#/challenges'],
      ['HW','Homework','index.html#/homework'],
      ['TEST','Revision Quizzes','index.html#/revision'],
      ['CHECK','Blueprint Checks','blueprint-checks.html']
    ]],
    ['Reference', [
      ['KEYS','UE5 Cheat Sheet','cheatsheet.html'],
      ['REF','Resource Library','index.html#/resources'],
      ['BP','Epic Paste Assists','index.html#/snippets'],
      ['A-Z','Glossary','index.html#/glossary']
    ]],

  ];

  const activeHref = page === 'checks' ? 'blueprint-checks.html' : 'cheatsheet.html';

  const navHtml = groups.map(([heading, links]) => `
    <div class="standalone-nav-heading">${heading}</div>
    ${links.map(([code,label,href]) =>
      `<a class="${href===activeHref?'active':''}" href="${href}">
        <span class="standalone-nav-code">${code}</span>
        <span>${label}</span>
      </a>`
    ).join('')}
  `).join('');

  const aside = document.createElement('aside');
  aside.className = 'standalone-sidebar';
  aside.id = 'standaloneSidebar';
  aside.innerHTML = `
    <a class="standalone-brand" href="index.html#/">
      <span class="standalone-brand-mark">U</span>
      <span><b>UE5</b><small>Games Development</small></span>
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
