import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="mx-auto mt-2 text-center" style="width: 70%">
        <h2 class="bold text-2xl">KIAC INTERNSHIP APPLICATION FORM</h2>
        <div class="my-3">
            <p class="text-gray-700 fw_400 text-justify text-center">Tell about you, Education Background, Language
                Competence, Internship Duration, About Internship,
                Internship Goals and Expectations and References</p>
        </div>
    </div>

    <form class="form" enctype="multipart/form-data" METHOD="POST" action="">

        <div class="progressbar">
            <div class="progress" id="progress"></div>
            <div class="progress-step progress-step-active" data-title="Overview"></div>
            <div class="progress-step" data-title="Personal Information"></div>
            <div class="progress-step" data-title="Academics"></div>
            <div class="progress-step" data-title="About Internship"></div>
        </div>

        <div class="form-step form-step-active">
            <div class="input-group">
                <label for="firstName">First Name</label>
                <input type="text" name="firstName" required>
            </div>

            <div class="input-group">
                <label for="lastName">Last Name</label>
                <input type="text" name="lastName" required>
            </div>

            <div class="input-group">
                <label for="email">Email</label>
                <input type="email" name="email" required>
            </div>

            <div class="input-group">
                <label for="phone">Phone Number</label>
                <input type="tel" name="phone" required pattern="[0-9]{10}">
            </div>
            <div class="">
                <a href="#" class="btn btn-next width-50 ml-auto">Next</a>
            </div>
        </div>

        <div class="form-step">
            <div class="input-group">
                <label for="dob">Date of Birth</label>
                <input type="date" name="dob" id="dob" required />
            </div>
            <div class="input-group">
                <label for="gender">Gender</label>
                <span>Male</span><input type="radio" name="gender" value="Male" required>
                <span>Female</span><input type="radio" name="gender" value="Female" required>
                <div class="error" id="genderError"></div>
            </div>
            <div class="input-group">
                <label for="nationality">Nationality</label>
                <input type="text" name="nationality" id="nationality" required>
            </div>
            <div class="input-group">
                <label for="national_id">National ID Number</label>
                <input type="text" name="national_id" required>
            </div>
            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <a href="#" class="btn btn-next">Next</a>
            </div>
        </div>

        <div class="form-step">
            <div class="input-group">
                <label for="institution">Former Institution name</label>
                <input type="text" name="institution" required>
            </div>

            <div class="input-group">
                <label for="location">Location</label>
                <input type="text" name="location" id="location" required>
            </div>

            <div class="input-group">
                <label for="countries">Country</label>
                <select name="countries" id="countries" required>
                    <option selected disabled>Select Country</option>
                    <option>Rwanda</option>
                    <option>Armenia</option>
                    <option>Turkey</option>
                    <option>Poland</option>
                    <option>Cyprus</option>
                </select>
            </div>

            <div class="input-group">
                <label for="fieldOfStudy">Field of Study</label>
                <input type="text" name="fieldOfStudy" required>
            </div>
            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <a href="#" class="btn btn-next">Next</a>
            </div>
        </div>

        <div class="form-step">
            <div class="input-group">
                <label for="start_date">Desired Date to Start internship</label>
                <input type="date" name="start_date" required>
            </div>
            <div class="input-group">
                <label for="duration">Duration (in months)</label>
                <input type="text" name="duration" placeholder="Enter a Number(Not Exceeding 6 Months)" required>
            </div>
            <div class="input-group">
                <label for="course">Select your preferred area of work Department</label>
                <select name="course" id="course" required>
                    <option value="select" disabled selected>-Select Department-</option>
                    <option value="CCTV CAMERA">CCTV Camera</option>
                    <option value="Computer Hardware">Computer Hardware</option>
                    <option value="Music">Music</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Video Production">Video Production</option>
                    <option value="Creative Art">Creative Art</option>
                    <option value="Web design">Web design</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Photography">Photography</option>
                    <option value="Electronic Services">Electronic Services</option>
                </select>
            </div>
            <div class="input-group">
                <label for="career_plan">Career Plans</label>
                <textarea type="text" name="career_plan" placeholder="Please Elaborate" style="height:60px" required></textarea>
            </div>
            <div class="input-group">
                <label for="objective">What are your objectives in undertaking an intership with KIAC?</label>
                <textarea type="text" name="objective" placeholder="Please Elaborate" style="height:60px" required></textarea>
            </div>
            <div class="input-group">
                <label for="expectation">Describe your expactations during this internship</label>
                <textarea type="text" name="expectation" placeholder="Please Elaborate" style="height:60px" required></textarea>
            </div>

            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <input type="submit" value="Submit Application" class="btn" id="submitButton">
            </div>
        </div>
    </form>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            internship
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
