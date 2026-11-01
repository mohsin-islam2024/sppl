import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../../components/common/SEO.jsx';
import useAuth from '../../hooks/useAuth.js';
import { toBengaliDigits } from '../../utils/format.js';

/**
 * Admin dashboard.
 *
 * Shows who you are signed in as and what your role grants — because a newly promoted
 * admin's first question is always "did it work", and a stale token is the one thing
 * that makes a correctly configured site look broken.
 *
 * The section links matter on a phone: the sidebar is a slide-over there, so a direct
 * set of shortcuts means the organizer does not have to open the menu to reach the
 * screen they use every day.
 */
export default function Dashboard() {
  const { t } = useTranslation();
  const { profile, role, isAdmin, isScorer, isSuperAdmin } = useAuth();

  const accessLabel = isSuperAdmin
    ? t('admin.accessFull')
    : isAdmin
      ? t('admin.accessContent')
      : isScorer
        ? t('admin.accessScoring')
        : t('admin.accessMember');

  const sections = [
    { to: '/admin/seasons', label: t('admin.seasons') },
    { to: '/admin/teams', label: t('admin.teams') },
    { to: '/admin/players', label: t('admin.players') },
    { to: '/admin/matches', label: t('admin.matches') },
    { to: '/admin/live-scoring', label: t('admin.liveScoring'), scorerOnly: true },
  ];

  return (
    <>
      <SEO title={t('admin.dashboard')} noIndex />

      <div className="mx-auto max-w-content">
        <header className="card relative overflow-hidden p-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand/20 blur-3xl" />
            <div className="absolute inset-x-0 top-0 h-px bg-hairline-gold" />
          </div>
          <h1 className="relative font-display text-2xl font-extrabold text-content-primary sm:text-3xl">
            {t('admin.dashboard')}
          </h1>
          <p className="relative mt-1.5 text-sm text-content-secondary">
            {t('admin.dashboardSubtitle')}
          </p>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label={t('admin.account')} value={profile?.name || '—'} />
          <StatCard label={t('admin.roleLabel')} value={role} highlight />
          <StatCard
            label={t('admin.emailVerified')}
            value={profile?.emailVerified ? t('common.yes') : t('common.no')}
          />
          <StatCard label={t('admin.accessLevel')} value={accessLabel} />
        </div>

        <div className="mt-8 card p-6">
          <h2 className="section-title text-base sm:text-lg">{t('admin.managementTitle')}</h2>
          <p className="mt-2 text-sm text-content-muted">{t('admin.managementBody')}</p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sections
              .filter((section) => !section.scorerOnly || isScorer || isAdmin)
              .map((section) => (
                <Link
                  key={section.to}
                  to={section.to}
                  className="group flex items-center justify-between rounded-lg border border-surface-border bg-surface-raised px-4 py-3.5 text-sm font-semibold text-content-primary transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-raised"
                >
                  {section.label}
                  <span
                    className="text-gold-dark transition group-hover:translate-x-1 dark:text-gold-light"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

/** One statistic tile. */
function StatCard({ label, value, highlight = false }) {
  return (
    <div className="card relative overflow-hidden p-4">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-hairline-gold" />
      <p className="text-2xs font-semibold uppercase tracking-widest text-content-muted">
        {label}
      </p>
      <p
        className={`mt-1.5 truncate font-display text-xl font-extrabold ${
          highlight ? 'text-gradient-gold' : 'text-content-primary'
        }`}
      >
        {typeof value === 'number' || typeof value === 'string' ? toBengaliDigits(value) : value}
      </p>
    </div>
  );
}
