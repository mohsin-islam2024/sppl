import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { initials, toBengaliDigits } from '../../utils/format.js';

/**
 * Player row, used in squad lists and search results.
 *
 * Two details are shown that a generic sports site would omit, and both come from
 * the way this tournament is actually run:
 *
 *   - the printed jersey name, which often differs from the full name
 *   - the jersey size, including the kids sizes, because the team page doubles as
 *     the place where the kit order gets checked
 *
 * `jerseyConfirmed: false` is marked rather than hidden. On the organizer's sheet
 * those entries had no tick, so a card without a tick is honest about a detail that
 * is still provisional.
 */
export default function PlayerCard({ player, showTeam = false, team = null }) {
  const { t } = useTranslation();
  const accent = team?.themeColor || '#1e6fd9';

  return (
    <Link
      to={`/players/${player.id}`}
      className="card card-hover group relative flex items-center gap-3.5 overflow-hidden p-3.5 pl-4"
    >
      {/* A strip in the team's colour down the left edge. */}
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: accent }} />

      {player.photoUrl ? (
        <img
          src={player.photoUrl}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-full object-cover object-top"
          style={{ boxShadow: `0 0 0 2px ${accent}` }}
        />
      ) : (
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-base font-bold text-white"
          style={{ backgroundColor: accent }}
          aria-hidden="true"
        >
          {initials(player.jerseyName || player.fullName)}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h3 className="truncate text-sm font-bold text-content-primary transition group-hover:text-brand-dark dark:group-hover:text-brand-light">
            {player.jerseyName || player.fullName}
          </h3>
          {player.isCaptain && (
            <span className="badge bg-gold/20 text-gold-dark dark:text-gold-light" title={t('team.captain')}>
              C
            </span>
          )}
          {player.isViceCaptain && (
            <span
              className="badge bg-brand/15 text-brand-dark dark:text-brand-light"
              title={t('team.viceCaptain')}
            >
              VC
            </span>
          )}
        </div>

        {player.fullName && player.fullName !== player.jerseyName && (
          <p className="truncate text-2xs text-content-muted">{player.fullName}</p>
        )}

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-2xs text-content-muted">
          <span className="rounded-pill bg-surface-sunken px-2 py-0.5 font-medium text-content-secondary">
            {t(`player.${roleKey(player.role)}`)}
          </span>
          {showTeam && team && <span className="truncate">{team.name}</span>}
          {player.size && (
            <span className={player.isKidsSize ? 'text-gold-dark dark:text-gold-light' : undefined}>
              {player.isKidsSize
                ? t('team.kidsSize', { size: toBengaliDigits(player.size.replace('y', '')) })
                : player.size}
            </span>
          )}
        </div>
      </div>

      {/* The jersey number, large and quiet; it warms to gold on hover. */}
      <div className="flex shrink-0 flex-col items-end">
        <span className="tabular font-display text-2xl font-extrabold text-content-muted/40 transition group-hover:text-gold">
          #{toBengaliDigits(player.jerseyNo)}
        </span>
        {!player.jerseyConfirmed && (
          <span className="text-2xs text-content-muted" title={t('player.jerseyUnconfirmed')}>
            ?
          </span>
        )}
      </div>
    </Link>
  );
}

/** Map the stored role enum onto a translation key. */
function roleKey(role) {
  switch (role) {
    case 'BOWLER':
      return 'bowler';
    case 'ALL_ROUNDER':
      return 'allRounder';
    case 'WICKET_KEEPER':
      return 'wicketKeeper';
    default:
      return 'batter';
  }
}
