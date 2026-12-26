/* ==========================================================================
   Albakry Games — Interactive Logic, AR/EN i18n, Filter & Live GitHub API
   ========================================================================== */

(function () {
  'use strict';

  const GITHUB_USER = 'mohbakry700-source';
  const CACHE_KEY = 'albakry_gh_stats_v1';
  const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

  // Bilingual Translations Dictionary
  const translations = {
    ar: {
      page_title: 'تعريبات البكري للألعاب | Albakry Games',
      brand_name: 'تعريبات البكري للألعاب',
      nav_projects: 'المشاريع',
      nav_stats: 'إحصائيات GitHub',
      nav_community: 'المجتمع والتواصل',
      hero_eyebrow: 'منصة التعريب والمودات العربية للأندرويد',
      hero_title: 'تعريبات البكري للألعاب <span class="accent">بجودة احترافية</span> وتجربة أونلاين متكاملة',
      hero_subtitle:
        'نطوّر تعريبات دقيقة للألعاب الاستراتيجية الكلاسيكية على الأندرويد، ونجهّز حزم مودات مستقرة بدون كراش، مع أدوات لعب جماعي أونلاين مخصصة لمجتمع اللاعبين العرب.',
      btn_browse: 'تصفح المشاريع',
      btn_telegram: 'قناة التليجرام',
      btn_github: 'حساب GitHub',
      metric_strings: 'نص معرّب بدقة',
      metric_mods: 'حزم مودات بدون كراش',
      metric_arch: 'دعم أندرويد الحديث',
      showcase_tag: 'الإصدار الأبرز',
      showcase_desc:
        'لانشر صلاح الدين المعرّب بالكامل للأندرويد مع أكثر من 50 خيار UCP، وإصلاح أزرار المناوشات، وربط مباشر مع Albakry Ranger.',
      showcase_item_1: 'حزمة التعريب الرسمية Albakry_Arabic_Crusader_v1.2.1.zip',
      showcase_item_2: '6 مودات جاهزة للأندرويد (Evrey, Firefly, Krarilotus, Winter Snow...)',
      showcase_item_3: 'زر مباشر لتطبيق Albakry Ranger مع نسخ تلقائي لـ IP الغرفة',
      btn_view_repo: 'عرض المستودع على GitHub',
      projects_kicker: 'أعمالنا ومشاريعنا',
      projects_title: 'المشاريع المميزة',
      projects_subtitle: 'تصفح أحدث التعريبات، تطبيقات اللعب الأونلاين، وأدوات التطوير المخصصة لمنصة الأندرويد.',
      filter_all: 'الكل',
      filter_localization: 'تعريبات',
      filter_online: 'أونلاين',
      filter_tools: 'أدوات',
      cat_localization: 'تعريبات',
      cat_online: 'أونلاين',
      cat_tools: 'أدوات',
      proj1_desc:
        'تعريب كامل للانشر (571 نص + أكثر من 50 خيار UCP بالعربي) وإصلاح أزرار المناوشات ودعم معمارية 16KB، مع حزمة التعريب الرسمية و6 مودات بدون كراش ومبني على phys-winner/pc_decomp_strhld.',
      proj2_desc:
        'تطبيق اللعب الأونلاين المخصص للعبة صلاح الدين على الأندرويد؛ يوفّر غرف لعب منظمة واتصال VPN مدمج عبر VpnService مع نسخ تلقائي لـ IP الغرفة وربط مباشر داخل اللانشر.',
      proj3_desc:
        'تعريبات مخصصة وحزم خطوط عربية عالية الوضوح للعبة Mount & Blade: Warband على الأندرويد، إلى جانب دعم وتجهيز أشهر المودات مثل Ottoman Scenario وDiplomacy.',
      proj4_title: 'أدوات تعريب وتطوير الأندرويد',
      proj4_desc:
        'مجموعة أدوات مخصصة للمترجمين ومطوري المودات على الموبايل لتسهيل استخراج النصوص، معالجة اتجاه الخط العربي (RTL)، وبناء حزم التعديلات وتجربتها بسرعة وكفاءة.',
      tag_rooms: 'غرف لعب',
      tag_auto_ip: 'نسخ تلقائي للـ IP',
      tag_fonts: 'خطوط عربية',
      tag_rtl: 'دعم العربية RTL',
      tag_modding: 'تطوير المودات',
      btn_open_repo: 'فتح المستودع',
      btn_releases: 'الإصدارات (Releases)',
      btn_get_telegram: 'التحديثات على تليجرام',
      btn_mirror: 'الموقع البديل',
      btn_browse_channel: 'تصفح في القناة',
      btn_downloads: 'صفحة التحميلات',
      btn_explore_github: 'استكشف على GitHub',
      stats_kicker: 'تحديث مباشر من GitHub',
      stats_title: 'إحصائيات حيّة للمشاريع',
      stats_subtitle:
        'يتم جلب البيانات تلقائياً من GitHub API لحساب mohbakry700-source مع عرض بديل أنيق في حال انقطاع الاتصال.',
      stats_loading: 'جاري الاتصال بـ GitHub...',
      stats_live: 'متصل مباشرة بـ GitHub API',
      stats_fallback: 'وضع العرض الاحتياطي (بدون اتصال مباشر)',
      stat_repos_label: 'المستودعات العامة',
      stat_repos_hint: 'مستودعات مفتوحة على GitHub',
      stat_stars_label: 'إجمالي النجوم',
      stat_stars_hint: 'تقييمات ودعم المجتمع',
      stat_release_label: 'أحدث إصدار',
      stat_release_hint: 'Stronghold Crusader Arabic PRO',
      stat_followers_label: 'متابعو GitHub',
      stat_followers_hint: 'حساب mohbakry700-source',
      repos_feed_title: 'أحدث المستودعات المحدّثة',
      btn_all_repos: 'عرض جميع المستودعات',
      community_kicker: 'انضم إلينا',
      community_title: 'التواصل والمجتمع',
      community_subtitle: 'تابع أحدث التعريبات، حزم المودات، وتحديثات اللعب الأونلاين عبر قنواتنا الرسمية.',
      comm_tg_title: 'قناة التليجرام الرسمية',
      comm_tg_desc: 'المصدر الأسرع للإصدارات الجديدة، شروحات التثبيت، وتحديثات غرف اللعب الأونلاين.',
      comm_tg_cta: 'انضم إلى @Albakry_Games99 ←',
      comm_web_title: 'الموقع البديل (Cloudflare)',
      comm_web_desc: 'بوابتنا البديلة السريعة للوصول إلى الأرشيف وروابط المشاريع في أي وقت.',
      comm_web_cta: 'زيارة الموقع البديل ←',
      comm_gh_title: 'حساب GitHub الرسمي',
      comm_gh_desc: 'مستودعات الأكواد مفتوحة المصدر، إصدارات Releases، وتوثيق المشاريع برخصها الرسمية.',
      comm_gh_cta: 'تصفح mohbakry700-source ←',
      footer_telegram: 'تليجرام',
      footer_mirror: 'الموقع البديل',
      footer_disclaimer:
        '<strong>تنويه قانوني:</strong> يقدّم موقع <strong>تعريبات البكري للألعاب (Albakry Games)</strong> تعريبات ومودات وأدوات مفتوحة المصدر فقط، ولا يقوم بتوزيع أو استضافة أي ملفات لألعاب تجارية أصلية. يجب على المستخدم امتلاك نسخة أصلية من الألعاب، وتلتزم جميع المشاريع المنشورة برخصها المفتوحة (مثل GNU GPL v3.0) مع حفظ كامل الحقوق للمطورين الأصليين.',
      footer_copy: '© 2026 تعريبات البكري للألعاب | Albakry Games. جميع الحقوق محفوظة وفق الرخص المفتوحة.',
      stars_word: 'نجمة'
    },
    en: {
      page_title: 'Albakry Games | Arabic Game Localization & Android Mods',
      brand_name: 'Albakry Games',
      nav_projects: 'Projects',
      nav_stats: 'GitHub Stats',
      nav_community: 'Community',
      hero_eyebrow: 'Arabic Strategy Game Localization & Android Modding',
      hero_title: 'Albakry Games <span class="accent">Pro Localization</span> & Seamless Online Play',
      hero_subtitle:
        'We craft high-precision Arabic localizations for classic strategy games on Android, build crash-free mod packs, and develop dedicated online multiplayer tools for the Arabic gaming community.',
      btn_browse: 'Browse Projects',
      btn_telegram: 'Telegram Channel',
      btn_github: 'GitHub Profile',
      metric_strings: 'Translated Strings',
      metric_mods: 'Crash-Free Mod Packs',
      metric_arch: 'Modern Android Ready',
      showcase_tag: 'Flagship Release',
      showcase_desc:
        'Full Arabic PRO Android launcher for Stronghold Crusader with 50+ UCP options, skirmish button fixes, and direct Albakry Ranger integration.',
      showcase_item_1: 'Official Arabic Pack: Albakry_Arabic_Crusader_v1.2.1.zip',
      showcase_item_2: '6 Android-tested mods (Evrey, Firefly, Krarilotus, Winter Snow...)',
      showcase_item_3: 'Direct Albakry Ranger button with automatic room IP copy',
      btn_view_repo: 'View Repository on GitHub',
      projects_kicker: 'Our Portfolio',
      projects_title: 'Featured Projects',
      projects_subtitle: 'Explore our latest Arabic localizations, online multiplayer apps, and mobile modding tools.',
      filter_all: 'All',
      filter_localization: 'Localizations',
      filter_online: 'Online',
      filter_tools: 'Tools',
      cat_localization: 'Localization',
      cat_online: 'Online',
      cat_tools: 'Tools',
      proj1_desc:
        'Complete launcher localization (571 strings + 50+ UCP options in Arabic), skirmish button fixes, 16KB page size support, official Arabic pack & 6 crash-free mod packs based on phys-winner/pc_decomp_strhld.',
      proj2_desc:
        'Dedicated Android online multiplayer companion app for Stronghold Crusader featuring game rooms, built-in VpnService connectivity, automatic room IP copying, and direct launcher integration.',
      proj3_desc:
        'Custom Arabic localizations and crisp Arabic font packs for Mount & Blade: Warband on Android, supporting popular mods including Ottoman Scenario and Diplomacy.',
      proj4_title: 'Android Localization & Dev Tools',
      proj4_desc:
        'Purpose-built utilities for mobile translators and mod developers to extract strings, handle Arabic RTL reshaping, and package Android mods efficiently.',
      tag_rooms: 'Game Rooms',
      tag_auto_ip: 'Auto IP Copy',
      tag_fonts: 'Arabic Fonts',
      tag_rtl: 'Arabic RTL',
      tag_modding: 'Modding Suite',
      btn_open_repo: 'Open Repository',
      btn_releases: 'Releases',
      btn_get_telegram: 'Updates on Telegram',
      btn_mirror: 'Mirror Website',
      btn_browse_channel: 'Browse on Telegram',
      btn_downloads: 'Downloads Page',
      btn_explore_github: 'Explore on GitHub',
      stats_kicker: 'Live GitHub Integration',
      stats_title: 'Live Project Statistics',
      stats_subtitle:
        'Automatically fetched from the GitHub API for mohbakry700-source with a graceful fallback when offline.',
      stats_loading: 'Connecting to GitHub API...',
      stats_live: 'Live from GitHub API',
      stats_fallback: 'Cached / Offline Fallback Mode',
      stat_repos_label: 'Public Repositories',
      stat_repos_hint: 'Open-source repos on GitHub',
      stat_stars_label: 'Total Stars',
      stat_stars_hint: 'Community appreciation',
      stat_release_label: 'Latest Release',
      stat_release_hint: 'Stronghold Crusader Arabic PRO',
      stat_followers_label: 'GitHub Followers',
      stat_followers_hint: 'Account mohbakry700-source',
      repos_feed_title: 'Recently Updated Repositories',
      btn_all_repos: 'View All Repositories',
      community_kicker: 'Join Us',
      community_title: 'Community & Links',
      community_subtitle: 'Follow the latest localizations, mod packs, and online multiplayer updates across our official channels.',
      comm_tg_title: 'Official Telegram Channel',
      comm_tg_desc: 'The fastest source for new releases, installation guides, and online multiplayer room updates.',
      comm_tg_cta: 'Join @Albakry_Games99 →',
      comm_web_title: 'Mirror Website (Cloudflare)',
      comm_web_desc: 'Our fast alternative web portal for archives and project links anytime.',
      comm_web_cta: 'Visit Mirror Website →',
      comm_gh_title: 'Official GitHub Profile',
      comm_gh_desc: 'Open-source repositories, official Releases, and project documentation under open licenses.',
      comm_gh_cta: 'Browse mohbakry700-source →',
      footer_telegram: 'Telegram',
      footer_mirror: 'Mirror Website',
      footer_disclaimer:
        '<strong>Legal Notice:</strong> <strong>Albakry Games</strong> provides only Arabic localizations, mods, and open-source tools. No original commercial game files are hosted or distributed here. Users must own legitimate copies of the original games. All published projects comply with their respective open-source licenses (such as GNU GPL v3.0) with full attribution to the original authors.',
      footer_copy: '© 2026 Albakry Games. Released under respective open-source licenses.',
      stars_word: 'stars'
    }
  };

  // Fallback GitHub data when offline or rate-limited
  const fallbackData = {
    reposCount: 6,
    totalStars: 0,
    followers: 0,
    latestRelease: 'v1.2.1',
    latestReleaseRepo: 'Stronghold-Crusader-Arabic-PRO',
    repos: [
      {
        name: 'Stronghold-Crusader-Arabic-PRO',
        html_url: 'https://github.com/mohbakry700-source/Stronghold-Crusader-Arabic-PRO',
        stargazers_count: 0,
        license: 'GPL-3.0'
      },
      {
        name: 'mohbakry700-source.github.io',
        html_url: 'https://github.com/mohbakry700-source/mohbakry700-source.github.io',
        stargazers_count: 0,
        license: 'Web'
      },
      {
        name: 'mohbakry700-source',
        html_url: 'https://github.com/mohbakry700-source/mohbakry700-source',
        stargazers_count: 0,
        license: 'Profile'
      }
    ],
    isLive: false
  };

  let currentLang = localStorage.getItem('albakry_lang') === 'en' ? 'en' : 'ar';
  let latestStatsData = fallbackData;

  // Apply Language
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('albakry_lang', lang);

    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.page_title;

    const toggleText = document.getElementById('langToggleText');
    if (toggleText) {
      toggleText.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    renderStatsUI(latestStatsData);
  }

  // Project Filter Tabs
  function setupFilters() {
    const filterButtons = document.querySelectorAll('#projectFilters .filter-btn');
    const cards = document.querySelectorAll('#projectsGrid .project-card');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        cards.forEach((card) => {
          const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
          const match = selected === 'all' || cats.includes(selected);
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // Mobile Menu Drawer
  function setupMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileNav');
    if (!toggle || !drawer) return;

    function closeMenu() {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!isOpen));
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Sticky Header Scroll State
  function setupScrollHeader() {
    const header = document.getElementById('siteHeader');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Scroll Reveal Observer
  function setupReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Render GitHub Stats & Recent Repos
  function renderStatsUI(data) {
    const dict = translations[currentLang];
    const statRepos = document.getElementById('statRepos');
    const statStars = document.getElementById('statStars');
    const statLatestRelease = document.getElementById('statLatestRelease');
    const statReleaseHint = document.getElementById('statReleaseHint');
    const statFollowers = document.getElementById('statFollowers');
    const statusDot = document.getElementById('statsStatusDot');
    const statusText = document.getElementById('statsStatusText');
    const reposList = document.getElementById('reposList');

    if (statRepos) statRepos.textContent = String(data.reposCount);
    if (statStars) statStars.textContent = String(data.totalStars);
    if (statLatestRelease) statLatestRelease.textContent = data.latestRelease || 'v1.2.1';
    if (statReleaseHint) statReleaseHint.textContent = data.latestReleaseRepo || dict.stat_release_hint;
    if (statFollowers) statFollowers.textContent = String(data.followers);

    if (statusDot && statusText) {
      statusDot.classList.toggle('fallback', !data.isLive);
      statusText.textContent = data.isLive ? dict.stats_live : dict.stats_fallback;
    }

    if (reposList) {
      reposList.innerHTML = '';
      const topRepos = (data.repos || fallbackData.repos).slice(0, 3);
      topRepos.forEach((repo) => {
        const a = document.createElement('a');
        a.className = 'repo-item';
        a.href = repo.html_url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const nameEl = document.createElement('div');
        nameEl.className = 'repo-name';
        nameEl.textContent = repo.name;

        const metaEl = document.createElement('div');
        metaEl.className = 'repo-meta';

        const starsSpan = document.createElement('span');
        starsSpan.textContent = `★ ${repo.stargazers_count ?? 0} ${dict.stars_word}`;

        const badgeSpan = document.createElement('span');
        badgeSpan.textContent = repo.license || 'GitHub';

        metaEl.appendChild(starsSpan);
        metaEl.appendChild(badgeSpan);

        a.appendChild(nameEl);
        a.appendChild(metaEl);
        reposList.appendChild(a);
      });
    }
  }

  // Fetch Live Stats from GitHub API with Session Cache & Graceful Fallback
  async function loadGitHubStats() {
    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.ts < CACHE_TTL_MS && cached.data) {
          latestStatsData = cached.data;
          renderStatsUI(latestStatsData);
          return;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`, { signal: controller.signal }),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
          signal: controller.signal
        })
      ]);

      clearTimeout(timeoutId);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error('GitHub API request failed');
      }

      const user = await userRes.json();
      const repos = await reposRes.json();

      const totalStars = Array.isArray(repos)
        ? repos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0)
        : 0;

      // Check latest release on Stronghold-Crusader-Arabic-PRO (if any exists)
      let latestRelease = 'v1.2.1';
      let latestReleaseRepo = 'Stronghold-Crusader-Arabic-PRO';
      try {
        const relRes = await fetch(
          `https://api.github.com/repos/${GITHUB_USER}/Stronghold-Crusader-Arabic-PRO/releases/latest`
        );
        if (relRes.ok) {
          const rel = await relRes.json();
          if (rel && rel.tag_name) {
            latestRelease = rel.tag_name;
          }
        }
      } catch (_) {
        // Keep v1.2.1 fallback
      }

      const normalizedRepos = Array.isArray(repos)
        ? repos.slice(0, 3).map((r) => ({
            name: r.name,
            html_url: r.html_url,
            stargazers_count: r.stargazers_count || 0,
            license: (r.license && r.license.spdx_id) || r.language || 'GitHub'
          }))
        : fallbackData.repos;

      latestStatsData = {
        reposCount: typeof user.public_repos === 'number' ? user.public_repos : repos.length,
        totalStars,
        followers: typeof user.followers === 'number' ? user.followers : 0,
        latestRelease,
        latestReleaseRepo,
        repos: normalizedRepos,
        isLive: true
      };

      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: latestStatsData }));
      } catch (_) {
        // Ignore storage errors
      }

      renderStatsUI(latestStatsData);
    } catch (_) {
      clearTimeout(timeoutId);
      latestStatsData = fallbackData;
      renderStatsUI(latestStatsData);
    }
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    setupFilters();
    setupMobileMenu();
    setupScrollHeader();
    setupReveal();

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
      });
    }

    loadGitHubStats();
  });
})();
