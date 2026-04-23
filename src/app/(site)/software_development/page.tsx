import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Software Development</h2>
            <p class="text-gray-700 main-p">
                Software industries have the biggest markets in the world, Kigali International Art College has
                designed this training course for six months for helping learners to learn how to create,
                design, deploy, and support computer software and cover system software, the latest programming
                languages, and helps the learners to learn how to build apps for any platform.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Software Development at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li> Solve problems by designing, coding, testing, and implementing programs using several
                    programming languages, at least one to a professional language-specific standard. </li>
                <li> Develop integrated systems of hardware and software, using current system development
                    methodologies to fulfil the processing needs of a client.</li>
                <li>Use and configure several operating systems in the development and deployment of software at
                    a professional level. </li>
                <li>Develop and deploy Internet-based applications using current technologies to meet client
                    needs. </li>
                <li>Design databases and develop applications that process database contents using a DBMS and
                    various programming languages, to current industry standards. </li>
                <li>Apply data communications, networking, and security concepts to the development of
                    multi-site, multi-user systems, following relevant industry standards. </li>
                <li>Use effective written, oral, and visual communication skills to communicate with technical
                    and non-technical audiences, at levels appropriate for a variety of business settings.</li>
                <li>Apply project management theory and techniques to the development of automated systems,
                    using a basic understanding of business principles and practices.</li>
                <li>Work effectively and cooperatively as a team member in different roles and settings using
                    appropriate technical and interpersonal skills, in the development of automated systems.
                </li>
                <li>Continue the life-long learning process of acquiring new skills and knowledge through formal
                    and self-directed means using information and learning resources.</li>
                <li>Incorporate knowledge of organizational structure, management functions, business objects,
                    and established practices in the design of business systems and software, including
                    strategic planning and corporate objectives, administrative processes, human resources,
                    accounting, marketing, and e-business.</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Software Development</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            software development
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
