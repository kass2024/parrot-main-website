import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Computer System</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art college has designed a six months training of computer hardware in order to
                develop student' skills and knowledge of computer hardware for installation and maintenance at the
                equipment level. Students learn to install, protect, and troubleshoot CPUs, disk drives, memory, circuit
                boards, video adapters, displays, CD-ROM drives, etc.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Computer System at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Prepare tools, Material and Equipment</li>
                <li>Describe Computer Hardware </li>
                <li>Repair computer hardware </li>
                <li>Document the work done </li>
                <li>Use the Internet to upgrade and maintain computers. </li>
                <li>Bring together all the physical components of equipment evaluation for purchase, future
                    maintenance, and growth </li>
                <li>Perform routine maintenance on the different computer hardware and software operating
                    systems in today's business. </li>
                <li>Update and upgrade different computer hardware and operating systems in today's businesses
                </li>
                <li>Trouble-shoot and fix computers and their peripherals along with their operating systems
                    that are used in today's businesses.</li>
                <li>Describe the function of the essential components of a computer</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Computer System</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            computer system
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
