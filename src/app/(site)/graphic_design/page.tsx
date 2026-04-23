import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Graphic Design</h2>
            <p class="text-gray-700 main-p">
                The Graphic Design is a short-term training program provided by KIAC, which includes a core set of
                required courses and a robust collection of electives that will expand your designer’s toolbox with a
                diverse set of skills and knowledge that can prepare you to work in a variety of design-related fields.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Graphic Design at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Create effective print and digital communications, and user experiences through the
                    application of theories, tools, and best practices in the field. </li>
                <li>Exhibit a thoughtful application of the elements and principles of visual design, color
                    theory, information hierarchy, and typography to successfully communicate narratives,
                    concepts, emotions, and/or identities across a variety of media. </li>
                <li>Demonstrate critical thinking and problem-solving skills for project planning, design, and
                    creation. </li>
                <li>Communicate clearly in visual, verbal, and written forms using techniques appropriate for
                    the intended audience. </li>
                <li>Participate as a team member to make collaborative decisions toward shared objectives with
                    civility, interpersonal skills, and professionalism. </li>
                <li>Explain how design enhances viewer comprehension in extracting meaning from designed
                    elements. </li>
                <li>Interpret the ethical, environmental, legal, or social effects of designed works on the
                    larger global community</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Graphic Design</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            graphic design
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
