import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC E-learning platform</h2>
            <p class="text-gray-700 main-p">
                We have hereby publishing the E-learning Platform for courses offered at Kigali
                International Art College (KIAC)
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Welcome to the Kigali International Art College E-learning
                Platform.</h2>
            <p class="text-gray-700 mb-2">
                This is a customized platform that is Moodle based. It serves as a portal for KIAC Training staff to be
                able to upload their course materials (syllabus, PowerPoint presentations, video/audio...) ; so that
                exchange between students and trainers is possible from anywhere and at any time.
            </p>
            <p class="text-gray-700 mb-2">
                Please Follow this link:
            </p>
            <p style="padding-bottom: 20px;"><a href="#">Click here to access to the KIAC E-learning website</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Elearning
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
