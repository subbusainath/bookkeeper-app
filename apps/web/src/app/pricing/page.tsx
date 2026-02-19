import Link from 'next/link';
import { CheckCircle2, X } from 'lucide-react';
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const metadata = { title: 'Pricing' };

const COMPARISON = [
  { feature: 'Resume limit', free: '3 resumes', pro: 'Unlimited' },
  { feature: 'All templates', free: true, pro: true },
  { feature: 'PDF export', free: true, pro: true },
  { feature: 'ATS score checker', free: true, pro: true },
  { feature: 'Custom color schemes', free: false, pro: true },
  { feature: 'Public resume link', free: false, pro: true },
  { feature: 'Download history', free: false, pro: true },
  { feature: 'Priority export queue', free: false, pro: true },
  { feature: 'Early template access', free: false, pro: true },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="page-container">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="section-title">Simple, honest pricing</h1>
            <p className="section-subtitle">
              Start free. Upgrade when you need more power.
            </p>
          </div>

          {/* Plans */}
          <div className="mx-auto max-w-3xl grid gap-6 md:grid-cols-2 mb-16">
            {/* Free */}
            <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
              <div className="mb-6">
                <div className="text-lg font-semibold text-foreground">Free</div>
                <div className="mt-2 text-5xl font-bold text-brand-900">$0</div>
                <div className="mt-1 text-sm text-muted-foreground">No credit card needed</div>
              </div>
              <Button variant="outline" className="w-full mb-8" asChild>
                <Link href="/sign-up">Get started free</Link>
              </Button>
              <ul className="space-y-3">
                {COMPARISON.map(({ feature, free }) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    {free === true ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    ) : free === false ? (
                      <X className="h-4 w-4 shrink-0 text-muted-foreground" />
                    ) : null}
                    <span className={free === false ? 'text-muted-foreground' : 'text-foreground'}>
                      {typeof free === 'string' ? free : feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border-2 border-primary bg-gradient-to-b from-brand-50 to-white p-8 shadow-card-hover relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <Badge variant="teal" className="px-4 py-1 shadow-sm">
                  Most popular
                </Badge>
              </div>

              <div className="mb-6">
                <div className="text-lg font-semibold text-foreground">Pro</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-brand-900">$9</span>
                  <span className="text-muted-foreground">/ month</span>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">Billed monthly, cancel anytime</div>
              </div>
              <Button className="w-full mb-8" asChild>
                <Link href="/sign-up?plan=pro">Start 7-day free trial</Link>
              </Button>
              <ul className="space-y-3">
                {COMPARISON.map(({ feature, pro }) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    {pro === true ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <X className="h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                    <span className="text-foreground">
                      {typeof pro === 'string' ? pro : feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <div className="mx-auto max-w-2xl">
            <h2 className="text-xl font-bold text-brand-900 text-center mb-8">Common questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: 'Can I cancel anytime?',
                  a: 'Yes. Cancel anytime from your account settings. You keep access until the end of your billing period.',
                },
                {
                  q: 'Are the templates ATS-compatible?',
                  a: 'All templates are designed with ATS parsability as a top priority. We regularly test against major ATS systems used by Fortune 500 companies.',
                },
                {
                  q: 'What format does PDF export use?',
                  a: 'We generate pixel-perfect PDFs in your choice of US Letter or A4 page size.',
                },
                {
                  q: 'Is my resume data private?',
                  a: 'Yes. Your resume data is private by default. You can optionally share a public link, which you control and can revoke at any time.',
                },
              ].map(({ q, a }) => (
                <div key={q} className="border-b border-border pb-6 last:border-0">
                  <h3 className="mb-2 font-semibold text-foreground">{q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
