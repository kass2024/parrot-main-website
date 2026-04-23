import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Creative Art</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College provides short term training program of six months in Creative Arts
                domain that composed of artistic activities that allow students in KIAC to use their imaginations,
                creativity, and express ideas in a variety of mediums.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Create Art at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Demonstrate mastery of elements of design </li>
                <li>Demonstrate mastery of materials, tools, and processes in predominantly one medium </li>
                <li>Create a series of original works of art with coherent formal, conceptual, and procedural
                    relationships to one another </li>
                <li>Describe, analyze, and interpret artwork of students' own creation </li>
                <li>Analyze, interpret, and evaluate the form and content of works of art. </li>
                <li>Produce creative works that demonstrate innovation in concept, formal language and/or
                    materials </li>
                <li>Compare and contrast contemporary work with their historical antecedent </li>
                <li>Analyze works of art contextually </li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Creative Art</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            creative arts
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
