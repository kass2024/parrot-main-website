import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<form class="FinalForm" method="POST" action="https://checkout.flutterwave.com/v3/hosted/pay">
    <input type="hidden" name="public_key" value="FLWPUBK-6dc9c58b5a29bfcc95a32ac13fe612aa-X" />
    <input type="hidden" name="customizations[title]" value="visaconsultantcanada" />
    <input type="hidden" name="customizations[description]" value="Apply Visa" />
    <input type="hidden" name="customizations[logo]" value="https://visaconsultantcanada.com/assets/images/logo.png" />
    <input type="hidden" name="customer[email]" value="" />
    <input type="hidden" name="customer[name]" value="" />
    <input type="hidden" name="tx_ref" value="" />
    <input type="hidden" name="amount" value="" />
    <input type="hidden" name="currency" value="USD" />
    <input type="hidden" name="redirect_url" value="https://visaconsultantcanada.com/TransactionCompleted.php?type=" />
    <div class="PayButton">
        <button type="submit" class="buyBtn" id="start-payment-button">Pay Now</button>
        <!-- <a><button name="payNow" >Buy</button></a> -->
    </div>
</form>
<!--  -->`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            pay admission
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
