import { Container } from "@/components/Container";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm leading-7 text-black/75">
            This page will be filled with your official privacy policy content.
          </p>
        </div>
      </Container>
    </div>
  );
}

