/* GitStage · 开源剧场 — 纯前端 SPA（Hash 路由，无外链脚本依赖） */
(function () {
  'use strict';
  var DATA = window.GITSTAGE_DATA || { projects: [], snapshot: '' };
  var PROJECTS = DATA.projects || [];
  var CATS = ['pet', 'creative', 'art', 'motion', 'music', 'toy', 'ai', 'tool'];

  var I18N = {
    zh: {
      tagline: '像逛 Steam 一样逛 GitHub — 先看演示，再读代码',
      brandSub: '开源项目演示发现站', discover: '发现', surprise: '随便逛逛', charts: '榜单',
      topics: '专题', stars: '我的 Star', recent: '最近浏览', catGroup: '项目分类',
      searchPh: '搜索项目、关键词、Topic…', searchInputPh: '输入项目名、描述或 Topic 关键词…',
      heroWatch: '观看演示', star: '收藏 Star', starred: '已收藏', github: '原仓库',
      more: '更多演示', all: '全部', chartsSub: '榜单', byStars: '按 Star 热度',
      byNew: '最新创建', byUpdate: '最近更新', topicsSub: '按兴趣专题挑选', countUnit: '个项目',
      myStarsTab: '我的 Star', recentTab: '最近浏览', emptyStars: '还没有收藏项目，点卡片右上角 ☆ 或详情页「收藏 Star」即可加入。',
      emptyRecent: '暂无最近浏览记录。', goBrowse: '去逛逛 →', dataSnap: '数据快照',
      snapshotNote: '数据来自 GitHub 官方 API（非实时）。演示媒体与原项目版权归原作者及仓库所有，本站仅做演示索引，不镜像源码；点按即可前往原出处。',
      footerNote: 'GitStage · 开源剧场 — 独立开发的演示聚合页面，与 Steam / GitHub 无官方隶属关系。',
      dlTitle: '下载 / 安装包', dlFor: '当前系统适配', dlAll: '全部文件', dlReleasePage: '前往 GitHub Release 页面',
      dlSource: '下载源码 ZIP（GitHub 官方）', dlNoAssets: '作者未提供可直接安装包，可前往 Release 页或下载源码自行运行。',
      dlDirect: '下载', related: '同类推荐', highlights: 'README 亮点摘录（原文）',
      language: '语言', updated: '最近更新', created: '创建于', owner: '作者',
      itemsUnit: '项演示', mediaImg: '截图', mediaGif: 'GIF 动图', mediaVideo: '视频',
      mediaFailed: '原媒体加载失败，已显示封面图', openMedia: '在新窗口打开原媒体',
      searchHint: '↑ ↓ 选择 · Enter 打开 · Esc 关闭', searchEmpty: '没有找到匹配的项目，换个关键词试试',
      toastStar: '已加入我的 Star', toastUnstar: '已取消收藏', navSearch: '搜索',
      cat_pet: '桌面伙伴与宠物', cat_creative: '创意编程', cat_art: '生成艺术', cat_motion: '动效与 WebGL',
      cat_music: '音乐与声音', cat_toy: '交互玩具', cat_ai: 'AI 与智能体', cat_tool: '实用工具'
    },
    en: {
      tagline: 'Browse GitHub like Steam — watch the demo before you read the code',
      brandSub: 'Discover GitHub through demos', discover: 'Discover', surprise: 'Surprise me', charts: 'Charts',
      topics: 'Topics', stars: 'My Stars', recent: 'Recent', catGroup: 'Categories',
      searchPh: 'Search projects, keywords, topics…', searchInputPh: 'Search name, description or topic…',
      heroWatch: 'Watch demo', star: 'Star', starred: 'Starred', github: 'GitHub',
      more: 'More demos', all: 'All', chartsSub: 'Charts', byStars: 'By Stars', byNew: 'Newest',
      byUpdate: 'Recently updated', topicsSub: 'Browse by interest', countUnit: 'projects',
      myStarsTab: 'My Stars', recentTab: 'Recently viewed', emptyStars: 'No saved projects yet. Click ☆ on a detail page to save one in this browser.',
      emptyRecent: 'No recently viewed items.', goBrowse: 'Start browsing →', dataSnap: 'Data snapshot',
      snapshotNote: 'Data comes from the official GitHub API (non-realtime). Demos and projects belong to their original authors; this site only indexes them and does not mirror code.',
      footerNote: 'GitStage — an independent demo directory, not affiliated with Steam or GitHub.',
      dlTitle: 'Download', dlFor: 'For your OS', dlAll: 'All files', dlReleasePage: 'Open GitHub Release page',
      dlSource: 'Download source ZIP (from GitHub)', dlNoAssets: 'No packaged installer published by the author. Use the release page or source ZIP.',
      dlDirect: 'Get', related: 'More like this', highlights: 'README highlights (original text)',
      language: 'Language', updated: 'Updated', created: 'Created', owner: 'Owner',
      itemsUnit: 'demos', mediaImg: 'Image', mediaGif: 'GIF', mediaVideo: 'Video',
      mediaFailed: 'Original media failed to load; showing cover.', openMedia: 'Open original media',
      searchHint: '↑ ↓ navigate · Enter open · Esc close', searchEmpty: 'No matching projects found.',
      toastStar: 'Saved to My Stars', toastUnstar: 'Removed from My Stars', navSearch: 'Search',
      cat_pet: 'Desktop Pets', cat_creative: 'Creative Coding', cat_art: 'Generative Art', cat_motion: 'Motion & WebGL',
      cat_music: 'Music & Sound', cat_toy: 'Interactive Toys', cat_ai: 'AI & Agents', cat_tool: 'Handy Tools'
    },
    ja: {
      tagline: 'Steamを見るようにGitHubを — コードの前に、まずデモを',
      brandSub: 'デモで見つけるGitHub', discover: 'トップ', surprise: 'おまかせ', charts: 'ランキング',
      topics: '特集', stars: 'お気に入り', recent: '最近見た', catGroup: 'カテゴリ',
      searchPh: 'プロジェクトやトピックを検索…', searchInputPh: '名前・説明・トピックで検索…',
      heroWatch: 'デモを見る', star: 'お気に入り', starred: '登録済み', github: 'リポジトリ',
      more: 'もっと見る', all: 'すべて', chartsSub: 'ランキング', byStars: 'Star順',
      byNew: '新規作成順', byUpdate: '更新順', topicsSub: '興味のあるテーマから探す', countUnit: '件',
      myStarsTab: 'お気に入り', recentTab: '最近見た', emptyStars: 'まだ登録がありません。詳細ページの「お気に入り」で保存できます。',
      emptyRecent: '履歴はありません。', goBrowse: '探しに行く →', dataSnap: 'データ取得日時',
      snapshotNote: 'データはGitHub公式API由来（リアルタイムではありません）。デモ素材とプロジェクトの権利は各作者に帰属します。本サイトは索引のみを提供します。',
      footerNote: 'GitStage — 非公式のデモ索引サイトです。Steam / GitHub 公式とは関係ありません。',
      dlTitle: 'ダウンロード', dlFor: 'お使いのOS向け', dlAll: 'すべてのファイル', dlReleasePage: 'GitHub Releaseページへ',
      dlSource: 'ソースZIPをダウンロード', dlNoAssets: '配布パッケージがないプロジェクトです。ReleaseページまたはソースZIPをご利用ください。',
      dlDirect: 'DL', related: '関連プロジェクト', highlights: 'READMEのポイント（原文）',
      language: '言語', updated: '更新日', created: '作成日', owner: '作者',
      itemsUnit: '件のデモ', mediaImg: '画像', mediaGif: 'GIF', mediaVideo: '動画',
      mediaFailed: '元メディアを読み込めなかったため表紙を表示しています', openMedia: '元のメディアを開く',
      searchHint: '↑ ↓ 選択 · Enter 開く · Esc 閉じる', searchEmpty: '一致するプロジェクトがありません',
      toastStar: 'お気に入りに追加しました', toastUnstar: '解除しました', navSearch: '検索',
      cat_pet: 'デスクトップペット', cat_creative: 'クリエイティブ', cat_art: '生成アート', cat_motion: 'モーション',
      cat_music: '音楽・サウンド', cat_toy: 'インタラクティブ', cat_ai: 'AI・エージェント', cat_tool: '便利ツール'
    },
    ko: {
      tagline: 'Steam 둘러보듯 GitHub를 — 코드 전에 데모부터',
      brandSub: '데모로 만나는 GitHub', discover: '발견', surprise: '무작위로', charts: '순위',
      topics: '주제', stars: '내 별표', recent: '최근 본 항목', catGroup: '카테고리',
      searchPh: '프로젝트·주제 검색…', searchInputPh: '이름, 설명, 토픽 검색…',
      heroWatch: '데모 보기', star: '별표', starred: '저장됨', github: '저장소',
      more: '더 많은 데모', all: '전체', chartsSub: '차트', byStars: 'Star 순',
      byNew: '최신 생성', byUpdate: '최근 업데이트', topicsSub: '관심 주제별 탐색', countUnit: '개',
      myStarsTab: '내 별표', recentTab: '최근 본 항목', emptyStars: '아직 저장한 프로젝트가 없습니다. 상세 페이지에서 별표를 눌러 보세요.',
      emptyRecent: '최근 기록이 없습니다.', goBrowse: '둘러보기 →', dataSnap: '데이터 기준 시각',
      snapshotNote: '데이터는 GitHub 공식 API 기반입니다(실시간 아님). 데모 미디어와 프로젝트의 권리는 원저작자에게 있으며, 본 사이트는 링크 인덱스만 제공합니다.',
      footerNote: 'GitStage — 독립적인 데모 디렉터리이며 Steam / GitHub 공식과 무관합니다.',
      dlTitle: '다운로드', dlFor: '내 OS용', dlAll: '전체 파일', dlReleasePage: 'GitHub Release 페이지',
      dlSource: '소스 ZIP 다운로드', dlNoAssets: '설치 패키지가 없습니다. Release 페이지 또는 소스 ZIP을 이용하세요.',
      dlDirect: '받기', related: '비슷한 프로젝트', highlights: 'README 핵심 발췌(원문)',
      language: '언어', updated: '업데이트', created: '생성일', owner: '제작자',
      itemsUnit: '개 데모', mediaImg: '이미지', mediaGif: 'GIF', mediaVideo: '영상',
      mediaFailed: '원본 미디어 로딩 실패로 표지를 표시합니다', openMedia: '원본 미디어 열기',
      searchHint: '↑ ↓ 선택 · Enter 열기 · Esc 닫기', searchEmpty: '검색 결과가 없습니다',
      toastStar: '별표에 저장했습니다', toastUnstar: '별표 해제됨', navSearch: '검색',
      cat_pet: '데스크톱 펫', cat_creative: '크리에이티브', cat_art: '제너러티브', cat_motion: '모션·WebGL',
      cat_music: '음악·사운드', cat_toy: '인터랙티브', cat_ai: 'AI·에이전트', cat_tool: '도구'
    }
  };

  function detectLang() {
    try {
      var saved = localStorage.getItem('gs_lang');
      if (saved && I18N[saved]) return saved;
    } catch (e) {}
    var nav = (navigator.language || 'zh').toLowerCase();
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('ko') === 0) return 'ko';
    return 'en';
  }
  var lang = detectLang();
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.zh[k] || k; }
  function catName(c) { return t('cat_' + c); }

  function lsGet(k, def) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? def : v; }
    catch (e) { return def; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var byId = {};
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  var state = {
    catFilter: 'all',
    chartSort: 'stars',
    starTab: 'stars',
    heroIdx: 0,
    heroTimer: null,
    searchSel: 0,
    searchList: []
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function fmtNum(n) {
    n = Number(n || 0);
    if (n >= 10000) return (n / 1000).toFixed(1) + 'k';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._tm); el._tm = setTimeout(function () { el.classList.remove('show'); }, 2000);
  }
  function getStars() { return lsGet('gs_stars', []); }
  function isStarred(id) { return getStars().indexOf(id) !== -1; }
  function toggleStar(id) {
    var arr = getStars(); var i = arr.indexOf(id);
    if (i >= 0) { arr.splice(i, 1); toast(t('toastUnstar')); }
    else { arr.unshift(id); toast(t('toastStar')); }
    lsSet('gs_stars', arr); return i < 0;
  }
  function pushRecent(id) {
    var arr = lsGet('gs_recent', []).filter(function (x) { return x !== id; });
    arr.unshift(id); lsSet('gs_recent', arr.slice(0, 30));
  }

  function mediaBadges(p) {
    var kinds = {};
    p.media.forEach(function (m) { kinds[m.kind] = (kinds[m.kind] || 0) + 1; });
    var out = '';
    if (kinds.video) out += '<span class="mtag vid">▶ ' + kinds.video + ' ' + t('mediaVideo') + '</span>';
    if (kinds.gif) out += '<span class="mtag">GIF ×' + kinds.gif + '</span>';
    return out || '<span class="mtag">' + t('mediaImg') + '</span>';
  }

  function cardHTML(p) {
    var sOn = isStarred(p.id);
    return '<article class="card" data-go="' + esc(p.id) + '">' +
      '<div class="card-media" style="background:' + esc(p.color || '#132033') + '">' +
        '<img src="' + esc(p.cover) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<div class="card-badges"><span class="badge">' + esc(catName(p.cat)) + '</span></div>' +
        '<div class="card-mtype">' + mediaBadges(p) + '</div>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-title"><span>' + esc(p.name) + '</span><span title="' + esc(sOn ? t('starred') : t('star')) + '" style="color:' + (sOn ? '#f4b942' : '#3b4f66') + '">★</span></div>' +
        '<div class="card-desc">' + esc(p.desc || p.full) + '</div>' +
        '<div class="card-foot"><span><span class="stars-num">★ ' + fmtNum(p.stars) + '</span> · ' + esc(p.owner) + '</span><span>' + esc(p.lang || '') + '</span></div>' +
      '</div></article>';
  }

  function go(id) { location.hash = '#/repo/' + encodeURIComponent(id); }

  function surprise() {
    var idx = Math.floor(Math.random() * PROJECTS.length);
    if (PROJECTS[idx]) go(PROJECTS[idx].id);
  }

  /* ---------- 视图渲染 ---------- */
  function renderShell(activeNav) {
    var navItems = [
      ['#/home', '✦', t('discover'), 'discover', ''],
      ['#/charts', '📈', t('charts'), 'charts', ''],
      ['#/topics', '▦', t('topics'), 'topics', ''],
      ['#/stars', '★', t('stars'), 'stars', '<span class="pill">' + getStars().length + '</span>']
    ];
    var side = '<a class="brand" href="#/home" style="cursor:pointer"><div class="brand-logo">GS</div><div><div class="brand-name">GitStage</div><div class="brand-sub">' + esc(t('brandSub')) + '</div></div></a>';
    navItems.forEach(function (n) {
      side += '<a class="nav-item' + (activeNav === n[3] ? ' active' : '') + '" href="' + n[0] + '"><span class="nav-l"><span class="nav-ico">' + n[1] + '</span>' + esc(n[2]) + '</span>' + n[4] + '</a>';
    });
    side += '<button class="nav-item" id="sideSurprise" type="button"><span class="nav-l"><span class="nav-ico">🎲</span>' + esc(t('surprise')) + '</span></button>';
    side += '<div class="side-sec">' + esc(t('catGroup')) + '</div>';
    CATS.forEach(function (c) {
      var cnt = PROJECTS.filter(function (p) { return p.cat === c; }).length;
      if (!cnt) return;
      side += '<a class="nav-item side-cat' + (activeNav === 'cat:' + c ? ' active' : '') + '" href="#/cat/' + c + '"><span class="nav-l">' + esc(catName(c)) + '</span><span class="pill">' + cnt + '</span></a>';
    });
    side += '<div class="side-foot">© GitStage<br>Data: GitHub API</div>';
    document.getElementById('sidebar').innerHTML = side;
    var ss = document.getElementById('sideSurprise');
    if (ss) ss.addEventListener('click', surprise);

    var tabs = [
      ['discover', '#/home', '✦', t('discover')],
      ['topics', '#/topics', '▦', t('topics')],
      ['charts', '#/charts', '📈', t('charts')],
      ['search', '#', '🔍', t('navSearch')],
      ['stars', '#/stars', '★', t('stars')]
    ];
    document.getElementById('mobileTabbar').innerHTML = tabs.map(function (x) {
      return '<button class="mtab' + (activeNav === x[0] ? ' on' : '') + '" data-mtab="' + x[0] + '" data-href="' + x[1] + '" type="button"><span class="ico">' + x[2] + '</span><span>' + esc(x[3]) + '</span></button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-mtab]'), function (b) {
      b.addEventListener('click', function () {
        var href = b.getAttribute('data-href');
        if (b.getAttribute('data-mtab') === 'search') openSearch(); else location.hash = href.replace(/^#/, '');
      });
    });

    document.getElementById('searchPlaceholder').textContent = t('searchPh');
    document.getElementById('lblSurprise').textContent = t('surprise');
    document.getElementById('searchInput').placeholder = t('searchInputPh');
    document.getElementById('searchFoot').innerHTML = '<span>' + esc(t('searchHint')) + '</span>';
    document.getElementById('langSelect').value = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.getElementById('footer').innerHTML =
      '<div>' + esc(t('snapshotNote')) + '</div>' +
      '<div>' + esc(t('dataSnap')) + '：<b>' + esc(DATA.snapshot || '') + '</b> · ' + PROJECTS.length + ' ' + esc(t('countUnit')) + '</div>' +
      '<div>' + esc(t('footerNote')) + '</div>';
  }

  function renderHome(catFilter) {
    clearHeroTimer();
    state.catFilter = catFilter || 'all';
    var featuredPool = PROJECTS.filter(function (p) { return !p.cover_card; }).concat(PROJECTS.filter(function (p) { return p.cover_card; }));
    var featured = featuredPool.slice(0, 5);
    if (state.heroIdx >= featured.length) state.heroIdx = 0;
    var active = featured[state.heroIdx] || PROJECTS[0];
    var view = document.getElementById('view');
    if (!active) { view.innerHTML = '<div class="empty">Loading data…</div>'; return; }
    var activeNav = catFilter && catFilter !== 'all' ? 'cat:' + catFilter : 'discover';
    renderShell(activeNav);

    var chips = '<div class="chips" id="homeChips"><button class="chip' + (state.catFilter === 'all' ? ' on' : '') + '" data-cf="all" type="button">' + esc(t('all')) + '</button>' +
      CATS.map(function (c) {
        if (!PROJECTS.some(function (p) { return p.cat === c; })) return '';
        return '<button class="chip' + (state.catFilter === c ? ' on' : '') + '" data-cf="' + c + '" type="button">' + esc(catName(c)) + '</button>';
      }).join('') + '</div>';

    view.innerHTML =
      '<section class="hero" id="hero">' +
        '<div class="hero-bg-blur" style="background-image:url(' + esc(active.cover) + ')"></div>' +
        '<div class="hero-grid">' +
          '<div class="hero-left">' +
            '<div class="tag-row"><span class="badge gold">★ ' + fmtNum(active.stars) + '</span><span class="badge">' + esc(catName(active.cat)) + '</span></div>' +
            '<h1 class="hero-title">' + esc(active.name) + '</h1>' +
            '<p class="hero-desc">' + esc(active.desc) + '</p>' +
            '<div class="hero-stats"><span>★ <b>' + fmtNum(active.stars) + '</b></span><span>' + esc(t('language')) + ': <b>' + esc(active.lang || '-') + '</b></span><span>' + esc(t('updated')) + ': <b>' + esc(active.pushed) + '</b></span></div>' +
            '<div class="hero-actions">' +
              '<button class="btn btn-accent" id="heroWatch" type="button">▶ ' + esc(t('heroWatch')) + '</button>' +
              '<button class="btn ' + (isStarred(active.id) ? 'btn-gold' : 'btn-ghost') + '" id="heroStar" type="button">' + (isStarred(active.id) ? '★ ' + t('starred') : '☆ ' + t('star')) + '</button>' +
              '<a class="btn btn-ghost" href="' + esc(active.url) + '" target="_blank" rel="noopener">' + esc(t('github')) + ' ↗</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-right" id="heroRight">' +
            '<img src="' + esc(active.cover) + '" alt="' + esc(active.name) + '">' +
            '<div class="hero-fade"></div>' +
            '<div class="hero-play" id="heroPlay">▶</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-dots" id="heroDots">' + featured.map(function (_, i) {
          return '<button class="hero-dot' + (i === state.heroIdx ? ' on' : '') + '" data-hi="' + i + '" aria-label="slide ' + (i + 1) + '" type="button"></button>';
        }).join('') + '</div>' +
        '<div class="hero-arrows"><button class="circle-btn" id="heroPrev" type="button">‹</button><button class="circle-btn" id="heroNext" type="button">›</button></div>' +
      '</section>' +
      '<div class="sec-head"><h2 class="sec-title">' + esc(t('more')) + '</h2><span class="sec-sub" style="font-size:12px;color:var(--muted)">' + esc(t('tagline')) + '</span></div>' +
      chips +
      '<div class="grid" id="homeGrid"></div>';

    function drawGrid() {
      var list = state.catFilter === 'all' ? PROJECTS : PROJECTS.filter(function (p) { return p.cat === state.catFilter; });
      document.getElementById('homeGrid').innerHTML = list.map(cardHTML).join('');
    }
    drawGrid();

    function setHero(i) {
      state.heroIdx = (i + featured.length) % featured.length;
      renderHome(state.catFilter);
    }
    document.getElementById('heroDots').addEventListener('click', function (e) {
      var d = e.target.getAttribute('data-hi'); if (d !== null && d !== undefined) { clearHeroTimer(); setHero(parseInt(d, 10)); }
    });
    document.getElementById('heroPrev').addEventListener('click', function () { clearHeroTimer(); setHero(state.heroIdx - 1); });
    document.getElementById('heroNext').addEventListener('click', function () { clearHeroTimer(); setHero(state.heroIdx + 1); });
    document.getElementById('heroWatch').addEventListener('click', function () { go(active.id); });
    document.getElementById('heroPlay').addEventListener('click', function () { go(active.id); });
    document.getElementById('heroRight').querySelector('img').addEventListener('click', function () { go(active.id); });
    document.getElementById('heroStar').addEventListener('click', function () { toggleStar(active.id); renderHome(state.catFilter); });
    document.getElementById('homeChips').addEventListener('click', function (e) {
      var cf = e.target.getAttribute('data-cf');
      if (cf) { state.catFilter = cf; drawGrid(); renderChipsActive(); renderShell(cf === 'all' ? 'discover' : 'cat:' + cf); }
    });
    function renderChipsActive() {
      Array.prototype.forEach.call(document.querySelectorAll('#homeChips .chip'), function (ch) {
        ch.classList.toggle('on', ch.getAttribute('data-cf') === state.catFilter);
      });
    }
    state.heroTimer = setInterval(function () {
      // 自动轮播但不整页重绘，直接切下一个详情轻量刷新
      if (document.hidden || location.hash.indexOf('#/repo') === 0) return;
      state.heroIdx = (state.heroIdx + 1) % featured.length;
      updateHeroOnly(featured[state.heroIdx]);
    }, 7000);
    state._featured = featured;
  }

  function updateHeroOnly(p) {
    var box = document.querySelector('.hero-left');
    if (!box || !p) return;
    box.innerHTML =
      '<div class="tag-row"><span class="badge gold">★ ' + fmtNum(p.stars) + '</span><span class="badge">' + esc(catName(p.cat)) + '</span></div>' +
      '<h1 class="hero-title">' + esc(p.name) + '</h1>' +
      '<p class="hero-desc">' + esc(p.desc) + '</p>' +
      '<div class="hero-stats"><span>★ <b>' + fmtNum(p.stars) + '</b></span><span>' + esc(t('language')) + ': <b>' + esc(p.lang || '-') + '</b></span><span>' + esc(t('updated')) + ': <b>' + esc(p.pushed) + '</b></span></div>' +
      '<div class="hero-actions">' +
        '<button class="btn btn-accent" id="heroWatch" type="button">▶ ' + esc(t('heroWatch')) + '</button>' +
        '<button class="btn ' + (isStarred(p.id) ? 'btn-gold' : 'btn-ghost') + '" id="heroStar" type="button">' + (isStarred(p.id) ? '★ ' + t('starred') : '☆ ' + t('star')) + '</button>' +
        '<a class="btn btn-ghost" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t('github')) + ' ↗</a></div>';
    var hr = document.getElementById('heroRight');
    hr.querySelector('img').src = p.cover; hr.querySelector('img').alt = p.name;
    document.querySelector('.hero-bg-blur').style.backgroundImage = 'url(' + p.cover + ')';
    Array.prototype.forEach.call(document.querySelectorAll('.hero-dot'), function (d, i) {
      d.classList.toggle('on', i === state.heroIdx);
    });
    document.getElementById('heroWatch').addEventListener('click', function () { go(p.id); });
    document.getElementById('heroStar').addEventListener('click', function () { toggleStar(p.id); updateHeroOnly(p); });
  }

  function clearHeroTimer() { if (state.heroTimer) { clearInterval(state.heroTimer); state.heroTimer = null; } }

  function renderDetail(id) {
    clearHeroTimer();
    var p = byId[id];
    if (!p) { location.hash = '#/home'; return; }
    pushRecent(id);
    renderShell('');
    var curIdx = 0;

    function mediaInner(m) {
      if (m.kind === 'video') {
        return '<video src="' + esc(m.url) + '" poster="' + esc(p.cover) + '" controls loop playsinline preload="none"></video>';
      }
      return '<img src="' + esc(p.cover) + '" class="stage-img" alt="' + esc(p.name) + '">';
    }

    var drawToken = 0;
    function loadThumb(el, url) {
      if (!url) return;
      var pre = new Image();
      pre.onload = function () { if (el.isConnected) el.src = url; };
      pre.src = url;
    }

    function draw() {
      var m = p.media[curIdx];
      var kindLabel = m.kind === 'video' ? t('mediaVideo') : m.kind === 'gif' ? t('mediaGif') : t('mediaImg');
      var related = PROJECTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4);
      var view = document.getElementById('view');
      view.innerHTML =
        '<div class="crumb"><a href="#/home">' + esc(t('discover')) + '</a><span>/</span><a href="#/cat/' + esc(p.cat) + '">' + esc(catName(p.cat)) + '</a><span>/</span><b>' + esc(p.name) + '</b></div>' +
        '<div class="detail-grid">' +
          '<div>' +
            '<div class="stage">' +
              '<div class="stage-box" id="stageBox">' + mediaInner(m) +
                (p.media.length > 1 ? '<button class="stage-arrow l" id="stPrev" type="button">‹</button><button class="stage-arrow r" id="stNext" type="button">›</button>' : '') +
                '<div class="stage-meta"><span class="badge" id="stKindBadge">' + esc(m.kind === 'video' ? '▶ ' + t('mediaVideo') : kindLabel) + '</span><span class="badge gray">' + (curIdx + 1) + ' / ' + p.media.length + '</span><span class="badge gray" id="stLoadHint"></span></div>' +
              '</div>' +
              '<div class="stage-thumbs" id="stThumbs">' + p.media.map(function (mm, i) {
                return '<button class="sthumb' + (i === curIdx ? ' on' : '') + '" data-sti="' + i + '" type="button">' +
                  '<img src="' + esc(p.cover) + '" loading="lazy" alt="">' +
                  (mm.kind === 'video' ? '<span class="vplay">▶</span>' : '<span class="tidx">' + (mm.kind === 'gif' ? 'GIF ' : '#') + (i + 1) + '</span>') + '</button>';
              }).join('') + '</div>' +
            '</div>' +
          '</div>' +
          '<aside class="info-panel">' +
            '<h1 class="info-title">' + esc(p.name) + '</h1>' +
            '<div class="info-owner">' + esc(t('owner')) + '：' + esc(p.owner) + ' · ' + p.media.length + ' ' + esc(t('itemsUnit')) + '</div>' +
            '<p class="info-desc">' + esc(p.desc) + '</p>' +
            '<div class="info-actions">' +
              '<button class="btn ' + (isStarred(p.id) ? 'btn-gold' : 'btn-accent') + '" id="btnDetailStar" type="button">' + (isStarred(p.id) ? '★ ' + t('starred') : '☆ ' + t('star')) + '</button>' +
              '<button class="btn btn-accent" id="btnDownload" type="button" style="background:linear-gradient(180deg,#9be15d,#67b52c);color:#102408">⬇ ' + esc(t('dlTitle')) + '</button>' +
              '<a class="btn btn-ghost" href="' + esc(p.url) + '" target="_blank" rel="noopener">GitHub ↗ ' + esc(t('github')) + '</a>' +
              '<a class="btn btn-ghost btn-sm" href="' + esc(m.url) + '" target="_blank" rel="noopener" id="btnOpenMedia">' + esc(t('openMedia')) + ' ↗</a>' +
            '</div>' +
            '<div class="kv">' +
              '<div class="kv-item"><div class="kv-k">GitHub Stars</div><div class="kv-v stars-num">★ ' + fmtNum(p.stars) + ' <span style="font-size:11px;color:var(--muted2);font-weight:400">(' + p.stars + ')</span></div></div>' +
              '<div class="kv-item"><div class="kv-k">Forks</div><div class="kv-v">' + fmtNum(p.forks) + '</div></div>' +
              '<div class="kv-item"><div class="kv-k">' + esc(t('language')) + '</div><div class="kv-v">' + esc(p.lang || '-') + '</div></div>' +
              '<div class="kv-item"><div class="kv-k">' + esc(t('updated')) + '</div><div class="kv-v">' + esc(p.pushed) + '</div></div>' +
            '</div>' +
            (p.bullets && p.bullets.length ? '<div class="hl-title">' + esc(t('highlights')) + '</div><ul class="hl-list">' + p.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '') +
          '</aside>' +
        '</div>' +
        (related.length ? '<div class="sec-head" style="margin-top:30px"><h2 class="sec-title">' + esc(t('related')) + '</h2><a class="btn btn-ghost btn-sm" href="#/cat/' + esc(p.cat) + '">' + esc(catName(p.cat)) + ' →</a></div><div class="grid">' + related.map(cardHTML).join('') + '</div>' : '');

      drawToken++;
      var myToken = drawToken;
      var stImg = document.querySelector('#stageBox .stage-img');
      var hintEl = document.getElementById('stLoadHint');
      if (stImg) {
        hintEl.textContent = '封面预览 · 原演示加载中…';
        var pre = new Image();
        var settled = false;
        pre.onload = function () {
          settled = true;
          if (myToken !== drawToken || !stImg.isConnected) return;
          stImg.src = m.fast || m.url; hintEl.textContent = '';
        };
        pre.onerror = function () {
          settled = true;
          if (myToken !== drawToken || !stImg.isConnected) return;
          hintEl.textContent = '原图暂不可达，已显示封面';
        };
        pre.src = m.fast || m.url;
        setTimeout(function () {
          if (!settled && myToken === drawToken && hintEl.isConnected) hintEl.textContent = '原图加载较慢，可点右侧在新窗口打开';
        }, 10000);
      } else if (hintEl) {
        hintEl.textContent = '点 ▶ 播放原视频';
      }
      Array.prototype.forEach.call(document.querySelectorAll('#stThumbs .sthumb'), function (th, i) {
        var im = th.querySelector('img');
        var mm = p.media[i];
        if (im && mm && mm.kind !== 'video') loadThumb(im, mm.fast || mm.url);
      });
      function step(d) { curIdx = (curIdx + d + p.media.length) % p.media.length; draw(); }
      var prev = document.getElementById('stPrev'), next = document.getElementById('stNext');
      if (prev) prev.addEventListener('click', function () { step(-1); });
      if (next) next.addEventListener('click', function () { step(1); });
      document.getElementById('stThumbs').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-sti]');
        if (btn) { curIdx = parseInt(btn.getAttribute('data-sti'), 10); draw(); }
      });
      document.getElementById('btnDetailStar').addEventListener('click', function () { toggleStar(p.id); draw(); });
      document.getElementById('btnDownload').addEventListener('click', function () { openDownload(p); });
    }
    draw();
  }

  function renderTopics() {
    clearHeroTimer();
    renderShell('topics');
    var cards = CATS.map(function (c) {
      var list = PROJECTS.filter(function (p) { return p.cat === c; });
      if (!list.length) return '';
      var mosList = list.slice(0, 3).map(function (p) { return '<div style="background-image:url(' + esc(p.cover) + ')"></div>'; });
      while (mosList.length < 3) mosList.push('<div style="background:#0e1a28"></div>');
      var mos = mosList.join('');
      return '<div class="topic-card" data-cat="' + c + '"><div class="topic-mosaic">' + mos + '</div><div class="topic-body"><b style="font-size:15px">' + esc(catName(c)) + '</b><span class="pill">' + list.length + ' ' + esc(t('countUnit')) + '</span></div></div>';
    }).join('');
    document.getElementById('view').innerHTML = '<div class="sec-head"><h2 class="sec-title">' + esc(t('topicsSub')) + '</h2></div><div class="topics-grid">' + cards + '</div>';
    document.getElementById('view').addEventListener('click', function (e) {
      var tc = e.target.closest('[data-cat]');
      if (tc) location.hash = '#/cat/' + tc.getAttribute('data-cat');
    });
  }

  function renderCharts(sort) {
    clearHeroTimer();
    state.chartSort = sort || 'stars';
    renderShell('charts');
    var list = PROJECTS.slice();
    if (state.chartSort === 'new') list.sort(function (a, b) { return (b.created || '').localeCompare(a.created || ''); });
    else if (state.chartSort === 'upd') list.sort(function (a, b) { return (b.pushed || '').localeCompare(a.pushed || ''); });
    else list.sort(function (a, b) { return b.stars - a.stars; });

    var rows = list.map(function (p, i) {
      return '<div class="rank-row" data-go="' + esc(p.id) + '">' +
        '<div class="rank-no' + (i < 3 ? ' top' : '') + '">' + (i + 1) + '</div>' +
        '<div class="rank-thumb"><img src="' + esc(p.cover) + '" loading="lazy" alt="' + esc(p.name) + '"></div>' +
        '<div><div class="rank-name">' + esc(p.name) + ' <span class="badge" style="margin-left:6px">' + esc(catName(p.cat)) + '</span></div><div class="rank-desc">' + esc(p.desc) + '</div></div>' +
        '<div class="rank-meta"><div class="stars-num">★ ' + fmtNum(p.stars) + '</div><div>' + esc(t('updated')) + ' ' + esc(p.pushed) + '</div></div></div>';
    }).join('');

    document.getElementById('view').innerHTML =
      '<div class="sec-head"><h2 class="sec-title">' + esc(t('chartsSub')) + '</h2><span style="font-size:12px;color:var(--muted)">' + esc(t('dataSnap')) + ': ' + esc(DATA.snapshot) + '</span></div>' +
      '<div class="tabs">' +
        '<button class="tab' + (state.chartSort === 'stars' ? ' on' : '') + '" data-sort="stars" type="button">' + esc(t('byStars')) + '</button>' +
        '<button class="tab' + (state.chartSort === 'new' ? ' on' : '') + '" data-sort="new" type="button">' + esc(t('byNew')) + '</button>' +
        '<button class="tab' + (state.chartSort === 'upd' ? ' on' : '') + '" data-sort="upd" type="button">' + esc(t('byUpdate')) + '</button>' +
      '</div><div class="rank-list">' + rows + '</div>';
    document.querySelectorAll('.tabs .tab').forEach(function (tb) {
      tb.addEventListener('click', function () { renderCharts(tb.getAttribute('data-sort')); });
    });
  }

  function renderStars(tab) {
    clearHeroTimer();
    state.starTab = tab || 'stars';
    renderShell('stars');
    var ids = state.starTab === 'recent' ? lsGet('gs_recent', []) : getStars();
    var list = ids.map(function (i) { return byId[i]; }).filter(Boolean);
    var body = list.length ? '<div class="grid">' + list.map(cardHTML).join('') + '</div>'
      : '<div class="empty"><p>' + esc(state.starTab === 'recent' ? t('emptyRecent') : t('emptyStars')) + '</p><a class="btn btn-accent" href="#/home">' + esc(t('goBrowse')) + '</a></div>';
    document.getElementById('view').innerHTML =
      '<div class="tabs">' +
        '<button class="tab' + (state.starTab === 'stars' ? ' on' : '') + '" data-st="stars" type="button">★ ' + esc(t('myStarsTab')) + ' (' + getStars().length + ')</button>' +
        '<button class="tab' + (state.starTab === 'recent' ? ' on' : '') + '" data-st="recent" type="button">🕘 ' + esc(t('recentTab')) + '</button>' +
      '</div>' + body;
    document.querySelectorAll('[data-st]').forEach(function (b) {
      b.addEventListener('click', function () { renderStars(b.getAttribute('data-st')); });
    });
  }

  /* ---------- 搜索 ---------- */
  function openSearch() {
    document.getElementById('searchMask').classList.add('open');
    var inp = document.getElementById('searchInput');
    inp.value = ''; state.searchSel = 0; state.searchList = [];
    drawSearch(''); setTimeout(function () { inp.focus(); }, 30);
  }
  function closeSearch() { document.getElementById('searchMask').classList.remove('open'); }

  function scoreProject(p, q) {
    q = q.trim().toLowerCase(); if (!q) return 1;
    var tokens = q.split(/\s+/); var total = 0;
    var hayName = p.name.toLowerCase(), hayFull = p.full.toLowerCase(), hayDesc = (p.desc || '').toLowerCase();
    var hayTopics = (p.topics || []).join(' ').toLowerCase() + ' ' + catName(p.cat).toLowerCase() + ' ' + p.cat;
    tokens.forEach(function (tok) {
      if (hayName === tok) total += 100;
      else if (hayName.indexOf(tok) !== -1) total += 40;
      if (hayFull.indexOf(tok) !== -1) total += 10;
      if (hayTopics.indexOf(tok) !== -1) total += 15;
      if (hayDesc.indexOf(tok) !== -1) total += 6;
    });
    return total;
  }

  function drawSearch(q) {
    var box = document.getElementById('searchResults');
    if (!q.trim()) {
      var featured = PROJECTS.slice(0, 6);
      state.searchList = featured;
      box.innerHTML = featured.map(srItem).join('');
      return;
    }
    var scored = PROJECTS.map(function (p) { return { p: p, s: scoreProject(p, q) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s || b.p.stars - a.p.stars; })
      .map(function (x) { return x.p; });
    state.searchList = scored.slice(0, 10);
    if (state.searchSel >= state.searchList.length) state.searchSel = 0;
    box.innerHTML = state.searchList.length ? state.searchList.map(srItem).join('') : '<div class="empty">' + esc(t('searchEmpty')) + '</div>';
  }
  function srItem(p, i) {
    return '<div class="sr-item' + (i === state.searchSel && (document.getElementById('searchInput').value.trim()) ? ' sel' : '') + '" data-sid="' + esc(p.id) + '">' +
      '<img class="sr-thumb" src="' + esc(p.cover) + '" alt=""><div><div class="sr-title">' + esc(p.name) + ' <span style="font-size:11px;color:#f4b942">★ ' + fmtNum(p.stars) + '</span></div><div class="sr-sub">' + esc(catName(p.cat)) + ' · ' + esc((p.desc || '').slice(0, 72)) + '</div></div></div>';
  }

  /* ---------- 下载弹窗 ---------- */
  function openDownload(p) {
    document.getElementById('dlTitle').textContent = p.name + ' — ' + t('dlTitle');
    var rel = p.release || { tag: '', url: p.url + '/releases', assets: [] };
    var ua = navigator.userAgent.toLowerCase();
    var osKey = ua.indexOf('win') !== -1 ? 'win' : ua.indexOf('mac') !== -1 ? 'mac' : 'linux';
    function osMatch(a) {
      var n = a.name.toLowerCase();
      if (osKey === 'win') return /\.(exe|msi|bat|zip)$/.test(n) && n.indexOf('mac') === -1 && n.indexOf('linux') === -1 && n.indexOf('src') === -1;
      if (osKey === 'mac') return n.indexOf('.dmg') !== -1 || n.indexOf('.pkg') !== -1 || n.indexOf('mac') !== -1 || n.indexOf('darwin') !== -1 || n.indexOf('osx') !== -1;
      return n.indexOf('.appimage') !== -1 || n.indexOf('.deb') !== -1 || n.indexOf('.rpm') !== -1 || n.indexOf('linux') !== -1;
    }
    var assets = rel.assets || [];
    var mine = assets.filter(osMatch);
    function itemHTML(a) {
      var sz = a.size ? ' (' + (a.size / 1048576).toFixed(1) + ' MB)' : '';
      return '<a class="dl-item" href="' + esc(a.url) + '" target="_blank" rel="noopener"><span>' + esc(a.name) + '<small style="color:var(--muted);margin-left:6px">' + esc(sz) + '</small></span><b style="color:var(--accent)">' + esc(t('dlDirect')) + ' ⬇</b></a>';
    }
    var html = '';
    if (assets.length) {
      if (mine.length) html += '<div class="hl-title" style="margin-top:0">' + esc(t('dlFor')) + ' · ' + esc(rel.tag) + '</div>' + mine.map(itemHTML).join('');
      html += '<div class="hl-title">' + esc(t('dlAll')) + ' (' + assets.length + ')</div>' + assets.slice(0, 30).map(itemHTML).join('');
    } else {
      html += '<p style="font-size:13px;color:var(--muted);line-height:1.6">' + esc(t('dlNoAssets')) + '</p>';
    }
    html += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">' +
      '<a class="btn btn-accent" href="' + esc(rel.url) + '" target="_blank" rel="noopener">' + esc(t('dlReleasePage')) + ' ↗</a>' +
      '<a class="btn btn-ghost" href="' + esc(p.url) + '/archive/HEAD.zip" target="_blank" rel="noopener">' + esc(t('dlSource')) + '</a>' +
      '</div>' +
      '<p style="font-size:11px;color:var(--muted2);margin-top:10px">GitHub serves release files directly. 下载文件由 GitHub 官方直接提供，本站不存储任何安装包。</p>';
    document.getElementById('dlBody').innerHTML = html;
    document.getElementById('dlMask').classList.add('open');
  }

  /* ---------- 路由与事件 ---------- */
  function route() {
    var h = location.hash || '#/home';
    if (h.indexOf('#/repo/') === 0) renderDetail(decodeURIComponent(h.slice(7)));
    else if (h.indexOf('#/cat/') === 0) renderHome(h.slice(6));
    else if (h.indexOf('#/topics') === 0) renderTopics();
    else if (h.indexOf('#/charts') === 0) renderCharts('stars');
    else if (h.indexOf('#/stars') === 0) renderStars('stars');
    else renderHome('all');
    window.scrollTo(0, 0);
  }

  document.getElementById('view').addEventListener('click', function (e) {
    var c = e.target.closest('[data-go]');
    if (c) go(c.getAttribute('data-go'));
  });
  document.getElementById('searchResults').addEventListener('click', function (e) {
    var it = e.target.closest('[data-sid]');
    if (it) { closeSearch(); go(it.getAttribute('data-sid')); }
  });
  document.getElementById('btnSearch').addEventListener('click', openSearch);
  document.getElementById('btnCloseSearch').addEventListener('click', closeSearch);
  document.getElementById('searchMask').addEventListener('click', function (e) { if (e.target.id === 'searchMask') closeSearch(); });
  document.getElementById('btnCloseDl').addEventListener('click', function () { document.getElementById('dlMask').classList.remove('open'); });
  document.getElementById('dlMask').addEventListener('click', function (e) { if (e.target.id === 'dlMask') document.getElementById('dlMask').classList.remove('open'); });
  document.getElementById('btnSurprise').addEventListener('click', surprise);
  document.getElementById('langSelect').addEventListener('change', function () {
    lang = this.value;
    try { localStorage.setItem('gs_lang', lang); } catch (e) {}
    route();
  });
  document.getElementById('searchInput').addEventListener('input', function () {
    state.searchSel = 0; drawSearch(this.value);
  });
  document.getElementById('searchInput').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); state.searchSel = Math.min(state.searchList.length - 1, state.searchSel + 1); drawSearch(this.value); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); state.searchSel = Math.max(0, state.searchSel - 1); drawSearch(this.value); }
    else if (e.key === 'Enter') {
      var p = state.searchList[state.searchSel];
      if (p) { closeSearch(); go(p.id); }
    }
  });
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    else if (e.key === 'Escape') { closeSearch(); document.getElementById('dlMask').classList.remove('open'); }
  });
  window.addEventListener('hashchange', route);

  window.__gs = {
    get projects() { return PROJECTS; },
    get lang() { return lang; },
    get catFilter() { return state.catFilter; },
    getStars: getStars
  };

  route();
})();
