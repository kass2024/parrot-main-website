import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC Electronic Resources</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College (KIAC) Electronic Resources
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Databases and e-resources</h2>
            <p class="text-gray-700 mb-2">
                In order to enhance the quality of training, learning, research and innovation the Library of Kigali
                International Art College (KIAC) has subscribed to a wide variety of Online Full text Journals and
                Databases as well as curates a list of high quality free resources. The library will eventually use an
                EZProxy service which will enable the users to access the subscribed e-resources also outside the KIAC
                network.
            </p>
            <p class="text-gray-700 mb-2">
                If you are KIAC Student, try out our new LibHub discovery tool. Note this is only available on kiac
                network.
            </p>
            <p style="padding-bottom: 20px;"><a href="#">Click here to access the KIAC’s Databases and e-resources website</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            electronic resources
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
