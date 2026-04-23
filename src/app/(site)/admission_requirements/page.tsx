import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC Admission Requirements</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College welcomes all students who satisfy the minimum entry
                requirement in a particular Course:
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Download pdf document requirements for</h2>
            <ul class="pb-3">
                    <li>Video Production</li>
                    <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>

                <li>Photography</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Creative Art</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Graphic Design</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Web Design</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Software Development</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Computer System</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Electronic Services</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>CCTV Camera Installation</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
                <li>Music</li>
                <div class="document">
                    <div>
                        <object data="/assets/landing_new/img/PDFdocument.pdf" type="application/pdf"
                            width="50%" height="300">
                        </object>
                    </div>

                    <div>
                        <a href="/assets/landing_new/img/PDFdocument.pdf"
                            download="Requirements_Document.pdf">
                            <button class="downloadBtn">Download PDF</button>
                        </a>
                    </div>
                </div>
            </ul>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            admission requirements
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
