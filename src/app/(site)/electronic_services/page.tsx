import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Electronic Services</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College set of competencies to acquire to perform the occupation of an
                electronic sound equipment repairer and a phone repairer in short term training for six months
                in electronics. It is designed with an approach that takes into account the training needs, the
                work situation, as well as the goals and the means to implement training which focuses on the
                labor market.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Electronic Services at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Provide a comprehensive understanding of electronic devices and circuits </li>
                <li>Understand the working diode and transistor.</li>
                <li>Study basic circuits using diodes and transistors. </li>
                <li>Know the concept of feedback and design feedback amplifier. </li>
                <li>Study oscillators and power amplifiers using transistor. </li>
                <li>Know the characteristics of diodes and transistors </li>
                <li>Design simple circuits and mini projects.</li>
                <li>Know the benefits of feedback in amplifier </li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p style="padding-bottom: 20px;"><a href="">Apply to Study Electronic Services</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            electronic services
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
