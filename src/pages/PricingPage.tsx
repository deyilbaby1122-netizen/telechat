import {useState} from 'react';
import {Check} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {PRICING_TIERS} from '../data/seoContent';
import {updateUserPreferences} from '../lib/api';
import {usePageSeo} from '../lib/seo';

const COMPARISON_ROWS = [
  {
    feature: 'Daily AI Chat Messages',
    free: '50 / day',
    plus: 'Unlimited',
    pro: 'Unlimited + Batch',
  },
  {
    feature: 'Live Website Builder Previews',
    free: '3 / day',
    plus: 'Unlimited',
    pro: 'Unlimited + Multi-page',
  },
  {
    feature: 'Maximum File Upload Size',
    free: '2 MB',
    plus: '25 MB',
    pro: '100 MB',
  },
  {
    feature: 'iOS & Android Mobile Sync',
    free: 'Included',
    plus: 'Real-time Priority',
    pro: 'Team Workspaces',
  },
  {
    feature: 'HTML & Code Export',
    free: 'Copy Snippet',
    plus: 'HTML + ZIP Export',
    pro: 'Full Repo + SEO Meta',
  },
];

export function PricingPage() {
  const {navigate, user} = useApp();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [planNotice, setPlanNotice] = useState<string | null>(null);

  usePageSeo('/pricing');

  const handleSelectPlan = async (tierId: 'free' | 'plus' | 'pro') => {
    if (!user) {
      navigate('/signup');
      return;
    }
    try {
      await updateUserPreferences({plan: tierId});
      setPlanNotice(
        `Your TeleChat workspace plan is now set to ${tierId.toUpperCase()}.`,
      );
    } catch {
      navigate('/app');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Transparent Pricing
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance">
            Simple Plans from Free Exploration to Team Scale
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Start chatting and building websites for free. Upgrade only when you
            need unlimited builds and larger file analysis capacity.
          </p>
        </div>

        {/* Billing Cadence Segmented Control */}
        <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              billing === 'monthly'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              billing === 'annual'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      {planNotice && (
        <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-200">
          {planNotice}
        </div>
      )}

      {/* Tier Cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const price =
            billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;
          return (
            <section
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-8 ${
                tier.highlighted
                  ? 'border-blue-600 bg-white dark:border-blue-500 dark:bg-zinc-900'
                  : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50'
              }`}
            >
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {tier.audience}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                  {tier.name}
                </h2>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                    ${price}
                  </span>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    / month{billing === 'annual' && price > 0 ? ', billed yearly' : ''}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm dark:border-zinc-800">
                  {tier.limits.map((lim) => (
                    <li
                      key={lim.label}
                      className="flex items-start justify-between gap-3"
                    >
                      <span className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                        <Check className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{lim.label}</span>
                      </span>
                      <span className="text-right font-medium text-zinc-950 tabular-nums dark:text-zinc-100">
                        {lim.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleSelectPlan(tier.id as 'free' | 'plus' | 'pro')
                }
                className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'border border-zinc-300 text-zinc-950 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {user?.plan === tier.id ? 'Current Plan' : tier.cta}
              </button>
            </section>
          );
        })}
      </div>

      {/* Concrete Comparison Matrix */}
      <section className="mt-16 overflow-x-auto rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th className="px-6 py-4 font-semibold text-zinc-950 dark:text-zinc-50">
                Capability Limit
              </th>
              <th className="px-6 py-4 font-semibold text-zinc-950 dark:text-zinc-50">
                Free
              </th>
              <th className="px-6 py-4 font-semibold text-blue-600 dark:text-blue-400">
                Plus
              </th>
              <th className="px-6 py-4 font-semibold text-zinc-950 dark:text-zinc-50">
                Pro
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.feature} className="hover:bg-zinc-50 dark:hover:bg-zinc-900">
                <td className="px-6 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">
                  {row.feature}
                </td>
                <td className="px-6 py-3.5 text-zinc-600 tabular-nums dark:text-zinc-400">
                  {row.free}
                </td>
                <td className="px-6 py-3.5 font-medium text-zinc-950 tabular-nums dark:text-zinc-50">
                  {row.plus}
                </td>
                <td className="px-6 py-3.5 text-zinc-600 tabular-nums dark:text-zinc-400">
                  {row.pro}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
