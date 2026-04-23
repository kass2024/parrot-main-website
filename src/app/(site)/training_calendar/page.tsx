import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC Training Calendar</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College Training Calendar for various academic years
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Training Calendar for 2023</h2>
            <ul>
                <li>Training Calendar for 2023</li>
            </ul>
            <h2 class="text-xl font-semibold mb-2">Training Calendar for 2024</h2>
            <ul>
                <li>Training Calendar for 2024</li>
            </ul>
            <p style="padding-bottom: 20px"><a href="#">UPLOAD PDF Document of training calendar</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            training calendar
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
