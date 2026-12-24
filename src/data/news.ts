/**
 * WhereQ Universe — News.
 *
 * The announcement hub for the universe. One section for the applications
 * whose source is open, one for the applications that are not — a private
 * app gets no Source link, because its repository is not public.
 *
 * WHAT THIS PAGE SHOWS
 *
 *   Announcements — a curated article, written in this project, describing
 *   what an application shipped. Not the release tags, not the commit
 *   history. The release history behind each announcement lives in
 *   `src/data/news-release-ledger.ts`, which this page does not import.
 *
 * HOW TO ADD AN ANNOUNCEMENT
 *
 *   1. Write the announcement article in this project (a blog post under
 *      `blog/` is the usual home).
 *   2. Add it to the application's `announcements` array below:
 *
 *        {
 *          title: 'Aquarius — the truth-telling release',
 *          url: '/blog/2027-01-0-aquarius-release',
 *          date: '2026-11-04',
 *        },
 *
 *      `url` may be a site-relative path (as above — the page renders it
 *      as a normal in-site link) or an absolute URL to an external article.
 *      `date` is `YYYY-MM-DD` and the table is sorted newest first.
 */

/** A curated announcement article for one application. */
export type Announcement = {
  /** The article headline. */
  title: string;
  /** Where the article lives — a site-relative path, or an absolute URL. */
  url: string;
  /** `YYYY-MM-DD`. */
  date: string;
};

export type AppCategory = {
  /** Anchor id — also the search index key. */
  id: string;
  /** The app's name as the universe knows it. */
  name: string;
  /** One line describing what the app is. */
  tagline: string;
  /**
   * The universe's own name for the app's role — "The Data Platform",
   * "The Spatial Engine". Optional: the News page does not show it, the
   * About page does.
   */
  role?: string;
  /** The live app. Absent when the app has no hosted instance. */
  url?: string;
  /** The GitHub repository. Only set for the open source applications. */
  repo?: string;
  /** The app's logo, under `static/img/apps/`. */
  logo: string;
  /** The app's own accent colour. */
  accent: string;
  /** The announcements, newest first. */
  announcements: Announcement[];
};

/**
 * A site-wide technical guide.
 *
 * A guide is not an application release. It is a long-form reference
 * written in this hub — the engineering behind the universe, and the
 * tooling around it. It has no hosted instance and no repository, so it
 * carries no logo and no Source button; the News page renders it in its
 * own section, below the applications.
 */
export type Guide = {
  /** Anchor id — also the search index key. */
  id: string;
  /** The guide's title. */
  name: string;
  /** One line describing what the guide covers. */
  tagline: string;
  /** The guide's articles, newest first. */
  announcements: Announcement[];
};

/**
 * The open source applications.
 *
 * Every one of these has a public repository, so it gets a Source button.
 * `url` is omitted where the app has no hosted instance.
 */
export const OPEN_SOURCE_APPS: AppCategory[] = [
  {
    id: 'flowdesk',
    name: 'flowdesk.top',
    role: 'NOVA Command Center',
    tagline: 'NOVA, the AI analyst for market research — semantic search, charts and proactive insights.',
    url: 'https://flowdesk.top',
    repo: 'FlowDesktop',
    logo: '/img/apps/flowdesk.svg',
    accent: '#e8e6df',
    announcements: [],
  },
  {
    id: 'caijing',
    name: 'caijing.today',
    role: 'The Newsroom',
    tagline: '财经今日 — Chinese-first financial news, hot rankings and an economic calendar.',
    url: 'https://caijing.today',
    repo: 'CaiJing-Today',
    logo: '/img/apps/caijing.svg',
    accent: '#0b63ce',
    announcements: [
      {
        title: 'CaiJing Today is open source — the board, the schema it reads, and the API in between',
        url: '/blog/CaiJing-Today-Open-Source-Announcement',
        date: '2026-11-12',
      },
      {
        title: '财经今日 开源了：界面、它读的库表结构，以及中间的 API',
        url: '/blog/CaiJing-Today-Open-Source-Announcement-CN',
        date: '2026-11-12',
      },
    ],
  },
  {
    id: 'whereq-com',
    name: 'whereq.com',
    role: 'The Spatial Engine',
    tagline: 'The map of a place — places, schools, fuel, local news and neighbourhood boundaries.',
    url: 'https://whereq.com',
    repo: 'WhereQ-com',
    logo: '/img/apps/whereq-com.svg',
    accent: '#10b981',
    announcements: [
      {
        title: 'whereq.com is open source — the map, the crawler, and everything it reads',
        url: '/blog/WhereQ-com-Open-Source-Announcement',
        date: '2026-11-12',
      },
      {
        title: 'whereq.com 开源了：地图、爬虫，以及它读到的所有数据',
        url: '/blog/WhereQ-com-Open-Source-Announcement-CN',
        date: '2026-11-12',
      },
      {
        title: 'Why I Built WhereQ.com — every place has a story',
        url: '/blog/WhereQ-com-Why-I-Built-It',
        date: '2026-11-24',
      },
      {
        title: '我为什么做 WhereQ.com —— 每个地方都有故事',
        url: '/blog/WhereQ-com-Why-I-Built-It-CN',
        date: '2026-11-24',
      },
    ],
  },
  {
    id: 'whereq-dosbox',
    name: 'whereq-dosbox',
    role: 'The Time Machine',
    tagline:
      'A complete DOS emulator built natively for Android — the emulator core runs inside an APK, not in a browser, and it plays most vintage DOS games and software.',
    // No hosted instance: the APK is built from the repository, so this
    // entry carries a Source button only.
    repo: 'whereq-dosbox',
    logo: '/img/apps/whereq-dosbox.png',
    accent: '#14243d',
    announcements: [
      {
        title:
          'WhereQ-DOSBox: the walkthrough — a DOS machine in your pocket, end to end',
        url: '/blog/WhereQ-DOSBox-Walkthrough-v2',
        date: '2026-12-16',
      },
      {
        title: 'WhereQ-DOSBox：完整走一遍——装进口袋的 DOS 机器',
        url: '/blog/WhereQ-DOSBox-Walkthrough-v2-CN',
        date: '2026-12-16',
      },
      {
        title:
          'WhereQ-DOSBox 1.0.0.26: the gamepad can be taught the keys, and can hold two at once',
        url: '/blog/WhereQ-DOSBox-1.0.0.26',
        date: '2026-12-11',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.26：手柄能被教会那些键，还能一次按住两个',
        url: '/blog/WhereQ-DOSBox-1.0.0.26-CN',
        date: '2026-12-11',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.25: the gamepad can be taught the keys a game reads',
        url: '/blog/WhereQ-DOSBox-1.0.0.25',
        date: '2026-12-11',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.25：手柄可以学会这个游戏在读的键',
        url: '/blog/WhereQ-DOSBox-1.0.0.25-CN',
        date: '2026-12-11',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.24: the keyboard can swap its thumbs',
        url: '/blog/WhereQ-DOSBox-1.0.0.24',
        date: '2026-12-10',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.24：键盘能让两只拇指对调位置',
        url: '/blog/WhereQ-DOSBox-1.0.0.24-CN',
        date: '2026-12-10',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.22: one letter, and the truth about ESC',
        url: '/blog/WhereQ-DOSBox-1.0.0.22',
        date: '2026-11-28',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.22：一个字母，和 ESC 的真相',
        url: '/blog/WhereQ-DOSBox-1.0.0.22-CN',
        date: '2026-11-28',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.21: the top bar that finally fits',
        url: '/blog/WhereQ-DOSBox-1.0.0.21',
        date: '2026-11-28',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.21：终于放得下的顶栏',
        url: '/blog/WhereQ-DOSBox-1.0.0.21-CN',
        date: '2026-11-28',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.20: the save button on the gamepad',
        url: '/blog/WhereQ-DOSBox-1.0.0.20',
        date: '2026-11-27',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.20：手柄上的存档键',
        url: '/blog/WhereQ-DOSBox-1.0.0.20-CN',
        date: '2026-11-27',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.18: the keyboard you already own',
        url: '/blog/WhereQ-DOSBox-1.0.0.18',
        date: '2026-11-24',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.18：你早就有的那把键盘',
        url: '/blog/WhereQ-DOSBox-1.0.0.18-CN',
        date: '2026-11-24',
      },
      {
        title: 'WhereQ-DOSBox: a DOS machine in your pocket',
        url: '/blog/WhereQ-DOSBox',
        date: '2026-11-20',
      },
      {
        title: 'WhereQ-DOSBox：装进口袋的 DOS 机器',
        url: '/blog/WhereQ-DOSBox-CN',
        date: '2026-11-20',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.15: a console-style gamepad for your thumb',
        url: '/blog/WhereQ-DOSBox-1.0.0.15',
        date: '2026-11-20',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.15：给拇指一个掌机',
        url: '/blog/WhereQ-DOSBox-1.0.0.15-CN',
        date: '2026-11-20',
      },
      {
        title: 'WhereQ-DOSBox interrupts: the map of every INT in the emulator',
        url: '/blog/WhereQ-DOSBox-Interrupts',
        date: '2026-11-19',
      },
      {
        title: 'WhereQ-DOSBox 的中断地图：模拟器里每一个 INT 都在干什么',
        url: '/blog/WhereQ-DOSBox-Interrupts-CN',
        date: '2026-11-19',
      },
      {
        title: 'WhereQ-DOSBox user guide: put a DOS game on your phone in five minutes',
        url: '/blog/WhereQ-DOSBox-User-Guide',
        date: '2026-11-18',
      },
      {
        title: 'WhereQ-DOSBox 使用指南：五分钟把 DOS 游戏装进手机',
        url: '/blog/WhereQ-DOSBox-User-Guide-CN',
        date: '2026-11-18',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.12: the save that outlives the app',
        url: '/blog/WhereQ-DOSBox-1.0.0.12',
        date: '2026-11-17',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.12：活过应用的存档',
        url: '/blog/WhereQ-DOSBox-1.0.0.12-CN',
        date: '2026-11-17',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.9: the keyboard becomes a handheld console',
        url: '/blog/WhereQ-DOSBox-1.0.0.9',
        date: '2026-11-16',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.9：把键盘改造成掌机',
        url: '/blog/WhereQ-DOSBox-1.0.0.9-CN',
        date: '2026-11-16',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.8: the whole machine in one file',
        url: '/blog/WhereQ-DOSBox-1.0.0.8',
        date: '2026-11-16',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.8：整台机器，装进一个文件',
        url: '/blog/WhereQ-DOSBox-1.0.0.8-CN',
        date: '2026-11-16',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.7: DOSBox, inside an APK',
        url: '/blog/WhereQ-DOSBox-1.0.0.7',
        date: '2026-11-13',
      },
      {
        title: 'WhereQ-DOSBox 1.0.0.7：装进 APK 的 DOSBox',
        url: '/blog/WhereQ-DOSBox-1.0.0.7-CN',
        date: '2026-11-13',
      },
      {
        title: 'WhereQ-DOSBox: bringing the DOS era back to your phone',
        url: '/blog/WhereQ-DOSBox-Announcement',
        date: '2026-11-12',
      },
      {
        title: 'WhereQ-DOSBox：把 DOS 年代带回手机',
        url: '/blog/WhereQ-DOSBox-Announcement-CN',
        date: '2026-11-12',
      },
    ],
  },
  {
    id: 'a-dos',
    name: 'A-DOS',
    role: 'The Machine Room',
    tagline:
      'The DOSBox emulator, built natively for Android and sold on Google Play — one permission, no ads, no tracking, and the complete source of every build published.',
    url: 'https://play.google.com/store/apps/details?id=com.whereq.ados',
    // No `repo`, and that is deliberate: the A-DOS repository is private, so a
    // Source button would point at a page nobody can open. Its source is open
    // all the same — GPLv2 requires it, and it is published in full under
    // /docs/legal/a-dos-source, one archive per build. Do not "fix" this by
    // adding the repository.
    logo: '/img/apps/a-dos.png',
    accent: '#50e088',
    announcements: [
      {
        title: 'A-DOS 1.0.1.5: you decide what every key sends',
        url: '/blog/A-DOS-1.0.1.5-Key-Remap',
        date: '2026-12-16',
      },
      {
        title: 'A-DOS 1.0.1.5：每一个键发送什么，由你决定',
        url: '/blog/A-DOS-1.0.1.5-Key-Remap-CN',
        date: '2026-12-16',
      },
      {
        title: 'A-DOS 1.0.1.5: a real keyboard finally types',
        url: '/blog/A-DOS-1.0.1.5',
        date: '2026-12-15',
      },
      {
        title: 'A-DOS 1.0.1.5：真键盘终于会打字了',
        url: '/blog/A-DOS-1.0.1.5-CN',
        date: '2026-12-15',
      },
      {
        title: 'A-DOS 1.0.1.4: the keypad finally arrives as digits',
        url: '/blog/A-DOS-1.0.1.4',
        date: '2026-12-14',
      },
      {
        title: 'A-DOS 1.0.1.4：数字键盘终于送来了数字',
        url: '/blog/A-DOS-1.0.1.4-CN',
        date: '2026-12-14',
      },
      {
        title: 'A-DOS 1.0.1.3: six buttons, and a button that can hold two keys at once',
        url: '/blog/A-DOS-1.0.1.3',
        date: '2026-12-11',
      },
      {
        title: 'A-DOS 1.0.1.3：六个按键，一个按键能按住两个键',
        url: '/blog/A-DOS-1.0.1.3-CN',
        date: '2026-12-11',
      },
      {
        title: 'A-DOS 1.0.1.2: the D-pad can be anything you want it to be',
        url: '/blog/A-DOS-1.0.1.2',
        date: '2026-12-11',
      },
      {
        title: 'A-DOS 1.0.1.2：方向键可以是你想要的样子',
        url: '/blog/A-DOS-1.0.1.2-CN',
        date: '2026-12-11',
      },
      {
        title: 'A-DOS 1.0.1.1: one thumb was doing two jobs',
        url: '/blog/A-DOS-1.0.1.1',
        date: '2026-12-09',
      },
      {
        title: 'A-DOS 1.0.1.1：一只拇指原本干两份活',
        url: '/blog/A-DOS-1.0.1.1-CN',
        date: '2026-12-09',
      },
      {
        title: 'A-DOS 1.0.1.0: the DOS machine that cannot phone home',
        url: '/blog/A-DOS-1.0.1.0',
        date: '2026-12-02',
      },
      {
        title: 'A-DOS 1.0.1.0：不会给家里打电话的 DOS 机器',
        url: '/blog/A-DOS-1.0.1.0-CN',
        date: '2026-12-02',
      },
    ],
  },
  {
    id: 'pclegends',
    name: 'PC Legends',
    role: 'The Archive',
    tagline:
      'pclegends.games — 2,602 DOS games and 388 DOS programs, every page written from the bundle itself, in English and Chinese.',
    url: 'https://pclegends.games',
    repo: 'pclegends.games',
    logo: '/img/apps/pclegends-games.png',
    accent: '#FFB547',
    announcements: [
      {
        title: 'PC Legends: 704 shareware games, and a shelf for the software that ran beside them',
        url: '/blog/PC-Legends-Shareware-and-Software',
        date: '2026-12-17',
      },
      {
        title: 'PC Legends：704 款共享软件游戏，和一个装着当年软件的新书架',
        url: '/blog/PC-Legends-Shareware-and-Software-CN',
        date: '2026-12-17',
      },
    ],
  },
];

/**
 * The applications that are not open source.
 *
 * Their repositories are private, so they carry no Source link — only the
 * live app.
 */
export const PROPRIETARY_APPS: AppCategory[] = [
  {
    id: 'whereq-cloud',
    name: 'whereq.cloud',
    role: 'The Data Platform',
    tagline:
      'The centralized data cloud behind every application in the universe — a hosted MCP server, a public API and 25M+ named records.',
    url: 'https://whereq.cloud',
    logo: '/img/apps/whereq-cloud.png',
    accent: '#4d9bff',
    announcements: [
      {
        title:
          "What's new on whereq.cloud: lobbying, drug safety, research grants — and answers that span them all",
        url: '/blog/WhereQ-Cloud-Whats-New-December-2026',
        date: '2026-12-15',
      },
    ],
  },
  {
    id: 'qhaul',
    name: 'qhaul.ca',
    role: 'The Freight Engine',
    tagline: 'Local drivers, same-day moving, delivery and haulage across the GTA.',
    url: 'https://qhaul.ca',
    logo: '/img/apps/qhaul.png',
    accent: '#f4621f',
    announcements: [],
  },
  {
    id: 'ccbus',
    name: 'ccbus.cc',
    role: 'The DeFi Engine',
    tagline: 'Cross-chain everything — a bridge, a swap desk and the Buzz AI assistant.',
    url: 'https://ccbus.cc',
    logo: '/img/apps/ccbus.png',
    accent: '#f7931a',
    announcements: [],
  },
  {
    id: 'keytomarvel',
    name: 'keytomarvel.com',
    role: 'The Universal Passport',
    tagline: 'The Marvel-styled Keycloak identity theme for the WhereQ Universe.',
    url: 'https://keytomarvel.com',
    logo: '/img/apps/keytomarvel.png',
    accent: '#e62429',
    announcements: [],
  },
  {
    id: 'chroniq',
    name: 'chroniq.cc',
    role: 'The Temporal Engine',
    tagline: 'Scheduling that respects your calendar — holidays, lunar dates, weather and 8 languages.',
    url: 'https://chroniq.cc',
    logo: '/img/apps/chroniq.png',
    accent: '#f59e0b',
    announcements: [],
  },
  {
    id: 'catobigato',
    name: 'catobigato.com',
    role: 'The Knowledge Galaxy',
    tagline: 'Games, learning and a public API — with the Luca engine open source.',
    url: 'https://catobigato.com',
    logo: '/img/apps/catobigato.png',
    accent: '#863bff',
    announcements: [
      {
        title: 'CatoBigato: the Course Studio — author a course, print the book',
        url: '/blog/CatoBigato-Course-Studio-and-Printable-Books',
        date: '2026-12-24',
      },
      {
        title: 'CatoBigato：课程工作室 —— 自己编一门课，把书印出来',
        url: '/blog/CatoBigato-Course-Studio-and-Printable-Books-CN',
        date: '2026-12-24',
      },
      {
        title: 'CatoBigato: four new Thinking Trails volumes, and a tutor that has read your work',
        url: '/blog/CatoBigato-New-Courses-and-Cato',
        date: '2026-12-20',
      },
      {
        title: 'CatoBigato：四本新的 Thinking Trails，和一位读过你作业的辅导老师',
        url: '/blog/CatoBigato-New-Courses-and-Cato-CN',
        date: '2026-12-20',
      },
      {
        title: 'CatoBigato: one curriculum for every Ontario classroom',
        url: '/blog/CatoBigato-Thinking-Trails',
        date: '2026-12-20',
      },
      {
        title: 'CatoBigato：给安大略每个课堂的一套统一课程',
        url: '/blog/CatoBigato-Thinking-Trails-CN',
        date: '2026-12-20',
      },
    ],
  },
  {
    id: 'whereq-ca',
    name: 'whereq.ca',
    role: 'The Research Station',
    tagline: 'The WhereQ App Hub — the single front door to the universe.',
    url: 'https://whereq.ca',
    logo: '/img/apps/whereq-ca.png',
    accent: '#22d3ee',
    announcements: [
      {
        title: 'whereq.ca: two new npm releases — the Luca game engine, and CopyField',
        url: '/blog/WhereQ-CA-Luca-React',
        date: '2026-12-05',
      },
      {
        title: 'whereq.ca：两个新的 npm 发布 —— Luca 游戏引擎与 CopyField',
        url: '/blog/WhereQ-CA-Luca-React-CN',
        date: '2026-12-05',
      },
      {
        title: 'whereq.ca: the @whereq/react demo, live in your browser',
        url: '/blog/WhereQ-CA-React-Demo',
        date: '2026-11-22',
      },
      {
        title: 'whereq.ca：@whereq/react 的实时演示，在你的浏览器里跑起来',
        url: '/blog/WhereQ-CA-React-Demo-CN',
        date: '2026-11-22',
      },
    ],
  },
];

/** Newest first. A missing date sorts last. */
export function byNewest(a: Announcement, b: Announcement): number {
  return (b.date || '').localeCompare(a.date || '');
}

/** Sort an application's announcements newest first, without mutating it. */
function sorted(app: AppCategory): AppCategory {
  return {...app, announcements: [...app.announcements].sort(byNewest)};
}

/** A titled group of applications. */
export type AppSection = {
  id: string;
  title: string;
  blurb: string;
  apps: AppCategory[];
};

export const NEWS_SECTIONS: AppSection[] = [
  {
    id: 'open-source',
    title: 'Open Source Applications',
    blurb: 'Every one of these ships its source publicly — read it, fork it, run it yourself.',
    apps: OPEN_SOURCE_APPS.map(sorted),
  },
  {
    id: 'proprietary',
    title: 'Proprietary Applications',
    blurb: 'These are the products themselves. Their source is not public, so there is no Source link.',
    apps: PROPRIETARY_APPS.map(sorted),
  },
];

/** Every application, in page order. */
export const ALL_APPS: AppCategory[] = NEWS_SECTIONS.flatMap((section) => section.apps);

/** The total number of announcements across the universe. */
export const ANNOUNCEMENT_COUNT = ALL_APPS.reduce(
  (total, app) => total + app.announcements.length,
  0,
);

/** A titled group of technical guides. */
export type GuideSection = {
  id: string;
  title: string;
  blurb: string;
  guides: Guide[];
};

/**
 * The technical guides.
 *
 * A separate collection from the applications, because a guide describes
 * no release of anything — it is a reference worth reading once and
 * keeping. The articles carry the post's own title and date.
 */
export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'guides',
    title: 'Technical Guides',
    blurb:
      'Long-form references written in this hub — the engineering behind the universe, and the tooling around it. Not release notes: these are the things worth reading once and keeping.',
    guides: [
      {
        id: 'ai-engineer-2026',
        name: 'The AI Engineer in 2026',
        tagline:
          'A comprehensive field guide to building and operating production AI agents: the loop and its budgets, MCP, Agent Skills, context engineering, memory, the gateway, security, observability and evaluation.',
        announcements: [
          {
            title:
              'The AI Engineer in 2026 — A Comprehensive Field Guide to Building and Operating Production AI Agents',
            url: '/blog/AI-Engineer-Field-Guide-2026',
            date: '2026-12-03',
          },
          {
            title: '2026 年 AI 工程师实战 —— 构建与运营生产级 AI Agent 的完整指南',
            url: '/blog/AI-Engineer-Field-Guide-2026-CN',
            date: '2026-12-03',
          },
        ],
      },
    ],
  },
];

/** The total number of guide articles on the page. */
export const GUIDE_ARTICLE_COUNT = GUIDE_SECTIONS.reduce(
  (total, section) =>
    total + section.guides.reduce((sum, guide) => sum + guide.announcements.length, 0),
  0,
);
