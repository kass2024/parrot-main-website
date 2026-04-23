import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC Technical Courses</h2>
            <p class="text-gray-700 main-p">
                Through our various colleges and Schools at Kigali International Art College (KIAC) and in partnership
                with other
                institutions, research councils, government agencies, we offer World-class postgraduate education and
                continuing professional development through flexible, part-time courses to give you - and your employer
                - the competitive edge.
            </p>
        </div>
        <div class="columns">
            <div class="column kiac-values" style="display: flex; flex-direction: column; justify-content: flex-start;">
                <div class="py-2 px-6 rounded-lg">
                    <h2 class="text-xl font-semibold mb-2 py-2">Why you should join us ?</h2>
                    <ul>
                        <li>Flexible, part-time programmes specially designed for busy professionals.</li>
                        <li>Access to amazing learning, research and teaching facilities available at Kigali
                            International Art College.</li>
                        <li>Gain essential skills needed by employers to develop their workforce</li>
                        <li>Opportunities to enhance career paths and improve employ ability</li>
                    </ul>
                </div>
            </div>

            <div class="column kiac-values" style="display: flex; flex-direction: column; justify-content: flex-start;">
                <div class="py-2 px-6 rounded-lg">
                    <h2 class="text-xl font-semibold mb-2 py-2">College of Business and Economics</h2>
                    <p class="text-gray-700 pb-2">
                        Programs offered at the various colleges include College of Business and Economics;
                    </p>
                    <p class="text-gray-700 pb-2">
                        KIAC College of Business and Economics (KIAC-CBE) offers various
                        courses including:
                    </p>
                    <ul>
                        <li>Procurement Short Courses</li>
                        <li>CPA through KASNEB and ICPAR</li>
                        <li>Banking and Insurance Short Courses</li>
                    </ul>
                    <p><a href="https://cass.ur.ac.rw/index.php/colors/layouts/professional-courses"
                            target="_blank">Click here to read more about the programs at the CBE website</a></p>
                </div>
            </div>
            <div class="column kiac-values" style="display: flex; flex-direction: column; justify-content: flex-start;">
                <div class="py-2 px-6 rounded-lg">
                    <h2 class="text-xl font-semibold mb-2 py-2">College of Education</h2>
                    <p class="text-gray-700 pb-2">
                        Another Program offered at the various colleges is College of Education;
                    </p>
                    <p class="text-gray-700 pb-2">
                        KIAC college of Education (KIAC-CE) offers various language proficiency courses
                        including:
                    </p>
                    <ul>
                        <li>Certificate Of Proficiency In Kinyarwanda</li>
                        <li>Certificate Of Proficiency In English</li>
                        <li>Certificate Of Proficiency In French</li>
                        <li>Certificate Of Proficiency In Kiswahili</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            technical courses
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
