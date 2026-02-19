import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'ResumeForge — Build Resumes That Get Hired',
    template: '%s | ResumeForge',
  },
  description:
    'Create professional, ATS-friendly resumes in minutes. Choose from expert-crafted templates loved by recruiters at top companies.',
  keywords: ['resume builder', 'CV maker', 'ATS resume', 'professional resume', 'job application'],
  authors: [{ name: 'ResumeForge' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'ResumeForge — Build Resumes That Get Hired',
    description: 'Create professional, ATS-friendly resumes in minutes.',
    siteName: 'ResumeForge',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ResumeForge — Build Resumes That Get Hired',
    description: 'Create professional, ATS-friendly resumes in minutes.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <ClerkProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#f0fdfb',
                border: '1px solid #99f6e4',
                color: '#134e4a',
              },
            }}
          />
        </ClerkProvider>
      </body>
    </html>
  );
}
