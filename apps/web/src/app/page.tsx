import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles, Download, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';
import { TemplateShowcase } from '@/components/templates/template-showcase';

const FEATURES = [
  {
    icon: Zap,
    title: 'Build in minutes',
    description: 'Intuitive editor with real-time preview. Fill in your details and watch your resume come alive.',
  },
  {
    icon: Shield,
    title: 'ATS-optimized',
    description: 'Every template is tested against leading Applicant Tracking Systems used by Fortune 500 companies.',
  },
  {
    icon: Download,
    title: 'Export anywhere',
    description: 'Download pixel-perfect PDFs in A4 or US Letter format. Share via link or embed anywhere.',
  },
  {
    icon: Sparkles,
    title: 'Smart suggestions',
    description: 'Get real-time ATS score feedback and bullet point improvement hints as you write.',
  },
];

const SOCIAL_PROOF = [
  { stat: '50,000+', label: 'Resumes created' },
  { stat: '94%', label: 'ATS pass rate' },
  { stat: '6', label: 'Expert templates' },
  { stat: '4.9★', label: 'User rating' },
];

const PLAN_FREE_FEATURES = [
  '3 resumes',
  'All 6 templates',
  'PDF export',
  'ATS score checker',
];

const PLAN_PRO_FEATURES = [
  'Unlimited resumes',
  'Priority PDF export',
  'Custom color schemes',
  'Public resume link',
  'Download history',
  'Early access to new templates',
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-pattern py-20 md:py-32">
        <div className="page-container text-center">
          <Badge variant="teal" className="mb-6 inline-flex gap-1.5 px-4 py-1.5 text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            ATS-ready templates for every industry
          </Badge>

          <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight text-brand-900 md:text-6xl lg:text-7xl">
            Resumes that{' '}
            <span className="text-primary">open doors</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-brand-700/70 leading-relaxed">
            Build a professional, ATS-friendly resume in minutes. Pick a template,
            fill in your details, download and apply — it is really that simple.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="xl" asChild>
              <Link href="/sign-up">
                Build my resume free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/templates">Browse templates</Link>
            </Button>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Free forever · No credit card required · 3 resumes included
          </p>
        </div>

        {/* Hero visual */}
        <div className="page-container mt-16">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-white shadow-2xl shadow-brand-500/10">
            <div className="flex h-8 items-center gap-2 border-b border-border px-4">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-muted-foreground">ResumeForge — Builder</span>
            </div>
            <div className="grid min-h-[380px] grid-cols-5">
              {/* Fake editor panel */}
              <div className="col-span-2 border-r border-border p-5">
                <div className="mb-4 h-2.5 w-24 rounded bg-brand-100" />
                <div className="space-y-2">
                  {[100, 80, 90, 60, 85].map((w, i) => (
                    <div key={i} className="h-2 rounded bg-brand-50" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <div className="mt-6 mb-3 h-2.5 w-32 rounded bg-brand-100" />
                <div className="space-y-2">
                  {[90, 70, 95].map((w, i) => (
                    <div key={i} className="h-2 rounded bg-brand-50" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
              {/* Fake preview panel */}
              <div className="col-span-3 bg-brand-50/50 p-6">
                <div className="mx-auto max-w-xs rounded-xl border border-border bg-white p-5 shadow-card">
                  <div className="mb-1 h-4 w-40 rounded bg-brand-200" />
                  <div className="mb-3 h-2.5 w-28 rounded bg-brand-100" />
                  <div className="mb-4 flex gap-3">
                    {['Email', 'Phone', 'Location'].map((t) => (
                      <div key={t} className="h-2 w-14 rounded bg-brand-50" />
                    ))}
                  </div>
                  <div className="mb-2 h-px bg-brand-100" />
                  <div className="mb-1.5 h-2.5 w-20 rounded bg-brand-200" />
                  {[85, 75, 90, 70].map((w, i) => (
                    <div key={i} className="mt-1.5 h-2 rounded bg-brand-50" style={{ width: `${w}%` }} />
                  ))}
                  <div className="mt-3 mb-1.5 h-2.5 w-24 rounded bg-brand-200" />
                  {[90, 65, 80].map((w, i) => (
                    <div key={i} className="mt-1.5 h-2 rounded bg-brand-50" style={{ width: `${w}%` }} />
                  ))}
                </div>
                {/* ATS badge */}
                <div className="mt-3 flex items-center justify-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    ATS Score: 96%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-border bg-white py-10">
        <div className="page-container">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {SOCIAL_PROOF.map(({ stat, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold text-brand-900">{stat}</div>
                <div className="mt-1 text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="page-container">
          <div className="text-center">
            <h2 className="section-title">Everything you need to land the job</h2>
            <p className="section-subtitle">
              Powerful features built around what hiring managers actually look for.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="hover:shadow-card-hover">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Template showcase */}
      <section className="bg-white py-24">
        <div className="page-container">
          <div className="text-center">
            <h2 className="section-title">Templates that get interviews</h2>
            <p className="section-subtitle">
              Designed by hiring experts. Optimized for ATS. Loved by recruiters.
            </p>
          </div>
          <div className="mt-12">
            <TemplateShowcase />
          </div>
          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/templates">
                View all templates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-24">
        <div className="page-container">
          <div className="text-center">
            <h2 className="section-title">Simple, transparent pricing</h2>
            <p className="section-subtitle">Start free. Upgrade when you need more.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:max-w-3xl lg:mx-auto">
            {/* Free */}
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4">
                  <div className="text-lg font-semibold">Free</div>
                  <div className="mt-1 text-4xl font-bold text-brand-900">$0</div>
                  <div className="mt-1 text-sm text-muted-foreground">Forever</div>
                </div>
                <ul className="space-y-3">
                  {PLAN_FREE_FEATURES.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="mt-6 w-full" asChild>
                  <Link href="/sign-up">Get started free</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Pro */}
            <Card className="border-primary/30 bg-gradient-to-b from-brand-50 to-white">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold">Pro</span>
                    <Badge variant="teal">Most popular</Badge>
                  </div>
                  <div className="mt-1 text-4xl font-bold text-brand-900">$9</div>
                  <div className="mt-1 text-sm text-muted-foreground">per month</div>
                </div>
                <ul className="space-y-3">
                  {PLAN_PRO_FEATURES.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full" asChild>
                  <Link href="/sign-up">Start free trial</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <Button variant="link" asChild>
              <Link href="/pricing">See full comparison →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900 py-20">
        <div className="page-container text-center">
          <h2 className="text-4xl font-bold text-white">Ready to get hired?</h2>
          <p className="mt-4 text-lg text-brand-200">
            Join thousands of professionals who landed their dream jobs with ResumeForge.
          </p>
          <Button size="xl" variant="secondary" className="mt-8" asChild>
            <Link href="/sign-up">
              Build my resume — it is free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
