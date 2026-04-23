import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="py-4 rounded-lg big-p text-center">
            <h1 class="text-2xl font-bold mb-2">Study in Canada</h1>
            <p class="text-gray-700 main-p">
                70-79% Canada Admission rate 2023
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Apply to study in Armenia</h2>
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
                                            <option value="112330">American University of Armenia</option>
                                            <option value="112329">Yerevan State University</option>
                                            <option value="267828">Yerevan State Medical University</option>
                                            <option value="267929">Armenian State University of Economics</option>
                                            <option value="268809">Armenian National Agrarian University</option>
                                            <option value="268972">National University of Architecture and Construction
                                                of
                                                Armenia</option>
                                            <option value="269325">Brusov State University of Languages and Social
                                                Sciences
                                            </option>
                                            <option value="269515">Shirak State University</option>
                                            <option value="269831">European University of Armenia</option>
                                            <option value="269933">University of Traditional Medicine</option>
                                            <option value="270005">Eurasia International University</option>
                                            <option value="112328">National Polytechnic University of Armenia</option>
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
    </div>
    <div class="py-4 rounded-lg big-p text-center">
        <h1 class="text-2xl font-bold mb-2">List of Armenia Universities</h1>
    </div>
    <div class="list container mse2_results">
        <div class="item mse2-row row filterpage-row mb-4">
            <div class="item-content">
                <h3 class="title" data-label="University">
                    <h2 class="text-xl font-semibold p-3">1. National Polytechnic University of Armenia</h2>
                </h3>
                <div class="data">
                    <a class="image">
                        <img src="/assets/landing_new/img/armenia.jpg">
                    </a>
                    <div class=" info">
                        <div class="text">
                            <div class="row" data-label="Students">
                                <h4 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Number of
                                        Students:</span> 40000</h4>
                            </div>
                            <div class="row" data-label="City">
                                <h4 style="font-size: 187x; color: #000;"><span style="font-weight: bold;">City:</span>
                                    Pau</h2>
                            </div>
                            <div class="row" data-label="Foundation">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Foundation
                                        Year:</span> 2016</h2>
                            </div>
                            <div class="row" data-label="Descriptionn">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">About
                                        University:</span></h2>
                            </div>
                            <p class="py-2" style="font-size:15px;">National Polytechnic University of Armenia was
                                founded in the year 1933 whilst
                                Armenia was still a part of the Soviet Union. The university is a foundation
                                university that has a focus on the technical jobs.&nbsp;National Polytechnic
                                University of Armenia is one of the best universities in Armenia.</p>
                            <a><span class="read_more" style="white-space:nowrap">Read more …</span></a>
                        </div>
                    </div>
                    <div class="meta">
                        <a class="custom-botton uni-find-button bg-blue-500" href="">Apply
                            Now</a><span class="sep"></span>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Bachelor Programs Near East University">Bachelor's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Master Programs Near East University">Master's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Phd Programs Near East University">Phd's</a>
                    </div>
                </div>
            </div>
        </div>
        <div class="item mse2-row row filterpage-row mb-4">
            <div class="item-content">
                <h3 class="title" data-label="University">
                    <h2 class="text-xl font-semibold p-3">2. Yerevan State University</h2>
                </h3>
                <div class="data">
                    <a class="image">
                        <img src="/assets/landing_new/img/armenia2.jpg">
                    </a>
                    <div class=" info">
                        <div class="text">
                            <div class="row" data-label="Students">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Number of
                                        Students:</span> 20000</h2>
                            </div>
                            <div class="row" data-label="City">
                                <h2 style="font-size: 187x; color: #000;"><span style="font-weight: bold;">City:</span>
                                    Yerevan</h2>
                            </div>
                            <div class="row" data-label="Foundation">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Foundation
                                        Year:</span> 1919</h2>
                            </div>
                            <div class="row" data-label="Descriptionn">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">About
                                        University:</span></h2>
                            </div>
                            <p class="py-2" style="font-size:15px;">Yerevan State University is the oldest university in
                                Armenia. The university is located in the capital city, which it's named after, Yerevan.
                                with Yerevan State University being the largest university in Armenia, it has a
                                reputation of being the best university that one can study in Armenia.</p>
                            <a><span class="read_more" style="white-space:nowrap">Read more …</span></a>
                        </div>
                    </div>
                    <div class="meta">
                        <a class="custom-botton uni-find-button bg-blue-500" href="">Apply
                            Now</a><span class="sep"></span>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Bachelor Programs Near East University">Bachelor's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Master Programs Near East University">Master's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Phd Programs Near East University">Phd's</a>
                    </div>
                </div>
            </div>
        </div>
        <div class="item mse2-row row filterpage-row mb-4">
            <div class="item-content">
                <h3 class="title" data-label="University">
                    <h2 class="text-xl font-semibold p-3">3. American University of Armenia</h2>
                </h3>
                <div class="data">
                    <a class="image">
                        <img src="/assets/landing_new/img/armenia3.jpg">
                    </a>
                    <div class=" info">
                        <div class="text">
                            <div class="row" data-label="Students">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Number of
                                        Students:</span> 40000</h2>
                            </div>
                            <div class="row" data-label="City">
                                <h2 style="font-size: 187x; color: #000;"><span style="font-weight: bold;">City:</span>
                                    Bratislava</h2>
                            </div>
                            <div class="row" data-label="Foundation">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Foundation
                                        Year:</span> 2016</h2>
                            </div>
                            <div class="row" data-label="Descriptionn">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">About
                                        University:</span></h2>
                            </div>
                            <p class="py-2" style="font-size:15px;">American University of Armenia is a university in
                                Armenia with an American centric curriculum. It is the only university from a former
                                soviet state that is accredited in the United States of America.</p>
                            <a><span class="read_more" style="white-space:nowrap">Read more …</span></a>
                        </div>
                    </div>
                    <div class="meta">
                        <a class="custom-botton uni-find-button bg-blue-500" href="">Apply
                            Now</a><span class="sep"></span>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Bachelor Programs Near East University">Bachelor's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Master Programs Near East University">Master's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Phd Programs Near East University">Phd's</a>
                    </div>
                </div>
            </div>
        </div>
        <div class="item mse2-row row filterpage-row mb-4">
            <div class="item-content">
                <h3 class="title" data-label="University">
                    <h2 class="text-xl font-semibold p-3">4. Yerevan State Medical Universitya</h2>
                </h3>
                <div class="data">
                    <a class="image">
                        <img src="/assets/landing_new/img/armenia4.jpg">
                    </a>
                    <div class=" info">
                        <div class="text">
                            <div class="row" data-label="Students">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Number of
                                        Students:</span> 7000</h2>
                            </div>
                            <div class="row" data-label="City">
                                <h2 style="font-size: 187x; color: #000;"><span style="font-weight: bold;">City:</span>
                                    Yerevan</h2>
                            </div>
                            <div class="row" data-label="Foundation">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">Foundation
                                        Year:</span> 1920</h2>
                            </div>
                            <div class="row" data-label="Descriptionn">
                                <h2 style="font-size: 17px; color: #000;"><span style="font-weight: bold;">About
                                        University:</span></h2>
                            </div>
                            <p class="py-2" style="font-size:15px;">Yerevan State University is the oldest university in
                                Armenia. The university is located in the capital city, which it's named after, Yerevan.
                                with Yerevan State University being the largest university in Armenia, it has a
                                reputation of being the best university that one can study in Armenia.</p>
                            <a><span class="read_more" style="white-space:nowrap">Read more …</span></a>
                        </div>
                    </div>
                    <div class="meta">
                        <a class="custom-botton uni-find-button bg-blue-500" href="">Apply
                            Now</a><span class="sep"></span>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Bachelor Programs Near East University">Bachelor's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Master Programs Near East University">Master's</a>
                        <a class="custom-botton bg-blue-500" href=""
                            style="text-align: center;width: 100%;padding-left: 0px;padding-right: 0px; margin: 10px 0;"
                            title="Phd Programs Near East University">Phd's</a>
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
            event
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
