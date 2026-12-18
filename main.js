(() => {
  const root = document.documentElement;
  const coarse = window.matchMedia('(pointer: coarse)');
  const setPointer = () => { root.dataset.pointer = coarse.matches ? 'coarse' : 'fine'; };
  setPointer();
  coarse.addEventListener('change', setPointer);

  const zh = {
    'nav.roami': 'Roami',
    'nav.projects': '开源项目',
    'hero.eyebrow': 'ybz21 · 开源主页',
    'hero.title': '为编程 Agent 与本地算力打造实用工具。',
    'hero.lead': '聚焦编程 Agent 远程控制台、本地大模型推理部署与日常开发效率工具，全部开源在 GitHub。',
    'roami.badge': '主打项目',
    'roami.sub': '随时随地，掌控 Claude Code、Codex、OpenCode、Pi 等编程 Agent。',
    'roami.desc': '把开发机上的编程 Agent 集中到一个远程控制台。通过手机或浏览器启动会话、发送指令、跟进进展，随时接管终端。',
    'roami.site': '访问 Roami 官网',
    'roami.downloads': '下载安装',
    'projects.title': '更多开源项目',
    'projects.all': '全部仓库',
    'p1.d': 'NVIDIA DGX Spark (GB10) 大模型推理部署方案合集与实测报告，覆盖单节点与双节点 ConnectX-7。',
    'p2.d': '一键唤醒的跨平台语音输入工具，快速准确，支持 Windows、macOS 与 Linux。',
    'p3.d': '自定义 IPTV 视频源订阅服务器，配合 my-tv 使用。',
    'p4.d': 'MLOps 流水线编排与工程落地实践笔记。',
    'foot.roami': 'Roami 官网',
    'foot.releases': 'Roami 下载',
  };
  const meta = {
    en: { title: document.title, toggle: '中文', aria: '切换到中文' },
    zh: { title: 'ybz21 — 开源主页与 Roami', toggle: 'EN', aria: 'Switch to English' },
  };

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const en = new Map(nodes.map((n) => [n, n.textContent]));
  const hrefs = [...document.querySelectorAll('[data-href-zh]')].map((a) => [a, a.getAttribute('href')]);

  function apply(lang) {
    const isZh = lang === 'zh';
    root.lang = isZh ? 'zh-CN' : 'en';
    for (const n of nodes) {
      const k = n.dataset.i18n;
      n.textContent = isZh && zh[k] ? zh[k] : en.get(n);
    }
    for (const [a, h] of hrefs) a.setAttribute('href', isZh ? a.dataset.hrefZh : h);
    for (const img of document.querySelectorAll('img[data-shot]')) {
      img.src = `assets/${img.dataset.shot}.${isZh ? 'zh' : 'en'}.webp`;
    }
    document.title = meta[lang].title;
    document.getElementById('lang-label').textContent = meta[lang].toggle;
    document.getElementById('lang-toggle').setAttribute('aria-label', meta[lang].aria);
  }

  const param = new URLSearchParams(location.search).get('lang');
  let lang = param || localStorage.getItem('ybz21-site-lang')
    || (/^zh/i.test(navigator.language) ? 'zh' : 'en');
  if (lang !== 'zh') lang = 'en';
  if (lang === 'zh') apply('zh');

  document.getElementById('lang-toggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('ybz21-site-lang', lang);
    apply(lang);
  });
})();
