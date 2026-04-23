import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">KIAC Library</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College (KIAC) Library
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">A welcome message from the KIAC Librarian</h2>

            <p class="text-gray-700 mb-2">
                Welcome to the Kigali International Art College Library services. As the Largest Training Library TVET
                Schools in Rwanda, we are a key partner in training, innovate and Transform. We provide diverse and
                user-focused services and collections in an inviting, collaborative, and innovative learning environment
                across the Africa.
            </p>
            <p class="text-gray-700 mb-2">
                By combining the latest information technology, the staff builds and maintains a rich information
                environment, facilitates access to it, and creates a place that functions as a hub of KIAC activity
                where students and training staff meet to interact with librarians and expert staff, use collections and
                collaborate.
            </p>
            <p class="text-gray-700 mb-2">
                Whether you are a new student writing your first project, training staff or a graduate student exploring
                open access publishing options, or a visiting trainee, the librarians are ready to connect you with the
                materials you need and lend their expertise to help you leverage new technologies to their full
                advantage.
            </p>
            <p class="text-gray-700 mb-2">
                I hope the libraries’ rich collections, inspiring spaces, and innovative services will help you achieve
                your training goals and enrich your experience at KIAC.
            </p>
            <p style="padding-bottom: 20px;"><a href="#">Click here to access the KIAC Library’s website</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Library
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
