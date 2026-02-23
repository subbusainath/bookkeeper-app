import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  ScrollRestoration,
} from '@tanstack/react-router';
import { ClerkProvider } from '@clerk/clerk-react';
import { Toaster } from 'sonner';
import globalsCss from '../globals.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        name: 'description',
        content:
          'Create professional, ATS-friendly resumes in minutes. Expert templates loved by recruiters.',
      },
      { title: 'ResumeForge — Build Resumes That Get Hired' },
    ],
    links: [{ rel: 'stylesheet', href: globalsCss }],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ClerkProvider
          publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string}
          afterSignInUrl="/dashboard"
          afterSignUpUrl="/dashboard"
        >
          <Outlet />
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
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
