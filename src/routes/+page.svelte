<script lang="ts">
  import ClockItPhoneHero from '$lib/components/ClockItPhoneHero.svelte';
  import HowItWorksShowcase from '$lib/components/HowItWorksShowcase.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import FaqAccordion from '$lib/components/FaqAccordion.svelte';
  import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
  import { trackPlayStoreClick } from '$lib/analytics';
  import {
    GITHUB_PROFILE_URL,
    PLAY_STORE_BASE_URL,
    SEO_PAGES,
    SITE_URL,
    ZIG_REPO_URL,
    clockItSoftwareSchema,
    jsonLdScript,
    playStoreUrl
  } from '$lib/seo';

  const FEATURED_HREFS = [
    '/guides/set-multiple-alarms-android',
    '/guides/alternate-day-and-recurring-alarm-android',
    '/tools/interval-alarm-calculator',
    '/tools/wake-up-sleep-cycle-calculator'
  ] as const;

  const featuredGuides = FEATURED_HREFS.map((href) =>
    SEO_PAGES.find((page) => page.href === href)
  ).filter((page): page is (typeof SEO_PAGES)[number] => Boolean(page));

  const missions = [
    { name: 'Math', detail: 'Solve quick equations to dismiss' },
    { name: 'Phone Shake', detail: 'Shake awake before silence' },
    { name: 'Item Hunt', detail: 'Snap an everyday object' },
    { name: 'Push-ups', detail: 'Proximity-counted reps' }
  ] as const;

  const routines = [
    {
      title: 'Heavy sleepers & ADHD',
      desc: 'Alarms every 1–5 min plus wake-up missions leave zero quiet gap to drift back to sleep.'
    },
    {
      title: 'Pomodoro & study blocks',
      desc: 'Timed 20 or 25 minute study sprints and breaks across a 3-hour block.'
    },
    {
      title: 'Medicine & hydration',
      desc: 'Reliable repeating reminders every hour or every 4 hours, with weekly day-of-week repeats.'
    },
    {
      title: 'Flights & early shifts',
      desc: 'Ring every 10 minutes in the final hour before you walk out the door.'
    }
  ];

  const faqs = [
    {
      q: 'How do I set multiple repeating alarms on Android without creating them one by one?',
      a: 'Open Repeat Alarm: Clock-It, pick a start time and end time (for example, 6:00 AM to 7:00 AM), choose your repeat interval (every 1, 2, 5, 10, 15, or 30+ minutes), and optionally select weekly days of the week. Clock-It schedules every alarm in that window automatically.'
    },
    {
      q: 'What wake-up missions are included for heavy sleepers and people with ADHD?',
      a: 'Clock-It combines repeating interval alarms with optional wake-up missions—Math challenges, Phone Shake, Item Hunt camera tasks, and Push-ups—alongside force-loud volume and random ringtones so you cannot dismiss an alarm on autopilot and fall back asleep.'
    },
    {
      q: 'Is Repeat Alarm: Clock-It free, or does it require a subscription?',
      a: 'Core repeating alarm sequences are free to use on Android. Optional Clock-It Premium unlocks advanced features and is available as a monthly plan, yearly plan, or a one-time lifetime unlock—so you are never forced into a recurring subscription.'
    },
    {
      q: 'Can I use it for Pomodoro study sessions, medication, or hourly water reminders?',
      a: 'Yes. Set a 20- or 25-minute interval for study sprints, hourly intervals from 8 AM to 8 PM for water or posture breaks, or multi-hour intervals for medication doses, with custom labels and weekly schedules for each sequence.'
    }
  ];

  const jsonLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Repeat Alarm: Clock-It',
        alternateName: 'Monish Sharma',
        url: `${SITE_URL}/`
      },
      clockItSoftwareSchema(),
      {
        '@type': 'Person',
        name: 'Monish Sharma',
        url: SITE_URL,
        description:
          'Software developer building minimal Android utilities like Repeat Alarm: Clock-It and low-level systems software in Zig.',
        sameAs: [GITHUB_PROFILE_URL, PLAY_STORE_BASE_URL]
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ]
  });
</script>

<svelte:head>
  <title>Repeat Alarm Clock: Clock-It — Android Interval &amp; Mission Alarm</title>
  <meta
    name="description"
    content="Set start, end &amp; interval to schedule repeating Android alarms in seconds. Built for heavy sleepers &amp; ADHD with math, shake, push-up &amp; Item Hunt missions."
  />
  <link rel="canonical" href={`${SITE_URL}/`} />
  <link rel="alternate" type="text/markdown" href={`${SITE_URL}/index.md`} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={`${SITE_URL}/`} />
  <meta property="og:site_name" content="Repeat Alarm: Clock-It" />
  <meta property="og:title" content="Repeat Alarm: Clock-It — One setup, every alarm in between" />
  <meta
    property="og:description"
    content="Android interval alarm clock with wake-up missions (Math, Shake, Item Hunt, Push-ups) and weekly scheduling—built by Monish Sharma."
  />
  <meta property="og:image" content={`${SITE_URL}/og-card.png`} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta
    property="og:image:alt"
    content="Repeat Alarm: Clock-It Android interval alarm and wake-up mission app preview"
  />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Repeat Alarm: Clock-It — Android Interval &amp; Mission Alarm" />
  <meta
    name="twitter:description"
    content="Pick a start time, end time, and interval—plus optional math, shake, push-up &amp; Item Hunt missions. Clock-It schedules every alarm in seconds."
  />
  <meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
  {@html jsonLd}
</svelte:head>

<div class="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-[#c2d2ff] selection:text-[#182246]">
  <SiteHeader activePath="/" utmCampaign="clock_it_landing" />

  <main id="top">
    <!-- Hero: Apple Mac mini minimalism + focus & clear action button -->
    <section
      id="clock-it"
      class="relative scroll-mt-20 overflow-hidden pb-16 pt-10 sm:pb-28 sm:pt-16 lg:pt-20"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <!-- Left: Crisp Typography & Single Clear Action Button -->
          <div class="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <div
              class="mb-5 inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-surface/80 py-1.5 pl-2 pr-3.5 text-xs font-medium text-foreground/80 sm:mb-6"
            >
              <img
                src="/clock-it-icon.png"
                alt="Repeat Alarm: Clock-It icon"
                class="h-5 w-5 rounded-[5px] ring-1 ring-black/10"
                width="20"
                height="20"
              />
              <span>Repeat Alarm: Clock-It</span>
              <span class="text-black/20">·</span>
              <span class="text-muted-foreground">Android</span>
            </div>

            <h1
              class="max-w-xl text-[38px] font-bold tracking-[-0.04em] text-foreground sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.06] text-balance"
            >
              One setup.<br />Every alarm in between.
            </h1>

            <p
              class="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-xl text-pretty"
            >
              Pick a start time, an end time, and an interval—then add optional wake-up missions or
              weekly days. Clock-It schedules the entire repeating sequence in seconds so heavy
              sleepers wake up without setting 30 alarms by hand.
            </p>

            <!-- Clear Primary Action Button + Apple-style secondary text link -->
            <div class="mt-8 flex w-full flex-col items-center gap-4 sm:mt-9 sm:w-auto sm:flex-row sm:gap-6">
              <PlayStoreButton
                campaign="clock_it_landing"
                content="hero_cta"
                fullWidthMobile={true}
                className="max-w-[280px] sm:max-w-none"
              />

              <a
                href="#how-it-works"
                class="group inline-flex items-center gap-1 text-[15px] font-medium text-primary transition hover:text-primary-hover"
              >
                <span>See how it works</span>
                <span class="inline-block transition-transform group-hover:translate-x-0.5" aria-hidden="true">›</span>
              </a>
            </div>

            <!-- Quiet trust specs -->
            <div class="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground lg:justify-start">
              <span class="inline-flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full bg-[#2553e8]"></span>
                1K+ downloads
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full bg-[#2553e8]"></span>
                Wake-up missions
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full bg-[#2553e8]"></span>
                Free core · Optional Premium
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full bg-[#2553e8]"></span>
                Material 3 Expressive
              </span>
            </div>
          </div>

          <!-- Right: Interactive Clock-It Android Phone -->
          <div class="lg:col-span-5">
            <ClockItPhoneHero />
          </div>
        </div>
      </div>
    </section>

    <!-- Subtle hairline divider -->
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <div class="h-px bg-border/80"></div>
    </div>

    <!-- Section 2: Interactive 2-step visual walkthrough -->
    <section id="how-it-works" class="scroll-mt-20 py-16 sm:py-28">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <HowItWorksShowcase />
      </div>
    </section>

    <!-- Section 3: Apple Mac mini–style Minimal Bento Grid -->
    <section id="features" class="scroll-mt-20 bg-surface/65 py-16 sm:py-28">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p class="mb-3 text-sm font-semibold tracking-tight text-primary">
            Designed with restraint
          </p>
          <h2 class="text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl md:text-5xl">
            Simple, loud, and built to wake you up.
          </h2>
          <p class="mt-4 text-base text-muted-foreground sm:text-lg">
            Repeating intervals, weekly scheduling, and optional wake-up missions—in a clean
            Material 3 Expressive interface.
          </p>
        </div>

        <div class="grid gap-5 md:grid-cols-12">
          <!-- Card 1: Real full-screen loud ringing screenshots (Light & Dark) -->
          <div class="apple-card flex flex-col justify-between overflow-hidden rounded-[28px] bg-white px-6 pt-6 sm:px-9 sm:pt-9 md:col-span-7">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-primary">
                Never snooze again
              </p>
              <h3 class="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                A real alarm you can't swipe away and forget.
              </h3>
              <p class="mt-2.5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                Full-screen ringing with optional force-loud volume and random ringtones—in both
                light and dark themes—until you are actually awake.
              </p>
            </div>

            <!-- Real Pixel-framed ringing screenshots emerging cleanly from card bottom -->
            <div class="mt-8 flex items-end justify-center gap-3 overflow-hidden pt-2 sm:gap-6">
              <div class="w-[44%] max-w-[176px]">
                <img
                  src="/screenshots/ringing-light.webp"
                  alt="Repeat Alarm: Clock-It loud ringing screen in light mode"
                  width="760"
                  height="1606"
                  loading="lazy"
                  decoding="async"
                  class="-mb-8 w-full object-contain drop-shadow-[0_16px_30px_rgba(17,17,20,0.14)] sm:-mb-12"
                />
              </div>
              <div class="w-[44%] max-w-[176px]">
                <img
                  src="/screenshots/ringing-dark.webp"
                  alt="Repeat Alarm: Clock-It loud ringing screen in dark mode"
                  width="760"
                  height="1606"
                  loading="lazy"
                  decoding="async"
                  class="-mb-6 w-full object-contain drop-shadow-[0_18px_34px_rgba(17,17,20,0.22)] sm:-mb-10"
                />
              </div>
            </div>
          </div>

          <!-- Card 2: Real "Better way" screenshot -->
          <div class="apple-card flex flex-col justify-between overflow-hidden rounded-[28px] bg-white px-6 pt-6 sm:px-9 sm:pt-9 md:col-span-5">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-primary">
                One clean toggle
              </p>
              <h3 class="mt-2 text-2xl font-bold tracking-tight text-foreground">
                Replace 20 cluttered alarms with one interval.
              </h3>
              <p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                Toggle an entire morning or weekly sequence on or off with a single tap instead of
                managing a wall of individual alarms.
              </p>
            </div>

            <div class="mt-7 flex justify-center overflow-hidden pt-2">
              <div class="w-[176px] sm:w-[196px]">
                <img
                  src="/screenshots/onboarding-better.webp"
                  alt="Repeat Alarm: Clock-It Better way screen showing a single interval alarm toggle"
                  width="760"
                  height="1606"
                  loading="lazy"
                  decoding="async"
                  class="-mb-12 w-full object-contain drop-shadow-[0_16px_30px_rgba(17,17,20,0.14)] sm:-mb-16"
                />
              </div>
            </div>
          </div>

          <!-- Card 3: Built for real routines -->
          <div class="apple-card rounded-[28px] bg-white p-6 sm:p-9 md:col-span-8">
            <p class="text-xs font-semibold uppercase tracking-wider text-primary">
              Beyond wake-up calls
            </p>
            <h3 class="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Built for mornings, study sprints, and daily habits.
            </h3>

            <div class="mt-6 grid gap-3.5 sm:mt-7 sm:grid-cols-2 sm:gap-4">
              {#each routines as item}
                <div class="rounded-2xl bg-surface/80 p-4">
                  <p class="text-[15px] font-semibold text-foreground">{item.title}</p>
                  <p class="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              {/each}
            </div>
          </div>

          <!-- Card 4: Wake-up missions (Mac mini matte-black hardware card) -->
          <div class="apple-card flex flex-col justify-between rounded-[28px] bg-[#161619] p-6 text-white sm:p-9 md:col-span-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold uppercase tracking-wider text-[#c2d2ff]">
                Wake-up missions
              </span>
              <img
                src="/clock-it-icon.png"
                alt=""
                class="h-9 w-9 rounded-[9px]"
                width="36"
                height="36"
              />
            </div>

            <div class="my-6">
              <h3 class="text-2xl font-bold tracking-tight sm:text-3xl">
                4 missions + interval backup.
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-white/70">
                Pair repeating alarms with active dismissal tasks so half-asleep swipes can't ruin
                your morning.
              </p>

              <ul class="mt-5 grid grid-cols-2 gap-2">
                {#each missions as mission}
                  <li class="rounded-xl bg-white/[0.07] px-3 py-2 ring-1 ring-white/[0.08]">
                    <p class="text-xs font-semibold text-[#c2d2ff]">{mission.name}</p>
                    <p class="mt-0.5 text-[11px] leading-snug text-white/65">{mission.detail}</p>
                  </li>
                {/each}
              </ul>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3">
              <a
                href={playStoreUrl('bento_missions_cta')}
                target="_blank"
                rel="noopener noreferrer"
                onclick={() => trackPlayStoreClick('clock_it_landing', 'bento_missions_cta')}
                class="inline-flex items-center gap-1.5 text-sm font-medium text-[#c2d2ff] transition hover:text-white"
              >
                <span>Try on Android</span>
                <span aria-hidden="true">›</span>
              </a>
              <a
                href="/guides/wake-up-mission-alarm-android"
                class="inline-flex items-center gap-1 text-xs font-medium text-white/65 transition hover:text-white"
              >
                <span>Mission guide</span>
                <span aria-hidden="true">›</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Personal Engineering / Other Projects -->
    <section id="projects" class="scroll-mt-20 py-16 sm:py-28">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mb-10 flex flex-col justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p class="mb-2.5 text-sm font-semibold tracking-tight text-primary">
              Also building
            </p>
            <h2 class="text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl">
              Systems engineering &amp; experiments.
            </h2>
          </div>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            <span>All repositories on GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <!-- M:N Scheduler in Zig Card (minimal Apple/editorial finish) -->
        <div class="apple-card rounded-[28px] bg-surface p-6 sm:p-10">
          <div class="grid items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-8">
              <div class="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-foreground ring-1 ring-black/[0.06]">
                <span class="h-1.5 w-1.5 rounded-full bg-foreground"></span>
                Systems Programming
              </div>

              <h3 class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                M:N Scheduler in Zig
              </h3>
              <p class="mt-1.5 text-base font-medium text-primary sm:text-lg">
                Go-style concurrency, built from scratch.
              </p>
              <p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                An M:N threading runtime where M green threads are multiplexed across N OS threads.
                Explores cooperative scheduling, work-stealing queues, and channel-based
                communication—bringing ergonomic concurrency primitives to Zig.
              </p>

              <div class="mt-6 flex flex-wrap gap-2">
                {#each ['Zig', 'Concurrency', 'Work Stealing', 'Green Threads', 'Channels'] as tag}
                  <span class="rounded-full bg-white px-3 py-1 text-xs font-medium text-foreground/80 ring-1 ring-black/[0.07]">
                    {tag}
                  </span>
                {/each}
              </div>
            </div>

            <div class="flex flex-col items-start lg:col-span-4 lg:items-end">
              <a
                href={ZIG_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-black/85"
              >
                <svg
                  class="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
                  />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 5: Minimal FAQ (great for visitors + Google search rich snippets) -->
    <section id="faq" class="scroll-mt-20 border-t border-border/80 py-16 sm:py-24">
      <div class="mx-auto max-w-3xl px-5 sm:px-8">
        <div class="mb-10 text-center">
          <p class="mb-2.5 text-sm font-semibold tracking-tight text-primary">FAQ</p>
          <h2 class="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Common questions.
          </h2>
        </div>

        <FaqAccordion items={faqs} idPrefix="home-faq" boxed={false} />
      </div>
    </section>

    <!-- Section 5b: Featured Guides & Free Tools -->
    <section id="guides" class="scroll-mt-20 border-t border-border/80 bg-surface/50 py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mb-10 flex flex-col justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p class="mb-2.5 text-sm font-semibold tracking-tight text-primary">
              Guides &amp; free tools
            </p>
            <h2 class="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
              Plan your wake-up window &amp; compare alternatives.
            </h2>
          </div>
          <a
            href="/guides"
            class="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary-hover"
          >
            <span>View all guides</span>
            <span aria-hidden="true">›</span>
          </a>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {#each featuredGuides as item}
            <a
              href={item.href}
              class="apple-card flex flex-col justify-between rounded-[28px] bg-white p-6"
            >
              <div>
                <span class="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {item.category}
                </span>
                <h3 class="mt-2 text-lg font-bold tracking-tight text-foreground">
                  {item.shortTitle}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <span class="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Open <span aria-hidden="true">›</span>
              </span>
            </a>
          {/each}
        </div>
      </div>
    </section>

    <!-- Section 6: Founder / Personal Note -->
    <section id="about" class="scroll-mt-20 border-t border-border/80 py-16 sm:py-24">
      <div class="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p class="mb-3 text-sm font-semibold tracking-tight text-primary">About</p>
        <h2 class="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
          Hi, I'm Monish.
        </h2>
        <p class="mt-5 text-base leading-relaxed text-muted-foreground sm:text-xl">
          Interested in building cool, useful software—from low-level concurrency runtimes in Zig to
          minimal Android apps that solve real everyday annoyances. I built Clock-It because setting
          30 morning alarms manually is ridiculous.
        </p>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-medium text-foreground transition hover:bg-surface"
          >
            GitHub
            <span class="text-muted-foreground" aria-hidden="true">↗</span>
          </a>
          <a
            href={playStoreUrl('about_cta')}
            target="_blank"
            rel="noopener noreferrer"
            onclick={() => trackPlayStoreClick('clock_it_landing', 'about_cta')}
            class="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-medium text-foreground transition hover:bg-surface"
          >
            Google Play
            <span class="text-muted-foreground" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 7: Final Minimal Apple-style Closing CTA -->
    <section class="pb-20 pt-4 sm:pb-24 sm:pt-6">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div
          class="flex flex-col items-center rounded-[32px] bg-surface px-6 py-14 text-center sm:rounded-[36px] sm:px-12 sm:py-20"
        >
          <img
            src="/clock-it-icon.png"
            alt="Repeat Alarm: Clock-It"
            class="mb-6 h-16 w-16 rounded-[16px] shadow-[0_16px_36px_-12px_rgba(17,17,20,0.3)] ring-1 ring-black/10 sm:h-20 sm:w-20 sm:rounded-[20px]"
            width="80"
            height="80"
          />
          <h2 class="text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl md:text-5xl">
            Set once. Wake up on time.
          </h2>
          <p class="mt-4 max-w-md text-base text-muted-foreground sm:text-lg">
            Download Repeat Alarm: Clock-It on Android—start free with repeating interval alarms,
            weekly schedules, and optional wake-up missions.
          </p>
          <PlayStoreButton
            campaign="clock_it_landing"
            content="closing_cta"
            className="mt-8"
          />
        </div>
      </div>
    </section>
  </main>

  <SiteFooter utmCampaign="clock_it_landing" />
</div>
