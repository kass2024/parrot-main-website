import { Container } from "@/components/Container";

export default function OurServicesPage() {
  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Services
          </h1>
          <p className="mt-4 text-sm leading-7 text-black/75">
            This page will be fully migrated into structured React sections (cards, tables, and
            steps) while keeping the same CI4 content.
          </p>
          <div className="mt-6 rounded-2xl bg-black/5 p-4 text-sm text-black/70">
            Next step: convert `app/Views/landingPage/service.php` into React components section-by-section.
          </div>
        </div>
      </Container>
    </div>
  );
}

