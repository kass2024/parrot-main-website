import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Music</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College have experts in music technology, world music, conducting,
                jazz, musicology, music education, and specialists on all orchestra instruments, voice, guitar,
                and piano and it offering a short course training for only six months in Music in field of Audio
                production, Guitar and Piano.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Music at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Use suitable playing techniques with basic percussion instruments (tuned and untuned) (PK,
                    CI)</li>
                <li>Play in time with the beat (PK)</li>
                <li>Imitate and repeat simple rhythmic or melodic patterns (PK, DI)</li>
                <li>Improvise simple rhythmic or melodic patterns over a beat (PK, DI)</li>
                <li>Read and play from a graphic score (PK, CI)</li>
                <li>Read and play simple rhythmic notation (PK)</li>
                <li>Play familiar phrases and tunes by ear (PK)</li>
                <li>Experiment with sounds and musical ideas and improvise with them to create moods, patterns,
                    and effects (PK, DI)</li>
                <li>Create simple musical pieces using structural devices (PK, DI)</li>
                <li>Use appropriate notation to represent musical ideas and compositions (PK, CI)</li>
                <li>Present, discuss, and evaluate their compositions using appropriate vocabulary (PK, CI)</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="">Apply to Study Music</a></p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            music
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
