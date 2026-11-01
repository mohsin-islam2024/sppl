import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { toBengaliDigits } from '../../utils/format.js';

/**
 * Team card for the teams grid.
 *
 * The crest sits on a light plate over a panel tinted with the team's own colour, so
 * the four teams are distinguishable before the name is read. The plate is light on
 * purpose: one crest was supplied as a grey JPG and another has dark lettering, and a
 * single light disc is the one surface that suits all of them.
 */
export default function TeamCard({ team }) {
  const { t } = useTranslation();
  const accent = team.themeColor || '#1e6fd9';

  return (
    <Link to={`/teams/${team.slug}`} className="card card-hover group flex flex-col overflow-hidden">
      <div
        className="relative flex h-40 items-center justify-center bg-surface-sunken"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 115%, ${accent}55, transparent 70%)`,
        }}
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: accent }} />

        {team.logoUrl ? (
          <span className="logo-plate relative flex h-28 w-28 items-center justify-center rounded-full p-3 shadow-raised transition duration-300 group-hover:scale-105">
            <img
              src={team.logoUrl}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </span>
        ) : (
          <span
            className="relative flex h-24 w-24 items-center justify-center rounded-full text-base font-bold text-white shadow-raised"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          >
            {team.shortName?.slice(0, 3) ?? '—'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-display text-lg font-extrabold text-content-primary transition group-hover:text-brand-dark dark:group-hover:text-brand-light">
          {team.name}
        </h2>
        <p className="mt-0.5 text-2xs uppercase tracking-widest text-content-muted">
          {team.shortName}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 text-xs">
          <span className="rounded-pill bg-surface-sunken px-2.5 py-1 font-medium text-content-secondary">
            {t('team.squadCount', { count: toBengaliDigits(team.squadSize ?? 0) })}
          </span>
          <span className="font-semibold text-brand-dark transition group-hover:translate-x-0.5 dark:text-brand-light">
            {t('common.viewAll')} →
          </span>
        </div>
      </div>
    </Link>
  );
}
