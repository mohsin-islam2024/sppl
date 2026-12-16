


import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toBengaliDigits } from '../../utils/format.js';

export default function PointsTable({ table = [], compact = false, highlightTop = 0 }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language?.startsWith('bn');

  if (!table.length) {
    return (
      <div className="card p-6 text-center text-sm text-content-muted">{t('table.noTeamsYet')}</div>
    );
  }

  const isQualifying = (position) => highlightTop > 0 && position <= highlightTop;

  return (
    <div className="card overflow-hidden">
      <div className="w-full">
        <table className="data-table w-full table-fixed text-xs sm:table-auto sm:text-sm">
          <caption className="sr-only">{t('table.caption')}</caption>
          <thead>
            <tr className="text-[11px] sm:text-xs">
              <th scope="col" className="w-[8%] !px-1 !text-center sm:w-10 sm:!px-3">
                #
              </th>
              <th scope="col" className={`${compact ? 'w-[42%]' : 'w-[27%]'} !px-1 !text-left sm:w-auto sm:!px-3`}>
                {t('table.team')}
              </th>
              <th scope="col" className="w-[7%] !px-0.5 !text-center sm:w-auto sm:!px-3">
                <span className="sm:hidden">{isBn ? 'ম্যা' : 'M'}</span>
                <span className="hidden sm:inline">{t('team.matches')}</span>
              </th>
              {!compact && (
                <>
                  <th scope="col" className="w-[7%] !px-0.5 !text-center sm:w-auto sm:!px-3">
                    <span className="sm:hidden">{isBn ? 'জ' : 'W'}</span>
                    <span className="hidden sm:inline">{t('team.won')}</span>
                  </th>
                  <th scope="col" className="w-[7%] !px-0.5 !text-center sm:w-auto sm:!px-3">
                    <span className="sm:hidden">{isBn ? 'হা' : 'L'}</span>
                    <span className="hidden sm:inline">{t('team.lost')}</span>
                  </th>
                  <th scope="col" className="w-[7%] !px-0.5 !text-center sm:w-auto sm:!px-3">
                    <span className="sm:hidden">{isBn ? 'ড্র' : 'T'}</span>
                    <span className="hidden sm:inline">{t('team.tied')}</span>
                  </th>
                </>
              )}
              <th scope="col" className="w-[11%] !px-0.5 !text-center font-bold sm:w-auto sm:!px-3">
                <span className="sm:hidden">{isBn ? 'প' : 'PTS'}</span>
                <span className="hidden sm:inline">{t('team.points')}</span>
              </th>
              <th scope="col" className="w-[15%] !px-1.5 !text-right sm:w-auto sm:!px-3">
                {t('team.nrr')}
              </th>
              {!compact && (
                <th scope="col" className="hidden !px-2 !text-center sm:table-cell sm:!px-3">
                  {t('team.form')}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {table.map((row) => (
              <tr
                key={row.teamId}
                className={isQualifying(row.position) ? 'bg-gold/[0.06]' : undefined}
              >
                <td
                  className={`!px-1 !text-center sm:!px-3 ${
                    isQualifying(row.position) ? 'border-l-[3px] border-l-gold' : ''
                  }`}
                >
                  <span
                    className={
                      isQualifying(row.position)
                        ? row.position === 1
                          ? 'inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold-sheen text-[10px] font-bold leading-none text-navy-900 shadow-gold sm:h-6 sm:w-6 sm:text-2xs'
                          : 'inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 text-[10px] font-bold leading-none text-gold-dark dark:text-gold-light sm:h-6 sm:w-6 sm:text-2xs'
                        : 'text-[11px] font-semibold text-content-muted sm:text-xs'
                    }
                  >
                    {toBengaliDigits(row.position)}
                  </span>
                </td>

                <td className="!px-1 sm:!px-3">
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    {row.team?.logoUrl ? (
                      <img
                        src={row.team.logoUrl}
                        alt=""
                        width={32}
                        height={32}
                        loading="lazy"
                        className="logo-plate h-6 w-6 shrink-0 rounded-full object-contain p-0.5 sm:h-8 sm:w-8"
                      />
                    ) : (
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white sm:h-8 sm:w-8 sm:text-2xs"
                        style={{ backgroundColor: row.team?.themeColor || '#1e6fd9' }}
                        aria-hidden="true"
                      >
                        {row.team?.shortName?.slice(0, 3) ?? '—'}
                      </span>
                    )}
                    <Link
                      to={`/teams/${row.team?.slug ?? ''}`}
                      className="truncate font-semibold text-content-primary hover:text-brand-dark dark:hover:text-brand-light"
                    >
                      <span className="sm:hidden">{row.team?.shortName ?? row.team?.name ?? t('table.unknownTeam')}</span>
                      <span className="hidden sm:inline">{row.team?.name ?? t('table.unknownTeam')}</span>
                    </Link>
                  </div>
                </td>

                <td className="tabular !px-0.5 !text-center sm:!px-3">{toBengaliDigits(row.played)}</td>

                {!compact && (
                  <>
                    <td className="tabular !px-0.5 !text-center sm:!px-3">{toBengaliDigits(row.won)}</td>
                    <td className="tabular !px-0.5 !text-center sm:!px-3">{toBengaliDigits(row.lost)}</td>
                    <td className="tabular !px-0.5 !text-center sm:!px-3">{toBengaliDigits(row.tied)}</td>
                  </>
                )}

                <td className="tabular !px-0.5 !text-center sm:!px-3">
                  <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-pill bg-brand/15 px-1.5 text-xs font-extrabold leading-none text-content-primary sm:h-7 sm:min-w-[2rem] sm:px-2.5 sm:text-sm">
                    {toBengaliDigits(row.points)}
                  </span>
                </td>

                <td className="tabular !px-1.5 !text-right text-[11px] sm:!px-3 sm:text-sm">
                  <NrrValue value={row.nrr} />
                </td>

                {!compact && (
                  <td className="hidden !px-2 !text-center sm:table-cell sm:!px-3">
                    <FormStrip form={row.recentForm} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {highlightTop > 0 && (
        <p className="border-t border-surface-border px-3 py-2 text-[11px] text-content-muted sm:px-4 sm:py-2.5 sm:text-2xs">
          {t('table.qualifyingNote', { count: toBengaliDigits(highlightTop) })}
        </p>
      )}
    </div>
  );
}

/** NRR with its sign, coloured only when it is meaningfully different from zero. */
function NrrValue({ value }) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return <span className="text-content-muted">—</span>;

  const fixed = numeric.toFixed(3);
  const signed = numeric > 0 ? `+${fixed}` : fixed;

  const tone = numeric > 0.001 ? 'text-win' : numeric < -0.001 ? 'text-live' : 'text-content-muted';

  return <span className={tone}>{toBengaliDigits(signed)}</span>;
}

/**
  Recent results as coloured chips: W, L, T, NR.
 */
function FormStrip({ form = [] }) {
  const { t } = useTranslation();

  if (!form.length) return <span className="text-xs text-content-muted">—</span>;

  const config = {
    W: { className: 'bg-win/20 text-win', label: t('table.formWin') },
    L: { className: 'bg-live/20 text-live', label: t('table.formLoss') },
    T: { className: 'bg-brand/20 text-brand-dark dark:text-brand-light', label: t('table.formTie') },
    NR: { className: 'bg-content-muted/20 text-content-muted', label: t('table.formNoResult') },
  };

  return (
    <div className="flex justify-center gap-1">
      {form.map((entry, index) => {
        const style = config[entry] ?? config.NR;
        return (
          <span
            key={`${entry}-${index}`}
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-2xs font-bold leading-none ${style.className}`}
          >
            <span aria-hidden="true">{entry}</span>
            <span className="sr-only">{style.label}</span>
          </span>
        );
      })}
    </div>
  );
}
