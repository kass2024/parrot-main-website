import { Container } from "@/components/Container";

export default function PayNowPage() {
  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Pay Here
          </h1>
          <p className="mt-4 text-sm leading-7 text-black/75">
            Choose your preferred payment method.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href="/ci4-payment/visa-card"
              className="rounded-3xl bg-black px-6 py-5 text-white transition hover:bg-black/90"
            >
              <div className="text-sm font-black">Pay using Visa Card</div>
              <div className="mt-1 text-sm text-white/70">
                Secure checkout (migrated from CI4 checkout pages).
              </div>
            </a>
            <a
              href="https://paypal.me/parrot2024575"
              target="_blank"
              rel="noreferrer"
              className="rounded-3xl bg-[var(--brand-secondary)] px-6 py-5 text-white transition hover:brightness-110"
            >
              <div className="text-sm font-black">Pay Via Paypal</div>
              <div className="mt-1 text-sm text-white/80">
                Opens PayPal in a new tab.
              </div>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}

