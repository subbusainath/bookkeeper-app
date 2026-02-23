import { createFileRoute } from '@tanstack/react-router';
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';
import { TemplateGallery } from '@/components/templates/template-gallery';

export const Route = createFileRoute('/templates')({
  component: TemplatesPage,
  head: () => ({ meta: [{ title: 'Templates | ResumeForge' }] }),
});

function TemplatesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-16">
        <div className="page-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Choose your template</h1>
            <p className="section-subtitle">Every template is ATS-tested and designed by hiring experts.</p>
          </div>
          <TemplateGallery />
        </div>
      </main>
      <Footer />
    </div>
  );
}
