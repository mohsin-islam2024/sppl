import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../../components/common/SEO.jsx';
import MatchCard from '../../components/cricket/MatchCard.jsx';
import PointsTable from '../../components/cricket/PointsTable.jsx';
import TeamCard from '../../components/cricket/TeamCard.jsx';
import SeasonSwitcher from '../../components/season/SeasonSwitcher.jsx';
import {
  MatchCardSkeleton,
  TableSkeleton,
  GridSkeleton,
  ErrorState,
} from '../../components/common/Skeleton.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import AnnouncementBanner from '../../components/common/AnnouncementBanner.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import logo from '/logos/sppl-logo.png';
import { useActiveSeason } from '../../hooks/useActiveSeason.js';
import { useSeasonSummary, useSeasonTeams, useSeasonRealtime } from '../../hooks/useSeason.js';
import { usePointsTable } from '../../hooks/usePointsTable.js';
import { usePublicLiveScore } from '../../hooks/useMatches.js';
import { formatCountdown, toBengaliDigits } from '../../utils/format.js';

/**
 * Home page.
 *
 * Two realtime subscriptions run here, and both are needed:
 *
 *   useSeasonRealtime  joins the SEASON room — standings and announcements
 *   usePublicLiveScore joins the MATCH room — the ball-by-ball score
 *
 * The socket server broadcasts deliveries to a match room, so a page that only
 * joined the season room never saw the score change and had to be reloaded. That
 * is the bug these two hooks together fix.
 *
 * The hero's team-and-match line renders only when the season has entrants: a fixed
 * "4 teams, 6 matches" under a season with nobody entered is simply false.
 */
export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('bn') ? 'bn' : 'en';

  const {
    season,
    identifier,
    isLoading: seasonLoading,
    error: seasonError,
    hasSchedule,
    isArchived,
  } = useActiveSeason();

  const summaryQuery = useSeasonSummary(identifier);
  const pointsQuery = usePointsTable({ season: identifier, seasonId: season?.id });
  const teamsQuery = useSeasonTeams(identifier);

  const summary = summaryQuery.data;
  const standings = pointsQuery.data?.table ?? [];

  // Season room: standings, announcements, season-level changes.
  useSeasonRealtime(season?.id);

  // Match room: the live score itself. The id only exists once the summary lands.
  usePublicLiveScore(summary?.liveMatch?.id);

  const isLoading = seasonLoading || summaryQuery.isLoading;

  if (seasonError || summaryQuery.isError) {
    return (
      <>
        <SEO title={t('common.appName')} path="/" />
        <div className="container-page py-16">
          <ErrorState
            message={summaryQuery.error?.message}
            onRetry={() => summaryQuery.refetch()}
          />
        </div>
      </>
    );
  }

  const countdown = hasSchedule ? formatCountdown(season?.startDate, lang) : null;

  return (
    <>
      <SEO
        title={
          season
            ? `${season.shortName} ${toBengaliDigits(season.seasonNo)} · ${toBengaliDigits(season.year)}`
            : t('common.appName')
        }
        description={t('home.heroSubtitle')}
        path="/"
      />

      {/* Notices from the organisers, above everything else. Renders nothing when there are none. */}
      <AnnouncementBanner season={identifier} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-surface-border bg-surface-sunken/30">
        {/* Decorative light only: soft colour pools and a faint pitch grid. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
          <div className="absolute -bottom-36 left-1/4 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
          <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
            <defs>
              <pattern id="hero-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0V44" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" className="text-content-primary" />
          </svg>
        </div>

        <div className="container-page relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="animate-slide-up">
            <p className="eyebrow">
              {season
                ? `${season.shortName} · ${t('common.seasonShort', { number: toBengaliDigits(season.seasonNo) })} · ${toBengaliDigits(season.year)}`
                : t('home.heroEyebrow')}
            </p>

            <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-content-primary sm:text-6xl">
              {season
                ? `${t('home.welcomeTo')} ${season.shortName} ${t('common.seasonShort', {
                    number: toBengaliDigits(season.seasonNo),
                  })}`
                : t('home.heroTitle')}
            </h1>

            <p className="mt-5 max-w-2xl text-base text-content-secondary sm:text-lg">
              {t('home.heroSubtitle')}
            </p>

            {/* Team and match counts, read from the season rather than hard-coded. */}
            {summary?.stats?.teams > 0 && (
              <p className="mt-3 text-sm font-semibold text-brand-dark dark:text-brand-light">
                {t('home.teamsLineDynamic', {
                  teams: toBengaliDigits(summary.stats.teams),
                  matches: toBengaliDigits(summary.stats.matches),
                })}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/fixtures${identifier ? `?season=${identifier}` : ''}`}
                className="btn-primary"
              >
                {t('home.viewFixtures')}
              </Link>
              <Link
                to={`/points-table${identifier ? `?season=${identifier}` : ''}`}
                className="btn-ghost"
              >
                {t('home.viewPointsTable')}
              </Link>
            </div>

            <div className="mt-6">
              <SeasonSwitcher />
            </div>

            {countdown && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-pill border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-bold text-gold-dark shadow-gold dark:text-gold-light">
                <span aria-hidden="true">🏏</span>
                {countdown}
              </p>
            )}

            {!isLoading && summary?.stats && (
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                <StatCard label={t('home.statTeams')} value={summary.stats.teams} />
                <StatCard label={t('home.statPlayers')} value={summary.stats.players} />
                <StatCard label={t('home.statMatches')} value={summary.stats.matches} />
              </dl>
            )}
          </div>

          {/* The tournament crest, floated over two thin rings. Large screens only. */}
          <div className="relative hidden items-center justify-center lg:flex" aria-hidden="true">
            <div className="absolute h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
            <div className="absolute h-80 w-80 rounded-full border border-gold/25" />
            <div className="absolute h-[26rem] w-[26rem] rounded-full border border-brand/15" />
            <img
              src={logo}
              alt=""
              width={256}
              height={256}
              className="relative h-64 w-64 animate-float object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <div className="container-page space-y-12 py-12">
        {/* Live match first — nothing else matters while a match is being played. */}
        {summary?.liveMatch && (
          <Reveal as="section" aria-labelledby="live-heading">
            <h2 id="live-heading" className="section-title mb-4">
              <span className="live-dot mr-2.5 align-middle" aria-hidden="true" />
              {t('home.liveNow')}
            </h2>
            <div className="rounded-card shadow-glow-live">
              <MatchCard match={summary.liveMatch} showStage />
            </div>
          </Reveal>
        )}

        {/* Finished season: what happened leads the page. */}
        {isArchived && (
          <>
            {summary?.latestResult && (
              <Reveal as="section" aria-labelledby="latest-heading">
                <h2
                  id="latest-heading"
                  className="section-title mb-4"
                >
                  {t('home.latestResult')}
                </h2>
                <MatchCard match={summary.latestResult} showStage />
              </Reveal>
            )}

            <Reveal as="section" aria-labelledby="standings-heading">
              <div className="mb-4 flex items-center justify-between">
                <h2
                  id="standings-heading"
                  className="section-title"
                >
                  {t('home.finalStandings')}
                </h2>
                <Link
                  to={`/points-table?season=${identifier}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark transition hover:gap-2 dark:text-brand-light"
                >
                  {t('common.viewAll')}
                </Link>
              </div>
              {pointsQuery.isLoading ? (
                <TableSkeleton rows={4} columns={7} />
              ) : standings.length ? (
                <PointsTable table={standings} highlightTop={2} />
              ) : (
                <EmptyState variant="noResults" />
              )}
            </Reveal>
          </>
        )}

        {/* Upcoming season: what is next, and an honest note when no date exists. */}
        {!isArchived && (
          <Reveal as="section" aria-labelledby="next-heading">
            <h2 id="next-heading" className="section-title mb-4">
              {t('home.nextMatch')}
            </h2>

            {summaryQuery.isLoading ? (
              <MatchCardSkeleton />
            ) : summary?.nextMatch ? (
              <MatchCard match={summary.nextMatch} showStage />
            ) : (
              <EmptyState variant="noDates" />
            )}
          </Reveal>
        )}

        {/* Teams */}
        <Reveal as="section" aria-labelledby="teams-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="teams-heading" className="section-title">
              {t('nav.teams')}
            </h2>
            <Link
              to={`/teams${identifier ? `?season=${identifier}` : ''}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark transition hover:gap-2 dark:text-brand-light"
            >
              {t('common.viewAll')}
            </Link>
          </div>

          {teamsQuery.isLoading ? (
            <GridSkeleton count={4} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" />
          ) : teamsQuery.data?.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {teamsQuery.data.map((team) => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          ) : (
            <EmptyState variant="noTeams" />
          )}
        </Reveal>

        {/* Standings shortcut for the upcoming season. */}
        {!isArchived && (
          <Reveal as="section" aria-labelledby="table-heading">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="table-heading" className="section-title">
                {t('home.pointsTable')}
              </h2>
              <Link
                to={`/points-table${identifier ? `?season=${identifier}` : ''}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark transition hover:gap-2 dark:text-brand-light"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            {pointsQuery.isLoading ? (
              <TableSkeleton rows={4} columns={7} />
            ) : standings.length && pointsQuery.data?.progress?.hasPlayedAny ? (
              <PointsTable table={standings} highlightTop={2} />
            ) : (
              <EmptyState variant="notStarted" />
            )}
          </Reveal>
        )}
      </div>
    </>
  );
}

/** A single statistic tile in the hero. */
function StatCard({ label, value }) {
  return (
    <div className="card relative overflow-hidden p-4">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-hairline-gold"
      />
      <dt className="text-2xs font-semibold uppercase tracking-widest text-content-muted">
        {label}
      </dt>
      <dd className="tabular mt-1 font-display text-3xl font-extrabold text-gradient-gold">
        {toBengaliDigits(value ?? 0)}
      </dd>
    </div>
  );
}
