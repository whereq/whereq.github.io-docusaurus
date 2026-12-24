/**
 * WhereQ Universe — release ledger.
 *
 * NOT rendered on the News page and NOT imported by it, so it stays out of
 * the browser bundle. It is the evidence trail for writing announcements:
 * every entry is the application's own release note, read from that
 * application's repository (version, date and wording are the app's own).
 *
 * Source per application:
 *
 *   whereq.cloud    portal/app/(marketing)/changelog/releases.ts + release_state.json
 *   flowdesk.top    git tags (the release.sh tag series)
 *   caijing.today   git tags (bin/release.sh)
 *   whereq.com      the README (the open-source release) + the deployment record
 *   whereq-dosbox   git tags (bin/release.sh)
 *   a-dos           docs/releases/*.md (private repository; the release note
 *                  is published as the announcement post)
 *   qhaul.ca        git tags (bin/release.sh)
 *   ccbus.cc        docs/releases/*.md + git tags
 *   keytomarvel     git tags + the commit history
 *   chroniq.cc      docs/releases/*.md + git tags
 *   catobigato.com  docs/announcements/*.md + git tags
 *   whereq.ca       docs/releases/*.md + git tags
 *
 * To refresh it, re-read each application's changelog / release-notes docs
 * and git tags, then update the entry below.
 *
 * The News page shows announcements (see `src/data/news.ts`), not this
 * ledger — an announcement is a curated article written in this project.
 */

/** One shipped release. */
export type LedgerEntry = {
  /** The application's own version string. */
  version: string;
  /** `YYYY-MM-DD`, or `YYYY-MM` where the app only publishes a month. */
  date: string;
  /** The release note headline. */
  title: string;
  /** Where the release note itself lives. */
  url?: string;
};

/** The release history per application id, newest first. */
const GH = 'https://github.com/whereq';

/** A link to the commits behind a tag. */
const tag = (repo: string, version: string) => `${GH}/${repo}/commits/${version}`;

/** A link to a release note document in the app's own repository. */
const doc = (repo: string, path: string, ref = 'main') =>
  `${GH}/${repo}/blob/${ref}/${path}`;

export const RELEASE_LEDGER: Record<string, LedgerEntry[]> = {
  'pclegends': [
      {
        version: 'v1.0.0.60',
        date: '2026-12-17',
        title: '704 shareware games, and a new shelf for everything else that runs on DOS',
        url: tag('pclegends.games', 'v1.0.0.60'),
      },
  ],
  'whereq-cloud': [
      {
        version: '2027.01.0',
        date: '2026-11-04',
        title: 'Aquarius — the truth-telling release',
        url: 'https://whereq.cloud/blog/2027-01-0-aquarius-release',
      },
      {
        version: '2026.10.0',
        date: '2026-10',
        title: 'Libra — stability + analytics + 9-source data expansion',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v9',
      },
      {
        version: 'v8',
        date: '2026-10',
        title: 'Official SDKs + five new landing pages',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v7',
      },
      {
        version: 'v7',
        date: '2026-09',
        title: 'Cost-of-living product + bulk export + webhooks',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v7',
      },
      {
        version: 'v6',
        date: '2026-08',
        title: 'Canada-first-class + portal upgrades + SVG flags',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v6',
      },
      {
        version: 'v5',
        date: '2026-07',
        title: 'Prices deep-dive — fuel, groceries, energy, home, rent',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v5',
      },
      {
        version: 'v4',
        date: '2026-06',
        title: 'Trending + Autos expanded to 4 tabs + MCP grew to 26 tools',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v4',
      },
      {
        version: 'v3',
        date: '2026-04',
        title: 'Categories + Autos + Trending personalization',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v3',
      },
      {
        version: 'v2',
        date: '2026-03',
        title: 'Trending grew to 41 sources',
        url: 'https://whereq.cloud/docs/marketing/whereq-cloud-v2',
      },
      {
        version: 'v1',
        date: '2026-02',
        title: 'Public launch',
        url: 'https://whereq.cloud/docs/marketing',
      },
  ],
  'flowdesk': [
      {
        version: 'v1.0.0.88',
        date: '2026-11-08',
        title: 'Repin the platform to the revision carrying the Alembic fixes',
        url: tag('flowdesk.top', 'v1.0.0.88'),
      },
      {
        version: 'v1.0.0.87',
        date: '2026-11-08',
        title: 'Pin the platform revision and install production deps from uv.lock',
        url: tag('flowdesk.top', 'v1.0.0.87'),
      },
      {
        version: 'v1.0.0.86',
        date: '2026-11-08',
        title: 'Fix short-interest column mapping to match the platform schema',
        url: tag('flowdesk.top', 'v1.0.0.86'),
      },
      {
        version: 'v1.0.0.85',
        date: '2026-11-07',
        title: 'Refine release.sh and deploy.sh',
        url: tag('flowdesk.top', 'v1.0.0.85'),
      },
      {
        version: 'v1.0.0.84',
        date: '2026-11-07',
        title: 'Upgrade the backend and frontend dependencies',
        url: tag('flowdesk.top', 'v1.0.0.84'),
      },
      {
        version: 'v1.0.0.83',
        date: '2026-09-26',
        title: 'Use the FlowDesk logo for the PWA and apple-touch icons',
        url: tag('flowdesk.top', 'v1.0.0.83'),
      },
      {
        version: 'v1.0.0.82',
        date: '2026-09-26',
        title: 'async def for the _select_prefix helper',
        url: tag('flowdesk.top', 'v1.0.0.82'),
      },
      {
        version: 'v1.0.0.81',
        date: '2026-09-26',
        title: 'Smarter suggestions — handle insertion typos',
        url: tag('flowdesk.top', 'v1.0.0.81'),
      },
      {
        version: 'v1.0.0.80',
        date: '2026-09-26',
        title: 'Richer error messages with symbol suggestions',
        url: tag('flowdesk.top', 'v1.0.0.80'),
      },
      {
        version: 'v1.0.0.79',
        date: '2026-09-26',
        title: 'sqlalchemy[asyncio] to install greenlet; ChatQuota.keycloak_id in _check_quota',
        url: tag('flowdesk.top', 'v1.0.0.79'),
      },
      {
        version: 'v1.0.0.78',
        date: '2026-09-26',
        title: 'ChatQuota.user_id → keycloak_id in _check_quota (500 on /ai/* endpoints)',
        url: tag('flowdesk.top', 'v1.0.0.78'),
      },
      {
        version: 'v1.0.0.77',
        date: '2026-09-15',
        title: 'Fix the duplicate header logo + the i18n key leak in the sector/exchange filters',
        url: tag('flowdesk.top', 'v1.0.0.77'),
      },
  ],
  'caijing': [
      {
        version: 'v1.0.1',
        date: '2026-11-12',
        title: 'Load in anonymous mode when no identity provider is configured',
        url: tag('CaiJing-Today', 'v1.0.1'),
      },
      {
        version: 'v1.0.0',
        date: '2026-11-11',
        title: 'The first public release: a bilingual finance-news board — a FastAPI read API over a published PostgreSQL schema contract, and a React 19 single-page app',
        url: tag('CaiJing-Today', 'v1.0.0'),
      },
      {
        version: 'v1.0.0.6',
        date: '2026-11-08',
        title: 'Run the revision the deploy just pulled, not the one it started with',
        url: tag('caijing.today', 'v1.0.0.6'),
      },
      {
        version: 'v1.0.0.5',
        date: '2026-11-08',
        title: 'Fix the deploy summary: it filed one step’s verdict under another step',
        url: tag('caijing.today', 'v1.0.0.5'),
      },
      {
        version: 'v1.0.0.4',
        date: '2026-11-08',
        title: 'Fix the frontend truthfulness bugs, add tests and a CI gate, and settle the timezone docs',
        url: tag('caijing.today', 'v1.0.0.4'),
      },
      {
        version: 'v1.0.0.3',
        date: '2026-11-07',
        title: 'The deploy runbook and the deploy script',
        url: tag('caijing.today', 'v1.0.0.3'),
      },
      {
        version: 'v1.0.0.2',
        date: '2026-11-07',
        title: 'A schema check and a hardened deploy script',
        url: tag('caijing.today', 'v1.0.0.2'),
      },
      {
        version: 'v1.0.0.1',
        date: '2026-11-07',
        title: 'The platform foundation — a release script, the architecture doc and the news and market-intelligence services',
        url: tag('caijing.today', 'v1.0.0.1'),
      },
      {
        version: '2026-08-24',
        date: '2026-08-24',
        title: 'The whereq-data-platform prompt for a manual editorial CMS',
        url: doc('caijing.today', 'docs/CAIJING_CMS_PLATFORM_PROMPT.md'),
      },
      {
        version: '2026-08-24',
        date: '2026-08-24',
        title: 'Sector Heat: collapse by default with an expand toggle; denser, magnitude-sorted',
        url: tag('caijing.today', 'v1.0.0.1'),
      },
      {
        version: '2026-08-19',
        date: '2026-08-19',
        title: 'Finance hot-ranking (个股热榜): the read side and the collector prompt',
        url: doc('caijing.today', 'docs/CAIJING_HOTLIST_COLLECTOR_PROMPT.md'),
      },
      {
        version: '2026-08-19',
        date: '2026-08-19',
        title: 'Chinese-first brand — the default UI locale is Chinese',
        url: tag('caijing.today', 'v1.0.0.1'),
      },
      {
        version: '2026-08-19',
        date: '2026-08-19',
        title: 'Avatars and sign-in/out in the header and the mobile drawer',
        url: tag('caijing.today', 'v1.0.0.1'),
      },
      {
        version: '2026-08-18',
        date: '2026-08-18',
        title: 'Deploy to the new PROD server — frontend on 8084, API on 8004',
        url: doc('caijing.today', 'docs/DEPLOYMENT.md'),
      },
  ],
  'whereq-com': [
      {
        version: 'v1.0.0',
        date: '2026-11-12',
        title: 'The first public release. whereq.com is now MIT-licensed and open source',
        url: doc('WhereQ-com', 'README.md'),
      },
      {
        version: 'v1.0.0.112',
        date: '2026-11-11',
        title: 'History rewrite: the school data and the credential literals are purged from every commit; the boundary POC page is removed',
        url: tag('whereq.com', 'v1.0.0.112'),
      },
      {
        version: 'v1.0.0.111',
        date: '2026-11-11',
        title: 'The settings tests no longer depend on a local .env',
        url: tag('whereq.com', 'v1.0.0.111'),
      },
      {
        version: 'v1.0.0.109',
        date: '2026-11-11',
        title: 'Require credentials from the environment, never from the repo',
        url: tag('whereq.com', 'v1.0.0.109'),
      },
      {
        version: 'v1.0.0.108',
        date: '2026-11-10',
        title: 'The map style is a chip row with react-icons',
        url: tag('whereq.com', 'v1.0.0.108'),
      },
      {
        version: 'v1.0.0.107',
        date: '2026-11-09',
        title: 'The catchment’s point count counted coordinates, not positions',
        url: tag('whereq.com', 'v1.0.0.107'),
      },
      {
        version: 'v1.0.0.106',
        date: '2026-11-08',
        title: 'A school’s catchment on the main map, and the search box that matches the card',
        url: tag('whereq.com', 'v1.0.0.106'),
      },
      {
        version: 'v1.0.0.105',
        date: '2026-11-08',
        title: 'The geography feature, as the user sees it',
        url: tag('whereq.com', 'v1.0.0.105'),
      },
      {
        version: 'v1.0.0.104',
        date: '2026-11-08',
        title: 'The way back to a card the user dismissed',
        url: tag('whereq.com', 'v1.0.0.104'),
      },
      {
        version: 'v1.0.0.103',
        date: '2026-11-08',
        title: 'The radius role is one control, and an area can be drawn on the map',
        url: tag('whereq.com', 'v1.0.0.103'),
      },
      {
        version: 'v1.0.0.102',
        date: '2026-11-08',
        title: 'The administrative areas that contain the places',
        url: tag('whereq.com', 'v1.0.0.102'),
      },
      {
        version: 'v1.0.0.101',
        date: '2026-11-07',
        title: 'The place cards (phase 1) — a signed-in user makes their own card for an address they name',
        url: tag('whereq.com', 'v1.0.0.101'),
      },
      {
        version: 'v1.0.0.99',
        date: '2026-11-07',
        title: 'The search box keeps the text that was searched for',
        url: tag('whereq.com', 'v1.0.0.99'),
      },
      {
        version: 'v1.0.0.97',
        date: '2026-11-07',
        title: 'The main map’s four layers move off the deprecated google.maps.Marker',
        url: tag('whereq.com', 'v1.0.0.97'),
      },
      {
        version: 'v1.0.0.93',
        date: '2026-11-07',
        title: 'Every marker opens the search modal scoped to that place',
        url: tag('whereq.com', 'v1.0.0.93'),
      },
      {
        version: 'v1.0.0.92',
        date: '2026-11-07',
        title: 'The sidebar’s search box was a design mock — it now runs a real search',
        url: tag('whereq.com', 'v1.0.0.92'),
      },
  ],
  'whereq-dosbox': [
      {
        version: 'v1.0.0.28',
        date: '2026-12-15',
        title:
          'The thump after a beep is gone, and the rough FM notes are clean, release 1.0.0.28',
        url: tag('whereq-dosbox', 'v1.0.0.28'),
      },
      {
        version: 'v1.0.0.27',
        date: '2026-12-13',
        title:
          'The NUMPAD D-pad turns the guest\'s Num Lock on, so a game that steers with the numeric keypad gets the keys it expects, release 1.0.0.27',
        url: tag('whereq-dosbox', 'v1.0.0.27'),
      },
      {
        version: 'v1.0.0.26',
        date: '2026-12-11',
        title:
          'The Action profile grows six buttons, and a button can be taught a combo of a modifier and a key, release 1.0.0.26',
        url: tag('whereq-dosbox', 'v1.0.0.26'),
      },
      {
        version: 'v1.0.0.25',
        date: '2026-12-11',
        title:
          'The gamepad can be taught the keys a game actually reads, and a tablet keeps room for the pads, release 1.0.0.25',
        url: tag('whereq-dosbox', 'v1.0.0.25'),
      },
      {
        version: 'v1.0.0.24',
        date: '2026-12-10',
        title:
          'The Save states sheet scrolls, so its last slot is reachable, and the keyboard can swap its two thumb pads, release 1.0.0.24',
        url: tag('whereq-dosbox', 'v1.0.0.24'),
      },
      {
        version: 'v1.0.0.23',
        date: '2026-12-01',
        title:
          'The green SAVE button opens the save states, and it stays dimmed until a game is running, release 1.0.0.23',
        url: tag('whereq-dosbox', 'v1.0.0.23'),
      },
      {
        version: 'v1.0.0.22',
        date: '2026-11-28',
        title:
          'The profile button is one letter now, and the Escape button\'s job is written down for the first time, release 1.0.0.22',
        url: tag('whereq-dosbox', 'v1.0.0.22'),
      },
      {
        version: 'v1.0.0.21',
        date: '2026-11-28',
        title:
          'The gamepad\'s top bar, with room to breathe: the save button is a floppy-disk icon now, and every chip in the bar has room for its own label, release 1.0.0.21',
        url: tag('whereq-dosbox', 'v1.0.0.21'),
      },
      {
        version: 'v1.0.0.20',
        date: '2026-11-27',
        title:
          'Three changes to saving a state: the gamepad can save on its own, five slots instead of three, and a slot that says when it was made in a way that tells two saves apart, release 1.0.0.20',
        url: tag('whereq-dosbox', 'v1.0.0.20'),
      },
      {
        version: 'v1.0.0.19',
        date: '2026-11-25',
        title:
          'The whole build toolchain moves to the current stable line, and the app finally says the truth about the Android versions it runs on, release 1.0.0.19',
        url: tag('whereq-dosbox', 'v1.0.0.19'),
      },
      {
        version: 'v1.0.0.18',
        date: '2026-11-24',
        title:
          'The hardware keyboard that finally reaches the emulator, the second start that no longer dies, and the tone that was never in the music, release 1.0.0.18',
        url: tag('whereq-dosbox', 'v1.0.0.18'),
      },
      {
        version: 'v1.0.0.17',
        date: '2026-11-20',
        title:
          'Where a privacy policy belongs, the remap outline that was invisible, and the D-pad button that named the wrong mode, release 1.0.0.17',
        url: tag('whereq-dosbox', 'v1.0.0.17'),
      },
      {
        version: 'v1.0.0.16',
        date: '2026-11-20',
        title:
          'The back button works again, 16 KB pages, and the licence in the app, release 1.0.0.16',
        url: tag('whereq-dosbox', 'v1.0.0.16'),
      },
      {
        version: 'v1.0.0.15',
        date: '2026-11-20',
        title:
          'The Game Mode gamepad, the button remapper, and the SVG diagrams, release 1.0.0.15',
        url: tag('whereq-dosbox', 'v1.0.0.15'),
      },
      {
        version: 'v1.0.0.14',
        date: '2026-11-19',
        title:
          'Three save-state repairs — the requests no longer answer each other, a duplicated handle survives a restore, and a restore no longer leaks a file descriptor, release 1.0.0.14',
        url: tag('whereq-dosbox', 'v1.0.0.14'),
      },
      {
        version: 'milestone/android-migration-complete',
        date: '2026-11-18',
        title:
          'Android migration phase complete — the emulator core, the app layer, save states and the build pipeline, all verified. From here: maintenance, bug fixes and documentation, no new features.',
        url: tag('whereq-dosbox', 'milestone/android-migration-complete'),
      },
      {
        version: 'v1.0.0.13',
        date: '2026-11-18',
        title:
          'A restored save keeps the time it was made, release 1.0.0.13',
        url: tag('whereq-dosbox', 'v1.0.0.13'),
      },
      {
        version: 'v1.0.0.12',
        date: '2026-11-17',
        title:
          'A patch on the milestone — the native build knows its own version, and a local build ships all three ABIs',
        url: tag('whereq-dosbox', 'v1.0.0.12'),
      },
      {
        version: 'v1.0.0.11',
        date: '2026-11-17',
        title:
          'Give the DOS mouse a right button, put it in the save state, release 1.0.0.11',
        url: tag('whereq-dosbox', 'v1.0.0.11'),
      },
      {
        version: 'v1.0.0.10',
        date: '2026-11-17',
        title:
          'Snapshot the sound chips exactly, release 1.0.0.10 and end the Android migration phase',
        url: tag('whereq-dosbox', 'v1.0.0.10'),
      },
      {
        version: 'v1.0.0.9',
        date: '2026-11-16',
        title: 'Turn the on-screen keyboard into two console pads and ship the 1.0.0.9 APK',
        url: tag('whereq-dosbox', 'v1.0.0.9'),
      },
      {
        version: 'v1.0.0.8',
        date: '2026-11-16',
        title: 'Add save states, make Resume resume, and ship the 1.0.0.8 APK',
        url: tag('whereq-dosbox', 'v1.0.0.8'),
      },
      {
        version: 'v1.0.0.7',
        date: '2026-11-13',
        title: 'WhereQ-DOSBox 1.0.0.7',
        url: tag('whereq-dosbox', 'v1.0.0.7'),
      },
      {
        version: 'v1.0.0.6',
        date: '2026-11-13',
        title: 'WhereQ-DOSBox 1.0.0.6',
        url: tag('whereq-dosbox', 'v1.0.0.6'),
      },
      {
        version: 'v1.0.0.5',
        date: '2026-11-13',
        title: 'Port the app layer to Kotlin, add a JIT core and ship the 1.0.0.5 APK',
        url: tag('whereq-dosbox', 'v1.0.0.5'),
      },
      {
        version: 'v1.0.0.4',
        date: '2026-11-13',
        title: 'Rename the launcher button to "File" and ship the 1.0.0.4 APK',
        url: tag('whereq-dosbox', 'v1.0.0.4'),
      },
      {
        version: 'v1.0.0.3',
        date: '2026-11-13',
        title: 'WhereQ-DOSBox 1.0.0.3',
        url: tag('whereq-dosbox', 'v1.0.0.3'),
      },
      {
        version: 'v1.0.0.2',
        date: '2026-11-12',
        title: 'Release v1.0.0.2: the game launcher and a keyboard that fits',
        url: tag('whereq-dosbox', 'v1.0.0.2'),
      },
      {
        version: 'v1.0.0.1',
        date: '2026-11-11',
        title: 'WhereQ-DOSBox — native Android port of DOSBox r4305',
        url: tag('whereq-dosbox', 'v1.0.0.1'),
      },
  ],
  // The A-DOS repository is private, so its release notes are not linked the
  // way the other applications' are: the public record of a release is the
  // announcement post, which carries the release's own story.
  'a-dos': [
      {
        version: 'v1.0.1.5',
        date: '2026-12-15',
        title: 'Release 1.0.1.5 — the hardware keyboard reaches the guest',
        url: '/blog/A-DOS-1.0.1.5',
      },
      {
        version: 'v1.0.1.4',
        date: '2026-12-14',
        title: 'Release 1.0.1.4 — the NUMPAD D-pad turns the guest\'s Num Lock on',
        url: '/blog/A-DOS-1.0.1.4',
      },
      {
        version: 'v1.0.1.3',
        date: '2026-12-11',
        title: 'Release 1.0.1.3 — six action buttons, and a button can carry a combo',
        url: '/blog/A-DOS-1.0.1.3',
      },
      {
        version: 'v1.0.1.2',
        date: '2026-12-11',
        title: 'Release 1.0.1.2 — the D-pad can be CUSTOM and every key can be remapped',
        url: '/blog/A-DOS-1.0.1.2',
      },
      {
        version: 'v1.0.1.1',
        date: '2026-12-09',
        title: 'Release 1.0.1.1 — the ⇄ key swaps the two thumb pads',
        url: '/blog/A-DOS-1.0.1.1',
      },
      {
        version: 'v1.0.1.0',
        date: '2026-12-02',
        title: 'Release 1.0.1.0 — the version and the code agree',
        url: '/blog/A-DOS-1.0.1.0',
      },
  ],
  'qhaul': [
      {
        version: 'v1.1.0.50',
        date: '2026-11-11',
        title: 'The drive-jobs page and the booking contract',
        url: tag('qhaul.ca', 'v1.1.0.50'),
      },
      {
        version: 'v1.1.0.49',
        date: '2026-11-11',
        title: 'Route contractor mode — the contracts, the API and the runbook',
        url: tag('qhaul.ca', 'v1.1.0.49'),
      },
      {
        version: 'v1.1.0.48',
        date: '2026-11-10',
        title: 'The driver API',
        url: tag('qhaul.ca', 'v1.1.0.48'),
      },
      {
        version: 'v1.1.0.47',
        date: '2026-11-10',
        title: 'The quote flow',
        url: tag('qhaul.ca', 'v1.1.0.47'),
      },
      {
        version: 'v1.1.0.46',
        date: '2026-11-10',
        title: 'Driver alerts on mobile',
        url: tag('qhaul.ca', 'v1.1.0.46'),
      },
      {
        version: 'v1.1.0.45',
        date: '2026-11-10',
        title: 'The booking contracts and the sitemap',
        url: tag('qhaul.ca', 'v1.1.0.45'),
      },
      {
        version: 'v1.1.0.44',
        date: '2026-11-09',
        title: 'The privacy tests and the ops console',
        url: tag('qhaul.ca', 'v1.1.0.44'),
      },
      {
        version: 'v1.1.0.43',
        date: '2026-11-07',
        title: 'The APK publish flow points at the whereq.ca repo folder',
        url: tag('qhaul.ca', 'v1.1.0.43'),
      },
      {
        version: 'v1.1.0.41',
        date: '2026-11-06',
        title: 'The booking page and the admin ops console',
        url: tag('qhaul.ca', 'v1.1.0.41'),
      },
      {
        version: 'v1.1.0.39',
        date: '2026-11-06',
        title: 'The booking confirmation flow',
        url: tag('qhaul.ca', 'v1.1.0.39'),
      },
      {
        version: 'v1.1.0.37',
        date: '2026-11-05',
        title: 'The CI gate, the locale context and the Next.js image config',
        url: tag('qhaul.ca', 'v1.1.0.37'),
      },
      {
        version: 'v1.1.0.12',
        date: '2026-10-26',
        title: 'The /app and /drive headers match the marketing header',
        url: tag('qhaul.ca', 'v1.1.0.12'),
      },
      {
        version: 'v1.1.0.12',
        date: '2026-10-26',
        title: 'The homepage activity feed is real now, not fabricated',
        url: tag('qhaul.ca', 'v1.1.0.12'),
      },
      {
        version: 'v1.1.0.11',
        date: '2026-10-26',
        title: 'Authenticated quotes bind to the caller’s real org',
        url: tag('qhaul.ca', 'v1.1.0.11'),
      },
      {
        version: 'v1.1.0.11',
        date: '2026-10-26',
        title: 'Push notification delivery via Expo',
        url: tag('qhaul.ca', 'v1.1.0.11'),
      },
      {
        version: 'v1.1.0.11',
        date: '2026-10-26',
        title: 'The driver’s active-jobs section shows real in-progress jobs',
        url: tag('qhaul.ca', 'v1.1.0.11'),
      },
      {
        version: 'v1.1.0.11',
        date: '2026-10-26',
        title: 'Real address autocomplete on the quote screen',
        url: tag('qhaul.ca', 'v1.1.0.11'),
      },
      {
        version: 'v1.1.0.10',
        date: '2026-10-26',
        title: 'Brute-force protection on the ROPC surface',
        url: tag('qhaul.ca', 'v1.1.0.10'),
      },
      {
        version: 'v1.1.0.10',
        date: '2026-10-26',
        title: 'WeChat accounts unify on the unionid federated identity',
        url: tag('qhaul.ca', 'v1.1.0.10'),
      },
  ],
  'ccbus': [
      {
        version: 'v2.0.0.71',
        date: '2026-08-11',
        title: 'Buzz: locale-driven response language',
        url: tag('ccbus.cc', 'v2.0.0.71'),
      },
      {
        version: 'v2.0.0.70',
        date: '2026-08-10',
        title: 'Buzz: default panel width',
        url: tag('ccbus.cc', 'v2.0.0.70'),
      },
      {
        version: 'v2.0.0.69',
        date: '2026-08-10',
        title: 'Buzz: default panel height',
        url: tag('ccbus.cc', 'v2.0.0.69'),
      },
      {
        version: 'v2.0.0.68',
        date: '2026-08-10',
        title: 'Buzz: a bigger, resizable panel',
        url: tag('ccbus.cc', 'v2.0.0.68'),
      },
      {
        version: 'v2.0.0.67',
        date: '2026-08-10',
        title: 'Buzz: the thinking state and the prefill fix',
        url: tag('ccbus.cc', 'v2.0.0.67'),
      },
      {
        version: 'v2.0.0.66',
        date: '2026-08-10',
        title: 'Buzz: fix the launch button overlap',
        url: tag('ccbus.cc', 'v2.0.0.66'),
      },
      {
        version: 'v2.0.0.65',
        date: '2026-08-09',
        title: 'Buzz: the avatar image',
        url: tag('ccbus.cc', 'v2.0.0.65'),
      },
      {
        version: 'v2.0.0.64',
        date: '2026-08-09',
        title: 'Buzz: the table styling',
        url: tag('ccbus.cc', 'v2.0.0.64'),
      },
      {
        version: 'v2.0.0.63',
        date: '2026-08-09',
        title: 'Buzz: markdown links, and no raw HTML',
        url: tag('ccbus.cc', 'v2.0.0.63'),
      },
      {
        version: 'v2.0.0.62',
        date: '2026-08-09',
        title: 'Buzz: the token-tax prefill',
        url: tag('ccbus.cc', 'v2.0.0.62'),
      },
      {
        version: 'v2.0.0.61',
        date: '2026-08-09',
        title: 'Buzz: the prefill for all token creators',
        url: tag('ccbus.cc', 'v2.0.0.61'),
      },
      {
        version: 'v2.0.0.60',
        date: '2026-08-09',
        title: 'Buzz: the token form prefill',
        url: tag('ccbus.cc', 'v2.0.0.60'),
      },
      {
        version: 'v2.0.0.58',
        date: '2026-08-09',
        title: 'Fix the Buzz widget wallet access (walletManager)',
        url: tag('ccbus.cc', 'v2.0.0.58'),
      },
      {
        version: 'v2.0.0.57',
        date: '2026-08-09',
        title: 'Point the Buzz frontend at buzz.ccbus.cc',
        url: tag('ccbus.cc', 'v2.0.0.57'),
      },
      {
        version: 'v2.0.0.56',
        date: '2026-08-08',
        title: 'Buzz: the AI assistant frontend — the widget, hybrid managed/BYOK, SIWE',
        url: tag('ccbus.cc', 'v2.0.0.56'),
      },
      {
        version: 'v2.0.0.56',
        date: '2026-06-15',
        title: 'Four Zone is live, and CCBus goes Solana',
        url: doc('ccbus.cc', 'docs/releases/v2.0.0.56-four-and-solana.md'),
      },
  ],
  'keytomarvel': [
      {
        version: 'v26.7.0',
        date: '2026-10-26',
        title: 'v26.7.0 — synced with the PROD runtime',
        url: tag('KeyToMarvel.com', 'v26.7.0'),
      },
      {
        version: '2026-08-01',
        date: '2026-08-01',
        title: 'Bump the Keycloak base image to 26.7.0',
        url: doc('KeyToMarvel.com', 'docs/PROD-DEPLOYMENT.md'),
      },
      {
        version: '2026-05-05',
        date: '2026-05-05',
        title: 'A Java-based healthcheck for the Keycloak UBI minimal container',
        url: doc('KeyToMarvel.com', 'docs/PROD-DEPLOYMENT.md'),
      },
      {
        version: '2026-05-05',
        date: '2026-05-05',
        title: 'Enable the health endpoint in the PROD compose',
        url: doc('KeyToMarvel.com', 'docs/PROD-DEPLOYMENT.md'),
      },
      {
        version: '2026-05-02',
        date: '2026-05-02',
        title: 'The KeyToMarvel skills for Claude Code',
        url: doc('KeyToMarvel.com', 'CLAUDE.md'),
      },
      {
        version: '2026-04-29',
        date: '2026-04-29',
        title: 'Upgrade the Docker version and the WeChat provider',
        url: doc('KeyToMarvel.com', 'pom.xml'),
      },
      {
        version: '2026-04-27',
        date: '2026-04-27',
        title: 'Fix the avatar upload issue',
        url: doc('KeyToMarvel.com', 'CLAUDE.md'),
      },
      {
        version: '2026-04-25',
        date: '2026-04-25',
        title: 'Add the avatar upload endpoint',
        url: doc('KeyToMarvel.com', 'CLAUDE.md'),
      },
      {
        version: '2026-04-24',
        date: '2026-04-24',
        title: 'The RP4 + Cloudflare deployment happy path, and the vegeta theme aligned',
        url: doc('KeyToMarvel.com', 'docs/PROD-DEPLOYMENT.md'),
      },
      {
        version: '2026-04-21',
        date: '2026-04-21',
        title: 'WSL-specific Docker Compose and Keycloak config variants',
        url: doc('KeyToMarvel.com', 'docs/wsl-vscode-local-dev-guide.md'),
      },
      {
        version: '2026-04-20',
        date: '2026-04-20',
        title: 'The WSL + VS Code local development guide',
        url: doc('KeyToMarvel.com', 'docs/wsl-vscode-local-dev-guide.md'),
      },
      {
        version: '2025-02-17',
        date: '2025-02-17',
        title: 'Upgrade to 26.1',
        url: tag('KeyToMarvel.com', 'v26.7.0'),
      },
  ],
  'chroniq': [
      {
        version: 'v1.0.0.53',
        date: '2026-11-07',
        title: 'Fix the PROD crash issue',
        url: tag('chroniq.cc', 'v1.0.0.53'),
      },
      {
        version: 'v1.0.0.52',
        date: '2026-11-07',
        title: 'Fix the PROD crash issue',
        url: tag('chroniq.cc', 'v1.0.0.52'),
      },
      {
        version: 'v1.0.0.51',
        date: '2026-11-07',
        title: 'The frontend build — the PostCSS config, the theme tokens and the lockfile',
        url: tag('chroniq.cc', 'v1.0.0.51'),
      },
      {
        version: 'v1.0.0.50',
        date: '2026-11-07',
        title: 'Refine release.sh and deploy.sh',
        url: tag('chroniq.cc', 'v1.0.0.50'),
      },
      {
        version: 'v1.0.0.49',
        date: '2026-09-04',
        title: 'Keycloak signin: use non-www keytomarvel.com — the www redirect was dropping the CORS header on the token endpoint',
        url: tag('chroniq.cc', 'v1.0.0.49'),
      },
      {
        version: 'v1.0.0.48',
        date: '2026-08-08',
        title: 'SOL: render the assistant’s markdown, with tight Metro panel styling',
        url: tag('chroniq.cc', 'v1.0.0.48'),
      },
      {
        version: 'v1.0.0.47',
        date: '2026-08-08',
        title: 'SOL: strip the reasoning from the visible output, streaming-safe',
        url: tag('chroniq.cc', 'v1.0.0.47'),
      },
      {
        version: 'v1.0.0.46',
        date: '2026-08-08',
        title: 'SOL AI assistant (phase 1) — the LiteLLM gateway, the calendar tool registry and the chat SSE endpoint',
        url: tag('chroniq.cc', 'v1.0.0.46'),
      },
      {
        version: 'v1.0.0.45',
        date: '2026-08-07',
        title: 'Rewrite the About page around the calendar-first differentiator, with honest pricing',
        url: tag('chroniq.cc', 'v1.0.0.45'),
      },
      {
        version: 'v1.0.0.44',
        date: '2026-08-07',
        title: 'Fix the payments webhook 500 — verify the Stripe signature with construct_event',
        url: tag('chroniq.cc', 'v1.0.0.44'),
      },
      {
        version: 'v1.0.0.43',
        date: '2026-08-07',
        title: 'Metro UI radius sweep — remap the Tailwind box radii and collapse the CSS token usages',
        url: tag('chroniq.cc', 'v1.0.0.43'),
      },
      {
        version: 'v1.0.0.40',
        date: '2026-08-07',
        title: 'The header Upgrade chip deep-links to the plan for signed-in Free users',
        url: tag('chroniq.cc', 'v1.0.0.40'),
      },
      {
        version: '1.0',
        date: '2026-08-01',
        title: 'chroniq.cc is here — scheduling that respects your calendar',
        url: doc('chroniq.cc', 'docs/releases/RELEASE-1.0-marketing.md'),
      },
  ],
  'catobigato': [
      {
        version: 'v1.0.0.254',
        date: '2026-12-24',
        title: 'Course Studio: polish the editor styles and refresh the vendored Luca platform tarball',
        url: tag('catobigato.com', 'v1.0.0.254'),
      },
      {
        version: 'v1.0.0.251',
        date: '2026-12-24',
        title: 'Course Studio: the export endpoint now returns a real PDF rendered by headless Chromium, with a footer and page numbers on every page',
        url: tag('catobigato.com', 'v1.0.0.251'),
      },
      {
        version: 'v1.0.0.247',
        date: '2026-12-24',
        title: 'Course Studio: add the /studio/render export endpoint and the shared print renderer behind it',
        url: tag('catobigato.com', 'v1.0.0.247'),
      },
      {
        version: 'v1.0.0.244',
        date: '2026-12-24',
        title: 'Course Studio: the authoring guide at /studio/guide, its reference document and the shared block renderer',
        url: tag('catobigato.com', 'v1.0.0.244'),
      },
      {
        version: 'v1.0.0.242',
        date: '2026-12-24',
        title: 'Course Studio: a public course editor at /studio, the per-course tree (111 courses), the course model, its lint and the publish scripts',
        url: tag('catobigato.com', 'v1.0.0.242'),
      },
      {
        version: 'v1.0.0.216',
        date: '2026-12-20',
        title:
          'Fix Cato: give the assistant room to reason (max_tokens 512 to 8192) so real answers stop truncating',
        url: tag('catobigato.com', 'v1.0.0.216'),
      },
      {
        version: 'v1.0.0.215',
        date: '2026-12-20',
        title:
          'Add Thinking Trails Grades 9-12; republish the regenerated IB/AP/Competition PDFs with the notice on every page',
        url: tag('catobigato.com', 'v1.0.0.215'),
      },
      {
        version: 'v1.0.0.214',
        date: '2026-12-20',
        title:
          'Stamp copyright on every PDF page, align 111 courses to their PDF books, add curriculum dropdown categories',
        url: tag('catobigato.com', 'v1.0.0.214'),
      },
      {
        version: 'v1.0.0.213',
        date: '2026-12-20',
        title: 'Add Competition category with reader pages and PDFs',
        url: tag('catobigato.com', 'v1.0.0.213'),
      },
      {
        version: 'v1.0.0.190',
        date: '2026-11-07',
        title: 'Refine release.sh and deploy.sh',
        url: tag('catobigato.com', 'v1.0.0.190'),
      },
      {
        version: 'v1.0.0.189',
        date: '2026-09-04',
        title: 'Point Keycloak at the apex keytomarvel.com (drop the www redirect)',
        url: tag('catobigato.com', 'v1.0.0.189'),
      },
      {
        version: 'v1.0.0.188',
        date: '2026-08-18',
        title: 'Surface the empty MiniMax responses — a 200 is not a success',
        url: tag('catobigato.com', 'v1.0.0.188'),
      },
      {
        version: 'v1.0.0.185',
        date: '2026-08-12',
        title: 'The engine behind our games is now open source',
        url: doc('catobigato.com', 'docs/announcements/2026-08-12-v1.0.0.185-luca-oss-llm-native-marketing.md'),
      },
      {
        version: 'v1.0.0.175',
        date: '2026-08-09',
        title: 'Build on CatoBigato — the Public API v1',
        url: doc('catobigato.com', 'docs/announcements/2026-08-09-v1.0.0.175-public-api-marketing.md'),
      },
      {
        version: 'v1.0.0.174',
        date: '2026-08-08',
        title: 'Say hello to the Arcade',
        url: doc('catobigato.com', 'docs/announcements/2026-08-08-v1.0.0.174-game-engine-arcade-marketing.md'),
      },
      {
        version: 'v1.0.0.147',
        date: '2026-07-04',
        title: 'Swipe, shoot, score — basketball, in real time',
        url: doc('catobigato.com', 'docs/announcements/2026-07-04-v1.0.0.147-basketball-real-time-marketing.md'),
      },
      {
        version: 'v1.0.0.140',
        date: '2026-06-30',
        title: 'The whole arcade just lit up',
        url: doc('catobigato.com', 'docs/announcements/2026-06-30-v1.0.0.140-games-complete-marketing.md'),
      },
      {
        version: 'v1.0.0.107',
        date: '2026-06-28',
        title: 'Luca Games: a new FAQ and a cleaner look',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.107-faq-hero-marketing.md'),
      },
      {
        version: 'v1.0.0.106',
        date: '2026-06-28',
        title: 'Luca Games get a proper home — the native CatoBigato design and how-to-play',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.106-native-ui-marketing.md'),
      },
      {
        version: 'v1.0.0.105',
        date: '2026-06-28',
        title: 'Luca Games — meet the new member of the CatoBigato family',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.105-luca-rename-marketing.md'),
      },
      {
        version: 'v1.0.0.101',
        date: '2026-06-28',
        title: 'CatoBigato games get a production-grade engine under the hood',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.101-engine-marketing.md'),
      },
      {
        version: 'v1.0.0.100',
        date: '2026-06-28',
        title: 'Sudoku drops at CatoBigato — and your best score lives here now',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.100-games-session-3-marketing.md'),
      },
      {
        version: 'v1.0.0.99',
        date: '2026-06-28',
        title: 'Two games just dropped at CatoBigato',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.99-games-session-2-marketing.md'),
      },
      {
        version: 'v1.0.0.98',
        date: '2026-06-28',
        title: 'Games have arrived at CatoBigato',
        url: doc('catobigato.com', 'docs/announcements/2026-06-28-v1.0.0.98-games-marketing.md'),
      },
      {
        version: 'v1.0.0.95',
        date: '2026-06-27',
        title: 'Tutor bookings just got trust signals and set-and-forget scheduling',
        url: doc('catobigato.com', 'docs/announcements/2026-06-27-v1.0.0.95-marketing.md'),
      },
      {
        version: 'v1.0.0.93',
        date: '2026-06-27',
        title: 'Your Catobi just got a whole new set of tricks',
        url: doc('catobigato.com', 'docs/announcements/2026-06-27-v1.0.0.93-marketing.md'),
      },
      {
        version: 'v1.0.0.87',
        date: '2026-06-27',
        title: 'CatoBigato just got way more social',
        url: doc('catobigato.com', 'docs/announcements/2026-06-27-v1.0.0.87-marketing.md'),
      },
  ],
  'whereq-ca': [
      {
        version: 'v1.15.1',
        date: '2026-12-05',
        title:
          'The @whereq/react demo gains a CopyField child page, so the seventh primitive runs beside the other six.',
        url: doc('whereq.ca', 'docs/releases/v1.15.1-add-demo-playground-2026-12-05.md'),
      },
      {
        version: 'v1.14.1',
        date: '2026-12-05',
        title:
          'The Lab gains a Luca React page: a live playground for the game engine published as @luca-game/engine.',
        url: doc('whereq.ca', 'docs/releases/v1.14.1-add-luca-demo-2026-12-05.md'),
      },
      {
        version: 'v1.13.1',
        date: '2026-11-22',
        title:
          'The CountryFlag description now counts the countries instead of calling the registry small.',
        url: doc('whereq.ca', 'docs/releases/v1.13.1-flag-blurb-2026-11-22.md'),
      },
      {
        version: 'v1.13.0',
        date: '2026-11-22',
        title:
          'The flag row in the WhereQ React demo grows from eight countries to twenty-four, and the library behind it now draws sixty-five.',
        url: doc('whereq.ca', 'docs/releases/v1.13.0-more-flags-2026-11-22.md'),
      },
      {
        version: 'v1.12.0',
        date: '2026-11-22',
        title:
          'The flag row in the WhereQ React demo is now a row of country codes, with Russia in place of Japan.',
        url: doc('whereq.ca', 'docs/releases/v1.12.0-flag-row-2026-11-22.md'),
      },
      {
        version: 'v1.11.0',
        date: '2026-11-22',
        title:
          'The United Kingdom flag shows up again in the WhereQ React demo, and every flag carries its short code.',
        url: doc('whereq.ca', 'docs/releases/v1.11.0-flag-codes-2026-11-22.md'),
      },
      {
        version: 'v1.10.0',
        date: '2026-11-22',
        title:
          'A shape inside a group can now be picked and deleted on its own, and the WhereQ React demo finally has room for its code.',
        url: doc('whereq.ca', 'docs/releases/v1.10.0-group-shapes-2026-11-22.md'),
      },
      {
        version: 'v1.9.8',
        date: '2026-11-21',
        title: 'Undo now takes back a grouping and an ungrouping as well as a deletion.',
        url: doc('whereq.ca', 'docs/releases/v1.9.8-group-undo-2026-11-21.md'),
      },
      {
        version: 'v1.9.7',
        date: '2026-11-21',
        title: 'A shape you deleted on the map can now be put back — by button or with Ctrl+Z.',
        url: doc('whereq.ca', 'docs/releases/v1.9.7-map-undo-2026-11-21.md'),
      },
      {
        version: 'v1.9.6',
        date: '2026-11-21',
        title:
          'The map’s tool bar does what its buttons say, and every one of them tells you what it will do.',
        url: doc('whereq.ca', 'docs/releases/v1.9.6-map-toolbar-2026-11-21.md'),
      },
      {
        version: 'v1.9.5',
        date: '2026-11-21',
        title:
          'The map can now hand its drawn polygons and polylines to a JSON file, and draw them again from one.',
        url: doc('whereq.ca', 'docs/releases/v1.9.5-shape-geojson-2026-11-21.md'),
      },
      {
        version: 'v1.9.4',
        date: '2026-11-21',
        title:
          'The Lab and the app chrome now wear the WhereQ universe’s MetroUI look, and every corner in the application sits on the same 2px radius.',
        url: doc('whereq.ca', 'docs/releases/v1.9.4-metroui-radius-2026-11-21.md'),
      },
      {
        version: 'v1.9.3',
        date: '2026-11-21',
        title:
          'The Lab hub now speaks the WhereQ universe’s visual language — a composed masthead instead of a paragraph — and a new demo page puts the open-source @whereq/react library on show.',
        url: doc('whereq.ca', 'docs/releases/v1.9.3-lab-universe-redesign-2026-11-21.md'),
      },
      {
        version: 'v1.9.2',
        date: '2026-11-21',
        title:
          'The /map search box is now the shared @whereq/react component, so it is written once for the whole whereq universe instead of once per app.',
        url: doc('whereq.ca', 'docs/releases/v1.9.2-shared-search-box-2026-11-21.md'),
      },
      {
        version: 'v1.9.1',
        date: '2026-11-21',
        title:
          'The /map search field now spans the full width of the tool panel, aligned edge-to-edge with the toolbar below it.',
        url: doc('whereq.ca', 'docs/releases/v1.9.1-search-field-width-2026-11-21.md'),
      },
      {
        version: 'v1.9.0',
        date: '2026-11-21',
        title:
          'The `/map` search bar now looks like the one on whereq.com — one clean field with a magnifier, a clear button and a proper dropdown.',
        url: doc('whereq.ca', 'docs/releases/v1.9.0-map-search-redesign-2026-11-21.md'),
      },
      {
        version: 'v1.8.8',
        date: '2026-11-21',
        title:
          'When the map cannot start, the app now says so instead of showing an empty grey box.',
        url: doc('whereq.ca', 'docs/releases/v1.8.8-map-loading-notice-2026-11-21.md'),
      },
      {
        version: 'v1.8.7',
        date: '2026-11-20',
        title:
          'Two real defects in the map: a search that resolved but never moved the map, and a settings panel that did not sit where it belonged.',
        url: doc('whereq.ca', 'docs/releases/v1.8.7-camera-and-panel-2026-11-20.md'),
      },
      {
        version: 'v1.8.6',
        date: '2026-11-20',
        title:
          'Following v1.8.5: the fix for the settings table was partly undone by this project’s own documentation. Now it cannot happen again.',
        url: doc('whereq.ca', 'docs/releases/v1.8.6-tailwind-sources-2026-11-20.md'),
      },
      {
        version: 'v1.8.5',
        date: '2026-11-20',
        title:
          'The map’s settings table was rendering as one long stack of labels and values instead of four columns. Here is why, and what it looks like now.',
        url: doc('whereq.ca', 'docs/releases/v1.8.5-settings-layout-2026-11-20.md'),
      },
      {
        version: 'v1.8.4',
        date: '2026-11-20',
        title:
          'The map used to ask every visitor for their own Google Maps key before it would load anything. Now the deployment carries its own key and map ID, and the map just works. Your own key still wins if you set one.',
        url: doc('whereq.ca', 'docs/releases/v1.8.4-map-defaults-2026-11-20.md'),
      },
      {
        version: 'v1.8.3',
        date: '2026-11-20',
        title:
          'The v1.7.0 notes said something that turned out not to be true. This is the correction.',
        url: doc('whereq.ca', 'docs/releases/v1.8.3-note-correction-2026-11-20.md'),
      },
      {
        version: 'v1.8.2',
        date: '2026-11-19',
        title:
          'The map’s markers now use Google’s current element API, so the console stops warning about them.',
        url: doc('whereq.ca', 'docs/releases/v1.8.2-marker-events-2026-11-19.md'),
      },
      {
        version: 'v1.8.1',
        date: '2026-11-19',
        title:
          'One map implementation instead of two, and the leftovers it was keeping alive are gone.',
        url: doc('whereq.ca', 'docs/releases/v1.8.1-clean-up-2026-11-19.md'),
      },
      {
        version: 'v1.8.0',
        date: '2026-11-19',
        title:
          'The map search now shows its suggestions again — the list Google used to draw for us stopped being drawn, so we draw it ourselves.',
        url: doc('whereq.ca', 'docs/releases/v1.8.0-places-autocomplete-2026-11-19.md'),
      },
      {
        version: 'v1.7.0',
        date: '2026-11-19',
        title:
          'The `/map` feature now actually loads Google Maps with the key you saved — and the map finally draws its imagery instead of an empty grey box.',
        url: doc('whereq.ca', 'docs/releases/v1.7.0-map-credentials-2026-11-19.md'),
      },
      {
        version: 'v1.6.0',
        date: '2026-11-19',
        title:
          'The `/map` drawing tools are back — rebuilt on Google’s native maps API, with a safety net so a map tool can never take down the site again.',
        url: doc('whereq.ca', 'docs/releases/v1.6.0-native-map-drawing-2026-11-19.md'),
      },
      {
        version: 'v1.5.0',
        date: '2026-11-19',
        title:
          'A dependency leap, a new planet in the galaxy, and a rewritten About page.',
        url: doc('whereq.ca', 'docs/releases/v1.5.0-quantum-leap-2026-11-19.md'),
      },
      {
        version: 'v1.4.1',
        date: '2026-11-12',
        title: 'Clean up',
        url: doc('whereq.ca', 'docs/releases/v1.4.1-clean-up-2026-11-12.md'),
      },
      {
        version: 'v1.3.1',
        date: '2026-11-08',
        title: 'Image to PDF — turn up to 9 uploaded images into a PDF in the browser',
        url: doc('whereq.ca', 'docs/releases/v1.3.1-image-to-pdf-2026-11-08.md'),
      },
      {
        version: 'v1.2.1',
        date: '2026-11-07',
        title: 'A small follow-up: the release script can now write the release note’s own status line',
        url: doc('whereq.ca', 'docs/releases/v1.2.1-status-flag-2026-11-07.md'),
      },
      {
        version: 'v1.2.0',
        date: '2026-11-07',
        title: 'The release pipeline — one command from a clean tree to a live deploy',
        url: doc('whereq.ca', 'docs/releases/v1.2.0-add-release-script-2026-11-07.md'),
      },
      {
        version: 'v1.1.0',
        date: '2026-09-07',
        title: 'Cloud + CC join the galaxy',
        url: doc('whereq.ca', 'docs/releases/v1.1.0-cloud-cc-2026-09-07.md'),
      },
      {
        version: 'v1.0.0',
        date: '2026-06-16',
        title: 'The Galaxy Launch',
        url: doc('whereq.ca', 'docs/releases/v1.0.0-galaxy-2026-06-16.md'),
      },
  ],
};
