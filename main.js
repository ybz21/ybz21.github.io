(() => {
  const root = document.documentElement;
  const coarse = window.matchMedia('(pointer: coarse)');
  const setPointer = () => { root.dataset.pointer = coarse.matches ? 'coarse' : 'fine'; };
  setPointer();
  coarse.addEventListener('change', setPointer);

  // Real 18-week GitHub contribution intensity snapshot (0..4) for ybz21.
  const weeks = [
    [0,0,0,0,0,1,0],
    [1,2,1,2,2,0,1],
    [2,2,1,1,1,1,2],
    [1,3,1,1,1,1,1],
    [1,1,1,1,1,1,0],
    [1,1,1,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,1,1,4],
    [4,3,1,1,1,0,1],
    [1,1,3,2,2,1,1],
    [1,1,2,2,2,2,2],
    [2,2,3,1,3,4,2],
    [3,2,2,3,2,1,1],
    [1,1,1,1,3,2,1],
    [1,1,0,2,3,3,3],
    [3,4,3,2,3,2,1],
    [1,3,2,4,4,2,1],
    [1,2,4,4,4,2,0],
  ];
  const mapEl = document.getElementById('heatmap');
  if (mapEl) {
    const frag = document.createDocumentFragment();
    for (const col of weeks) {
      const div = document.createElement('div');
      div.className = 'col';
      for (const lvl of col) {
        const cell = document.createElement('i');
        cell.className = `c${lvl}`;
        div.appendChild(cell);
      }
      frag.appendChild(div);
    }
    mapEl.appendChild(frag);
  }

  // Bilingual dictionary
  const zh = {
    'nav.status': '正在构建 Roami',
    'nav.roami': 'Roami',
    'nav.projects': '开源项目',
    'nav.focus': '技术方向',
    'hero.loc': '中国 · 济南 · 开源开发者',
    'hero.title': '打造让 AI Agent 与本地算力挑大梁的实用系统。',
    'hero.lead': '专注编程 Agent 远程控制台、多节点本地大模型推理部署，以及顺手好用的开源开发者工具，全部开源在 GitHub。',
    'hero.cta': '探索 Roami',
    'hero.gh': 'GitHub 主页',
    'hero.more': '精选项目',
    'stat.contrib': '近一年提交',
    'stat.repos': '公开仓库',
    'stat.stars': '获得 Stars',
    'heat.title': '近 18 周 GitHub 活跃度',
    'tele.focus': '方向: Roami · DGX Spark · MLOps',
    's1.kicker': '主打产品',
    'roami.tagline': 'Agent 在开发机上干活，你在手机上掌控全局。',
    'roami.desc': '一个远程控制台，统管 Claude Code、Codex、OpenCode、Pi 等编程 Agent。通过浏览器或 Android App 启动持久会话、发送指令、跟进进展、随时接管终端。',
    'roami.p1': '内置原生终端宿主 roami-term，支持 Linux 与 macOS 常驻运行',
    'roami.p2': '独立 Git worktree、多 Agent 蜂群协作，以及 Skills / MCP / CLI 市场',
    'roami.p3': '集成文件与 Git 工作区、开发机 Chrome 镜像与 Android 真机镜像',
    'roami.site': '访问 Roami 官网',
    'roami.source': '源码',
    'roami.releases': '下载版本',
    'tab.home': '首页',
    'tab.projects': '项目',
    'tab.tools': '工作区',
    's2.kicker': '开源作品',
    'projects.title': '精选开源项目',
    'flt.all': '全部',
    'flt.inf': '推理与 MLOps',
    'flt.tools': '效率工具',
    'projects.all': '全部仓库',
    'tag.pinned': '置顶',
    'p1.d': 'NVIDIA DGX Spark (GB10) 大模型推理部署方案合集与实测报告，涵盖单节点与 ConnectX-7 光缆双节点 TP=2。',
    'p2.d': '一键唤醒的跨平台语音输入工具，快速准确、告别打字摩擦，支持 Windows、macOS 与 Linux。',
    'p2.s1': '长按快捷键',
    'p2.s2': '开口说话',
    'p2.s3': '自动输入',
    'p3.d': '自定义 IPTV 视频源订阅服务器，配合 my-tv 使用，自主管理订阅频道列表。',
    'p4.d': 'MLOps 工程落地与流水线编排实践，覆盖 Airflow 与生产级机器学习工作流。',
    'p5.d': '自建私有 Hugging Face Hub 服务，用本地模型和数据集无缝对接 transformers 与 datasets。',
    's3.kicker': '方向与理念',
    'focus.title': '长期深耕的方向',
    'f1.t': 'Agent 编排与远程控制',
    'f1.d': '把命令行编程 Agent 变成持久、可续接、跨设备协作的工作流，同时让代码、终端与凭据始终留在自己的开发机上。',
    'f2.t': '本地算力与大模型推理',
    'f2.d': '挖掘桌面级 Blackwell 与 ConnectX-7 双节点硬件潜力，落地 NVFP4 量化、投机解码与可复现的真实吞吐评测。',
    'f3.t': '务实的开源工具',
    'f3.d': '精简部署、克制设计、用实测数据说话——持续打磨自己每天都在真实使用的开发者工具。',
    'foot.loc': '中国 · 济南',
    'foot.roami': 'Roami 官网',
    'foot.repos': '全部仓库',
    'foot.releases': 'Roami 下载',
  };
  const meta = {
    en: { title: document.title, toggle: '中文', aria: '切换到中文' },
    zh: { title: 'ybz21 — 开源开发者 · Roami 与本地 AI', toggle: 'EN', aria: 'Switch to English' },
  };

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const en = new Map(nodes.map((n) => [n, n.textContent]));
  const hrefs = [...document.querySelectorAll('[data-href-zh]')].map((a) => [a, a.getAttribute('href')]);

  let currentShot = 'hero';
  const stageImg = document.getElementById('stage-img');
  function updateStage(lang) {
    if (!stageImg) return;
    stageImg.src = `assets/${currentShot}.${lang === 'zh' ? 'zh' : 'en'}.webp`;
  }

  function apply(lang) {
    const isZh = lang === 'zh';
    root.lang = isZh ? 'zh-CN' : 'en';
    for (const n of nodes) {
      const k = n.dataset.i18n;
      n.textContent = isZh && zh[k] ? zh[k] : en.get(n);
    }
    for (const [a, h] of hrefs) a.setAttribute('href', isZh ? a.dataset.hrefZh : h);
    updateStage(lang);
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

  // Roami interactive screenshot switcher
  const tabs = [...document.querySelectorAll('[data-shot-key]')];
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      currentShot = tab.dataset.shotKey;
      for (const t of tabs) {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      }
      updateStage(lang);
    });
  }

  // Project category filter
  const bento = document.getElementById('bento-grid');
  const cards = [...document.querySelectorAll('#bento-grid .card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  for (const btn of filters) {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      for (const f of filters) f.classList.toggle('active', f === btn);
      bento.classList.toggle('filtered', target !== 'all');
      for (const c of cards) {
        const cats = (c.dataset.cat || '').split(' ');
        c.classList.toggle('hidden', target !== 'all' && !cats.includes(target));
      }
    });
  }

  // Copy install command
  for (const btn of document.querySelectorAll('[data-copy]')) {
    btn.addEventListener('click', async () => {
      const text = document.getElementById(btn.dataset.copy).textContent;
      try { await navigator.clipboard.writeText(text); } catch { return; }
      btn.classList.add('done');
      btn.querySelector('use').setAttribute('href', '#i-check');
      setTimeout(() => {
        btn.classList.remove('done');
        btn.querySelector('use').setAttribute('href', '#i-copy');
      }, 1500);
    });
  }

  // Subtle pointer-follow glow on Bento cards (fine pointer only)
  if (!coarse.matches) {
    for (const card of document.querySelectorAll('.card.glow')) {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }
  }

  // Progressive refresh of public GitHub counters (fails silently offline or rate-limited)
  if (location.protocol.startsWith('http')) {
    fetch('https://api.github.com/users/ybz21/repos?per_page=100&type=owner')
      .then((r) => (r.ok ? r.json() : null))
      .then((repos) => {
        if (!Array.isArray(repos)) return;
        const owned = repos.filter((r) => !r.fork);
        const totalStars = owned.reduce((s, r) => s + (r.stargazers_count || 0), 0);
        const set = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.textContent = String(val); };
        set('stat-repos', repos.length);
        if (totalStars > 0) set('stat-stars', totalStars);
        const roami = owned.find((r) => r.name === 'Roami');
        if (roami) set('roami-stars', roami.stargazers_count);
        const mytv = owned.find((r) => r.name === 'my-tv-server');
        if (mytv) set('mytv-stars', mytv.stargazers_count);
      })
      .catch(() => {});
  }
})();
