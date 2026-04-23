import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">CCTV Camera Installation</h2>
            <p class="text-gray-700 main-p">
                CCTV cameras play a significant role in ensuring the safety of premises. It is quite common for
                us to come across them at schools, colleges, shops, ATMs, banks, offices, factories, and homes.
                Kigali International Art College has designed the sixth moth training in CCTV Camera
                Installation. From learning about cabling to the latest HD analogue and IP integration
                techniques, this practical course is the perfect option if you want a career in the exciting
                world of CCTV installation. This is a vocational training program. The main aim of the CCTV
                short course is to impart relevant skills to students. As part of this program, students are
                trained in areas such as – CCTV hardware, software, installation, maintenance and operation
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of CCTV Camera Installation at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Identify different types of cameras.</li>
                <li>Work with coaxial cable. </li>
                <li>Set up IP and Network. </li>
                <li>Set up relevant video recording software and device.</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study CCTV Camera Installation</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            cctv camera
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
