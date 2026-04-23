import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Web Design</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College provide web design as a short-term training course for six months which
                is designed to introduce the student to the tools and facilities of web design: page composition, XHTML,
                CSS, web design and code validation. Students will use these software technologies together to produce
                web design projects. Students will cover the Web design/development process, with Macromedia Dreamweaver
                as the primary Web development tool. Topics covered include basic and enhanced site structure, local and
                remote site management, and optimization of Web graphics.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Web design at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Create an Information Architecture document for a web site. </li>
                <li>Construct a web site that conforms to the web standards of today and includes e-commerce and
                    web marketing </li>
                <li>Publish the website to a remote server using FTP. </li>
                <li>Perform regular web site maintenance (test, repair and change). </li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Web Design</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            web design
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
