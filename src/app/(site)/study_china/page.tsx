import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container mx-auto p-3">
        <div class="py-4 rounded-lg big-p text-center">
            <h1 class="text-2xl font-bold mb-2">Study in China</h1>
            <p class="text-gray-700 main-p">
                70-79% China Admission rate 2023
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Apply to study in China</h2>
            <div class="grid grid-cols-1" style="">
                <div class="container w-full">
                    <div class="grid grid-cols-1 py-4 rounded-md" style="background-color: #f0f2f5; margin: 1em -1em;">
                        <div id="top-section-course-uni" class="col-span-2 md:col-span-1 fancy" style="">
                            <form action="">
                                <div class="grid grid-cols-1 md:grid-cols-3">
                                        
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
    <div class="list container mse2_results">
        <div class="item mse2-row row filterpage-row mb-4">
                <div class="data">
                    <a class="image">
                        <img src="/assets/landing_new/img/armenia.jpg">
                    </a>
                    <div class=" info">
                        <div class="text">
                            <div class="row" data-label="Students">
                               
                            </div>
                            <div class="row" data-label="City">
                                
                            </div>
                            <div class="row" data-label="Foundation">
                               
                            </div>
                            <div class="row" data-label="Descriptionn">
                                
                            </div>
                            <p class="py-2" style="font-size:15px;">Study in China on Chinese Government Scholarships:- (CGS) CSC Scholarships are awarded by Chinese Scholarship Council (CSC) to international students in Chinese universities affiliated with CSC. CSC Scholarships online application system or admission process is started from December to April every year (generally). But the Last date to apply in different University is different for China Scholarships. CSC Scholarships online application is very important for scholarships applicant.
There are 274 Chinese universities offering scholarships for international students every year. The list of universities under Chinese government scholarship is available in the download section. The Study Chinese in China also available under scholarship. There are many universities offering Chinese language scholarships in China and MBBS in China.&nbsp;<br><br>PARROT CANADA VISA CONSULTANT COMPANY FACILITATE YOU TO GET PARTIAL AND  FULL FUNDED CHINESE SCHOLARSHIP THROUGHOUT THE CHINESE SCHOLARSHIP COUNCIL (CSC) FOR MORE INFORMATION VISIT THIS LINK </p>
                    <a class="read-more-link" href="https://www.chinesescholarshipcouncil.com/" target="_blank">Read more...</a> 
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
       
                   
                </div>
            </div>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            study china
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
