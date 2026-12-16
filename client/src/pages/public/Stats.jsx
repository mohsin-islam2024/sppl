

import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO.jsx';
import PageHeader from '../../components/layout/PageHeader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { TableSkeleton, ErrorState } from '../../components/common/Skeleton.jsx';
import { useActiveSeason } from '../../hooks/useActiveSeason.js';
import { useSeasonStats } from '../../hooks/useContent.js';
import { toBengaliDigits, formatRate, initials } from '../../utils/format.js';

/**
 * Season statistics page.
 */
export default function Stats() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language?.startsWith('bn');

  const { season, identifier, isLoading: seasonLoading } = useActiveSeason();
  const { data, isLoading, isError, error, refetch } = useSeasonStats({ season: identifier });

  const boards = [
    {
      key: 'mostRuns',
      title: t('stats.mostRuns'),
      valueLabel: t('player.runs'),
      shortValueLabel: isBn ? 'রান' : 'R',
      valueKey: 'runs',
      columns: [
        { key: 'matches', label: t('player.matches'), shortLabel: isBn ? 'ম্যা' : 'M' },
        { key: 'ballsFaced', label: t('player.balls'), shortLabel: isBn ? 'বল' : 'B' },
        { key: 'strikeRate', label: t('player.strikeRate'), shortLabel: 'SR', rate: true },
      ],
    },
    {
      key: 'mostWickets',
      title: t('stats.mostWickets'),
      valueLabel: t('player.wickets'),
      shortValueLabel: isBn ? 'উই' : 'W',
      valueKey: 'wickets',
      columns: [
        { key: 'matches', label: t('player.matches'), shortLabel: isBn ? 'ম্যা' : 'M' },
        { key: 'overs', label: t('player.overs'), shortLabel: isBn ? 'ওভা' : 'O' },
        { key: 'economy', label: t('player.economy'), shortLabel: 'ECON', rate: true },
      ],
    },
    {
      key: 'bestStrikeRate',
      title: t('stats.bestStrikeRate'),
      valueLabel: t('player.strikeRate'),
      shortValueLabel: 'SR',
      valueKey: 'strikeRate',
      rateValue: true,
      columns: [
        { key: 'runs', label: t('player.runs'), shortLabel: isBn ? 'রান' : 'R' },
        { key: 'ballsFaced', label: t('player.balls'), shortLabel: isBn ? 'বল' : 'B' },
      ],
    },
    {
      key: 'bestEconomy',
      title: t('stats.bestEconomy'),
      valueLabel: t('player.economy'),
      shortValueLabel: 'ECON',
      valueKey: 'economy',
      rateValue: true,
      columns: [
        { key: 'wickets', label: t('player.wickets'), shortLabel: isBn ? 'উই' : 'W' },
        { key: 'overs', label: t('player.overs'), shortLabel: isBn ? 'ওভা' : 'O' },
        { key: 'runsConceded', label: t('player.runsConceded'), shortLabel: isBn ? 'রান' : 'R' },
      ],
    },
    {
      key: 'bestFielding',
      title: t('stats.bestFielding'),
      valueLabel: t('stats.dismissals'),
      shortValueLabel: isBn ? 'মোট' : 'TOT',
      valueKey: 'total',
      columns: [
        { key: 'catches', label: t('player.catches'), shortLabel: isBn ? 'ক্যাচ' : 'CT' },
        { key: 'runOuts', label: t('player.runOuts'), shortLabel: isBn ? 'রা.আ' : 'RO' },
        { key: 'stumpings', label: t('player.stumpings'), shortLabel: isBn ? 'স্টা' : 'ST' },
      ],
    },
    {
      key: 'mostAwards',
      title: t('stats.mostAwards'),
      valueLabel: t('player.playerOfMatch'),
      shortValueLabel: 'POTM',
      valueKey: 'playerOfMatchAwards',
      columns: [{ key: 'matches', label: t('player.matches'), shortLabel: isBn ? 'ম্যা' : 'M' }],
    },
  ];

  const hasAnyData = boards.some((board) => (data?.[board.key] ?? []).length > 0);

  return (
    <>
      <SEO title={t('nav.stats')} description={t('stats.seoDescription')} path="/stats" />

      <PageHeader
        title={t('nav.stats')}
        subtitle={
          season
            ? t('stats.subtitle', { season: `${season.shortName} ${toBengaliDigits(season.seasonNo)}` })
            : undefined
        }
      />

      <div className="container-page py-8">
        {isLoading || seasonLoading ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {[0, 1].map((index) => (
              <TableSkeleton key={index} rows={6} columns={5} />
            ))}
          </div>
        ) : isError ? (
          <ErrorState message={error?.message} onRetry={refetch} />
        ) : !hasAnyData ? (
          <EmptyState variant={season?.status === 'COMPLETED' ? 'noResults' : 'notStarted'} />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {boards.map((board) => {
              const rows = data?.[board.key] ?? [];
              if (!rows.length) return null;

              return <LeaderboardTable key={board.key} {...board} rows={rows} />;
            })}
          </div>
        )}
      </div>
    </>
  );
}

/** One leaderboard. */
function LeaderboardTable({ title, valueLabel, shortValueLabel, valueKey, rateValue, rows, columns }) {
  const { t } = useTranslation();

  // কলাম সংখ্যার ওপর ভিত্তি করে মোবাইলে কলামের প্রস্থ ঠিক করা হয়েছে
  const statColWidth = columns.length >= 3 ? 'w-[11%]' : columns.length === 2 ? 'w-[14%]' : 'w-[18%]';
  const mainValWidth = columns.length >= 3 ? 'w-[13%]' : columns.length === 2 ? 'w-[16%]' : 'w-[20%]';

  return (
    <section className="card overflow-hidden">
      <h2 className="border-b border-surface-border px-3 py-2.5 font-display text-sm font-bold text-content-primary sm:px-4 sm:py-3">
        {title}
      </h2>

      <div className="w-full">
        <table className="data-table w-full table-fixed text-xs sm:table-auto sm:text-sm">
          <thead>
            <tr className="text-[10px] sm:text-xs">
              <th scope="col" className="w-[8%] !px-1 !text-center sm:w-10 sm:!px-3">
                #
              </th>
              <th scope="col" className="!px-1 !text-left sm:!px-3">
                {t('table.player')}
              </th>
              <th scope="col" className={`${mainValWidth} !px-0.5 !text-center font-bold sm:w-auto sm:!px-3`}>
                <span className="sm:hidden">{shortValueLabel}</span>
                <span className="hidden sm:inline">{valueLabel}</span>
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`${statColWidth} !px-0.5 !text-center sm:w-auto sm:!px-3`}
                >
                  <span className="sm:hidden">{column.shortLabel}</span>
                  <span className="hidden sm:inline">{column.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.playerId ?? index}>
                <td className="!px-1 !text-center text-[11px] font-semibold text-content-muted sm:!px-3 sm:text-xs">
                  {toBengaliDigits(index + 1)}
                </td>

                <td className="!px-1 sm:!px-3">
                  <PlayerCell row={row} />
                </td>

                <td className="tabular !px-0.5 !text-center font-extrabold text-content-primary sm:!px-3">
                  {formatCell(row[valueKey], rateValue ?? false)}
                </td>

                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="tabular !px-0.5 !text-center text-content-secondary sm:!px-3"
                  >
                    {formatCell(row[column.key], column.rate ?? false)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/**
 * The player column: team crest, the player's name, and the team beneath it.
 */
function PlayerCell({ row }) {
  const { t } = useTranslation();
  const name = row.playerName || row.fullName || t('stats.playerLink');
  const teamName = row.team?.name ?? '';
  const shortName = row.team?.shortName ?? '';

  return (
    <div className="flex items-center gap-1.5 sm:gap-2.5">
      <TeamCrest row={row} />

      <Link
        to={`/players/${row.playerId}`}
        className="min-w-0 hover:text-brand-light"
      >
        <span className="block truncate text-xs font-medium text-content-primary sm:text-sm">
          {name}
          {row.jerseyNo !== null && row.jerseyNo !== undefined && (
            <span className="ml-1 text-[10px] font-normal text-content-muted sm:ml-1.5 sm:text-2xs">
              #{toBengaliDigits(row.jerseyNo)}
            </span>
          )}
        </span>
        {teamName && (
          <span className="block truncate text-[10px] text-content-muted sm:text-2xs">
            {/* মোবাইলে শুধু দলের shortName দেখাবে যাতে জায়গা বাঁচে */}
            <span className="sm:hidden">{shortName || teamName}</span>
            <span className="hidden sm:inline">
              {shortName ? `${shortName} · ` : ''}
              {teamName}
            </span>
          </span>
        )}
      </Link>
    </div>
  );
}

/** The team's logo, or a coloured badge when no logo has been uploaded. */
function TeamCrest({ row }) {
  const logoUrl = row.team?.logoUrl;

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={row.team?.name ?? ''}
        width={24}
        height={24}
        className="h-5 w-5 shrink-0 rounded-full object-cover sm:h-6 sm:w-6"
        loading="lazy"
      />
    );
  }

  return (
    <span
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white sm:h-6 sm:w-6 sm:text-2xs"
      style={{ backgroundColor: row.team?.themeColor || '#1e6fd9' }}
      aria-hidden="true"
    >
      {initials(row.team?.shortName ?? row.team?.name ?? '')}
    </span>
  );
}

/** Render one figure, as a rate or as a whole number. */
function formatCell(value, isRate) {
  if (value === null || value === undefined) return '—';
  if (isRate) return formatRate(value);
  if (typeof value === 'number') return toBengaliDigits(value);
  return value;
}
