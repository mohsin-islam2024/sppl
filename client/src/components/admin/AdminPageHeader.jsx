import { useTranslation } from 'react-i18next';
import { useActiveSeason } from '../../hooks/useActiveSeason.js';
import SeasonSwitcher from '../season/SeasonSwitcher.jsx';
import { toBengaliDigits } from '../../utils/format.js';

/**
 * Header for every admin management page.
 *
 * Carries the action button on the right and the season switcher, because almost
 * every admin list is scoped to one season and the operator needs to see which one
 * they are editing before they change anything.
 */
export default function AdminPageHeader({ title, description, action = null, showSwitcher = true }) {
  const { t } = useTranslation();
  const { season, seasons } = useActiveSeason();

  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <span aria-hidden="true" className="h-7 w-1.5 rounded-pill bg-gold-sheen" />
          <h1 className="font-display text-xl font-extrabold text-content-primary sm:text-3xl">
            {title}
          </h1>
          {season && (
            <span className="badge bg-brand/15 text-brand-dark dark:text-brand-light">
              {season.shortName} {toBengaliDigits(season.seasonNo)} · {toBengaliDigits(season.year)}
            </span>
          )}
        </div>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-content-muted">{description}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {showSwitcher && seasons.length > 1 && <SeasonSwitcher />}
        {action}
      </div>
    </div>
  );
}
