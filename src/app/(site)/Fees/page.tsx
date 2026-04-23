import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Fees Structure and Payment Information</h2>
            <p class="text-gray-700 main-p">
            The Kigali International Art College (KIAC) is pleased to announce the Certificate training programs offered in the Kigali International Art College (KIAC) with respective fees for the TRAINING year 2023 For more information:
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Upload pdf Fees structure document for</h2>
            <ul class="pb-3">
                <li>Video Production <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Photography <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Creative Art <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Graphic Design <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Web Design <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Software Development <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Computer System <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Electronic Services <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>CCTV Camera Installation <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
                <li>Music <br> <span><input style="padding-top: 5px" type="file" accept=".pdf"></span></li>
            </ul>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Fees
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
