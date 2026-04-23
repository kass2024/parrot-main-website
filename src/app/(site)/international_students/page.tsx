import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC International Students</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College welcomes International students who satisfy the minimum entry
                requirement which include:
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Admission Requirements for International Students</h2>
            <ul>
                <li>At least a minimum of 5 Passes at "O" level</li>
                <li>at least two principle passes at "A" level or an equivalent qualification (secured at the same
                    sitting).</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p style="padding-bottom: 20px;y"><a href="">Click here to Apply to Study
                    at KIAC</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            international students
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
