import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Video Production</h2>
            <p class="text-gray-700 main-p">
                Media plays a vital role in the modern life and facilitates the public to update the information &
                reports of events. This short course of Six months’ duration in KIAC is designed / developed in order to
                produce the workforce in the field of Video Production keeping in view the need of the job market to
                meet requirements this course covers general audio and sound mixing techniques, including the handling
                of common audio problems camera placement and operations, including a basic understanding of camera
                color balancing, camera optics, light levels and the use of special filters.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Video Production at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Describe digital audio/video production and its process.</li>
                <li>Describe different parameters of sounds and its quality. </li>
                <li>Introduction of software used in audio video production. </li>
                <li>Explain the function of video camera.</li>
                <li>Explain focusing. </li>
                <li>Define the TV production.</li>
                <li>Define the role of director. </li>
                <li>Explain the pre production. </li>
                <li>Explain the production. </li>
                <li>Define the post production. </li>
                <li>Define the media marketing. </li>
                <li>Describe to prepare the projects. </li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Video Production</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            video production
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
