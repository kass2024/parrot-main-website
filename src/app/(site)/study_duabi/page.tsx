import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="py-4 rounded-lg big-p text-center">
            <h1 class="text-2xl font-bold mb-2">Study in Duabi</h1>
            <p class="text-gray-700 main-p">
                70-79% Duabi -UAE Admission rate 2023
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Apply to study in Duabi</h2>
            <div class="grid grid-cols-1" style="">
                <div class="container w-full">
                    <div class="grid grid-cols-1 py-4 rounded-md" style="background-color: #f0f2f5; margin: 1em -1em;">
                        <div id="top-section-course-uni" class="col-span-2 md:col-span-1 fancy" style="">
                            <form action="">
                                <div class="grid grid-cols-1 md:grid-cols-3">
                                    <div class="col-span-1 md:col-span-1">
                                        <label for="university" class="text-gray-700" style="font-size: 18px">
                                            Select University:
                                        </label>
                                        <select name="university" id="university"
                                            class="w-full bg-white text-gray-700 border border-gray-400 rounded-md py-3 px-4">
                                            <option value="">University</option>
                                        </select>
                                    </div>
                                    <div class="col-span-1 md:col-span-1">
                                        <label for="course_id" class="text-gray-700" style="font-size: 18px">
                                            Select program:
                                        </label>
                                        <select name="course_id" value="" id="course_id"
                                            class="w-full bg-white text-gray-700 border border-gray-400 rounded-md py-3 px-4"
                                            style="border-radius: 5px;">
                                            <option value="">Select University first</option>
                                        </select>
                                    </div>
                                    <div class="col-span-1 md:col-span-1">
                                        <button type="submit" class="w-full bg-blue-500 text-white login mt-8"
                                            style="border-radius: 5px; font-size: 18px; padding: 14px 0">Apply
                                            now!</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            study duabi
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
