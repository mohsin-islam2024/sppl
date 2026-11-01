import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import SEO from '../../components/common/SEO.jsx';
import PageHeader from '../../components/layout/PageHeader.jsx';
import PlayerCard from '../../components/cricket/PlayerCard.jsx';
import MatchCard from '../../components/cricket/MatchCard.jsx';
import PointsTable from '../../components/cricket/PointsTable.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { ErrorState } from '../../components/common/Skeleton.jsx';
import teamService from '../../services/teamService.js';
import { toBengaliDigits } from '../../utils/format.js';

/**
 * Team page.
 *
 * The squad is grouped rather than shown as one flat list. The rules say nine
 * players take the field, and the jersey sheet lists more names than that — so a
 * single list of seventeen would quietly contradict the rules. Captain and
 * vice-captain are marked where the sheet names them.
 */
export default function TeamDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['team', slug],
    queryFn: () => teamService.get(slug),
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="container-page py-16">
        <div className="card p-6">
          <div className="h-8 w-48 animate-pulse rounded bg-surface-sunken" />
          <div className="mt-4 h-4 w-64 animate-pulse rounded bg-surface-sunken" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error?.message} onRetry={refetch} />
      </div>
    );
  }

  const { team, squad = [], standing, matches = [] } = data ?? {};

  const captain = squad.find((player) => player.isCaptain);
  const viceCaptain = squad.find((player) => player.isViceCaptain);
  const completed = matches.filter((match) => match.status === 'COMPLETED');
  const upcoming = matches.filter((match) => match.status !== 'COMPLETED');

  return (
    <>
      <SEO
        title={team?.name ?? t('nav.teams')}
        description={t('team.seoDescription', { team: team?.name ?? '' })}
        path={`/teams/${slug}`}
        structuredData={
          team
            ? {
                '@context': 'https://schema.org',
                '@type': 'SportsTeam',
                name: team.name,
                sport: 'Cricket',
                logo: team.logoUrl || undefined,
              }
            : null
        }
      />

      <PageHeader
        title={team?.name ?? slug}
        subtitle={
          team?.season
            ? `${team.season.shortName} ${toBengaliDigits(team.season.seasonNo)} · ${toBengaliDigits(team.season.year)}`
            : undefined
        }
        breadcrumb={[{ label: t('nav.teams'), to: '/teams' }, { label: team?.name ?? slug }]}
      />

      <div className="container-page space-y-10 py-8">
        <section className="card relative flex flex-wrap items-center gap-6 overflow-hidden p-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div
              className="absolute -left-12 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
              style={{ backgroundColor: team?.themeColor || '#1e6fd9' }}
            />
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{ backgroundColor: team?.themeColor || '#1e6fd9' }}
            />
          </div>

          {team?.logoUrl && (
            <span className="logo-plate relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full p-3 shadow-raised">
              <img
                src={team.logoUrl}
                alt={team.name}
                width={96}
                height={96}
                className="h-full w-full object-contain"
              />
            </span>
          )}

          <dl className="relative flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="text-2xs font-semibold uppercase tracking-widest text-content-muted">
                {t('team.squad')}
              </dt>
              <dd className="tabular font-display text-2xl font-extrabold text-content-primary">
                {toBengaliDigits(squad.length)}
              </dd>
            </div>

            {captain && (
              <div>
                <dt className="text-2xs font-semibold uppercase tracking-widest text-content-muted">
                  {t('team.captain')}
                </dt>
                <dd className="text-base font-semibold text-content-primary">
                  {captain.jerseyName || captain.fullName}
                </dd>
              </div>
            )}

            {viceCaptain && (
              <div>
                <dt className="text-2xs font-semibold uppercase tracking-widest text-content-muted">
                  {t('team.viceCaptain')}
                </dt>
                <dd className="text-base font-semibold text-content-primary">
                  {viceCaptain.jerseyName || viceCaptain.fullName}
                </dd>
              </div>
            )}

            {standing && (
              <div>
                <dt className="text-2xs font-semibold uppercase tracking-widest text-content-muted">
                  {t('team.points')}
                </dt>
                <dd className="tabular font-display text-2xl font-extrabold text-gradient-gold">
                  {toBengaliDigits(standing.points)}
                </dd>
              </div>
            )}
          </dl>
        </section>

        <section aria-labelledby="squad-heading">
          <h2 id="squad-heading" className="section-title mb-4">
            {t('team.squad')}
          </h2>

          {squad.length ? (
            <>
              <p className="mb-4 text-sm text-content-muted">
                {t('team.squadNote', { count: toBengaliDigits(squad.length) })}
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {squad.map((player) => (
                  <PlayerCard
                    key={player.id}
                    player={player}
                    team={{ themeColor: team?.themeColor }}
                  />
                ))}
              </div>
            </>
          ) : (
            <EmptyState variant="noTeams" />
          )}
        </section>

        {standing && (
          <section aria-labelledby="standing-heading">
            <h2
              id="standing-heading"
              className="section-title mb-4"
            >
              {t('team.standingRow')}
            </h2>
            <PointsTable table={[{ ...standing, position: 1 }]} compact />
            <p className="mt-2 text-2xs text-content-muted">{t('team.standingNote')}</p>
          </section>
        )}

        {completed.length > 0 && (
          <section aria-labelledby="results-heading">
            <h2
              id="results-heading"
              className="section-title mb-4"
            >
              {t('nav.results')}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {completed.map((match) => (
                <MatchCard key={match.id} match={match} showStage />
              ))}
            </div>
          </section>
        )}

        {upcoming.length > 0 && (
          <section aria-labelledby="upcoming-heading">
            <h2
              id="upcoming-heading"
              className="section-title mb-4"
            >
              {t('nav.fixtures')}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((match) => (
                <MatchCard key={match.id} match={match} showStage />
              ))}
            </div>
          </section>
        )}

        <div className="text-center">
          <Link to="/teams" className="text-sm font-semibold text-brand-dark hover:underline dark:text-brand-light">
            ← {t('nav.teams')}
          </Link>
        </div>
      </div>
    </>
  );
}
