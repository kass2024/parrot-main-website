import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Photography</h2>
            <p class="text-gray-700 main-p">
                The photography program provides an in-depth curriculum that is focused specifically on fine art
                photography through studying at Kigali International Art College(KIAC) expands beyond making photographs
                into a deep understanding of how photographs function and our graduates are working in all fields of the
                photographic spectrum. Kigali International Art College helps the students to specialize and be familiar
                with photography by becoming proficient at the technical aspect of photographing with a digital camera.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Photography at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Master essential photography skills like technical knowledge, artistic talent, camera
                    equipment expertise and editing software proficiency. </li>
                <li>Develop interpersonal skills such as communication, positivity and understanding for success
                    in the industry. </li>
                <li>Enhance your craft with formal training workshops resources to take your photography to the
                    next level or become a professional photographer. </li>
                <li>Setting up photographic equipment </li>
                <li>Taking pictures </li>
                <li>Choosing and setting up locations</li>
                <li>Reproducing and framing photographs </li>
                <li>Promoting their business (especially if self-employed)</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Photography</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            photography
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
