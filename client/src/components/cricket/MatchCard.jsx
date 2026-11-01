import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import MatchStatusBadge from './MatchStatusBadge.jsx';
import { formatDate, formatOvers, toBengaliDigits } from '../../utils/format.js';

/**
 * One fixture or result, as a scoreboard card.
 *
 * Used by the fixtures page, the results page, the home page and a team page — so
 * it has to serve a match that has not started, one in progress and one that is
 * over. The shape is the same in all three cases and only the middle row changes.
 */
export default function MatchCard({ match, showStage = false }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('bn') ? 'bn' : 'en';

  if (!match) return null;

  const isCompleted = match.status === 'COMPLETED';
  const isLive = match.status === 'LIVE';
  const firstInnings = match.innings?.[0];
  const secondInnings = match.innings?.[1];

  // A result without a winner (a tie, an abandoned match) must not crown anybody.
  const winnerId = match.result?.winnerTeamId;
  const teamAWon = Boolean(winnerId) && winnerId === match.teamA?.id;
  const teamBWon = Boolean(winnerId) && winnerId === match.teamB?.id;

  return (
    <article
      className={`card card-hover overflow-hidden ${isLive ? 'border-live/40' : ''}`}
    >
      {/* A thin red-to-gold line marks a match that is being played right now. */}
      {isLive && <div aria-hidden="true" className="h-0.5 bg-gradient-to-r from-live via-gold to-live" />}

      <div className="flex items-center justify-between gap-3 border-b border-surface-border bg-surface-sunken/40 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-xs font-semibold text-content-muted">
            {t('match.matchNo', { number: toBengaliDigits(match.matchNo) })}
          </span>
          {showStage && match.stage !== 'LEAGUE' && (
            <span className="badge bg-gold/15 text-gold-dark dark:text-gold-light">
              {match.stage.replace('_', ' ')}
            </span>
          )}
        </div>
        <MatchStatusBadge status={match.status} />
      </div>

      <div className="space-y-1.5 px-4 py-4">
        <TeamRow
          team={match.teamA}
          innings={firstInnings}
          isWinner={teamAWon}
          isDimmed={isCompleted && teamBWon}
        />
        <TeamRow
          team={match.teamB}
          innings={secondInnings}
          isWinner={teamBWon}
          isDimmed={isCompleted && teamAWon}
        />
      </div>

      <div className="border-t border-surface-border px-4 py-3">
        {isCompleted && match.result && (
          <p className="text-sm font-semibold text-gold-dark dark:text-gold-light">
            {(lang === 'bn' ? match.result.textBn : match.result.textEn) ||
              match.result.margin ||
              t('match.completed')}
          </p>
        )}

        {isLive && (
          <p className="text-sm text-content-secondary">
            {secondInnings && match.target
              ? t('match.chasingLine', {
                  runs: toBengaliDigits(secondInnings.runs),
                  wickets: toBengaliDigits(secondInnings.wickets),
                  overs: toBengaliDigits(formatOvers(secondInnings.balls)),
                  target: toBengaliDigits(match.target),
                })
              : t('match.inProgress')}
          </p>
        )}

        {!isCompleted && !isLive && (
          <p className="text-sm text-content-secondary">
            {formatDate(match.startAt, lang, { withYear: false, withTime: true })}
          </p>
        )}

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          {(match.venue || match.oversPerInnings) && (
            <span className="text-xs text-content-muted">
              {[
                match.venue,
                match.oversPerInnings
                  ? t('match.oversFormat', { count: toBengaliDigits(match.oversPerInnings) })
                  : '',
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
          )}
          <Link
            to={`/matches/${match.id}`}
            className={`inline-flex items-center gap-1 rounded-pill px-3 py-1 text-xs font-semibold transition ${
              isLive
                ? 'bg-live text-white hover:brightness-110'
                : 'bg-brand/10 text-brand-dark hover:bg-brand/20 dark:text-brand-light'
            }`}
          >
            {isLive ? t('match.watchLive') : t('match.viewMatch')}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * One team's line.
 *
 * When a side has not batted the row shows the team only — an empty "0/0 (0.0)"
 * would read as a collapse rather than "has not batted yet".
 */
function TeamRow({ team, innings, isWinner, isDimmed }) {
  if (!team) return null;

  const hasBatted = innings && (innings.balls > 0 || (innings.runs ?? 0) > 0);

  return (
    <div
      className={`-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition ${
        isWinner ? 'bg-gold/10' : ''
      } ${isDimmed ? 'opacity-70' : ''}`}
    >
      {team.logoUrl ? (
        <img
          src={team.logoUrl}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          className="logo-plate h-10 w-10 shrink-0 rounded-full object-contain p-1"
        />
      ) : (
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xs font-bold text-white ring-1 ring-white/10"
          style={{ backgroundColor: team.themeColor || '#1e6fd9' }}
          aria-hidden="true"
        >
          {team.shortName?.slice(0, 3) ?? '—'}
        </span>
      )}

      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link
          to={`/teams/${team.slug}`}
          className={`truncate text-base ${
            isWinner ? 'font-bold text-content-primary' : 'font-medium text-content-secondary'
          } hover:text-brand-light`}
        >
          {team.name}
        </Link>
        {isWinner && (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold shadow-gold"
          />
        )}
      </div>

      {hasBatted && (
        <div className="tabular shrink-0 text-right">
          <span className="font-display text-xl font-extrabold text-content-primary">
            {toBengaliDigits(innings.runs)}/{toBengaliDigits(innings.wickets)}
          </span>
          <span className="ml-1.5 text-xs text-content-muted">
            ({toBengaliDigits(formatOvers(innings.balls))})
          </span>
        </div>
      )}
    </div>
  );
}
