import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="mx-auto mt-2 text-center" style="width: 70%">
        <h2 class="bold text-2xl">VISA APPLICATION </h2>
        <div class="my-3">
            <p class="text-gray-700 fw_400 text-justify text-center"> A visa consultant in Canada and India is a professional or agency that offers expert guidance and assistance to individuals and businesses seeking to obtain visas for travel, work, study, or immigration in Canada and India.</p>
        </div>
    </div>

    <form class="form" enctype="multipart/form-data" METHOD="POST">

        <div class="progressbar">
            <div class="progress" id="progress"></div>
            <div class="progress-step progress-step-active" data-title="Intro"></div>
            <div class="progress-step" data-title="Overview"></div>
            <div class="progress-step" data-title="Personal Information "></div>
            <div class="progress-step" data-title="Academics & Address"></div>
        </div>

        <div class="form-step form-step-active">

            <div class="input-group">
                <label for="want_to_study">Do you want to study abroad for scholarship?</label>
                <span>Yes</span><input type="radio" name="want_to_study" value="Yes" required>
                <span>No</span><input type="radio" name="want_to_study" value="No" required>
            </div>
            <div class="input-group">
                <label for="interested">Are you interested in scholarship?</label>
                <span>I am interested</span><input type="radio" name="interested" value="Yes" required>
                <span>Not interested</span><input type="radio" name="interested" value="No" required>
            </div>
            <div class="">
                <a href="#" class="btn btn-next width-50 ml-auto">Next</a>
            </div>
        </div>

        <div class="form-step">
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
            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <a href="#" class="btn btn-next">Next</a>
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
                <input type="text" name="nationality" id="nationality">
            </div>
            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <a href="#" class="btn btn-next">Next</a>
            </div>
        </div>

        <div class="form-step">
            <div class="input-group">
                <label for="education_level">What is your level of education</label>
                <span>University Level</span><input type="radio" name="education_level" value="University Level"
                    required>
                <span>Secondary Level</span><input type="radio" name="education_level" value="Secondary Level" required>
                <div class="error" id="educationLevelError"></div>
            </div>

            <div class="input-group">
                <label for="location">Location</label>
                <input type="text" name="location" id="location">
            </div>

            <div class="input-group">
                <label for="countries">Select country where you want to study</label>
                <select name="countries" id="countries">
                    <option value="#" selected disabled>Select Country</option>
                    <option value="Armenia">ARMENIA</option>
                    <option value="Azerbaijan">AZERBAIJAN</option>
                    <option value="Azerbaijan">CYPRUS</option>
                    <option value="Azerbaijan">INDIA</option>
                    <option value="Azerbaijan">RUSSIA</option>
                    <option value="Turkey">TURKEY</option>
                </select>
            </div>

            <div class="input-group">
                <label for="program">Select program you want to apply for</label>
                <select name="program" id="program">
                    <option value="#" selected disabled>Select Program</option>
                    <option value="Bachelor">BACHELOR</option>
                    <option value="Masters">MASTERS</option>
                    <option value="PhD">PhD</option>
                </select>
            </div>

            <div class="input-group">
                <label for="transcript_doc">Certificate / Degree (Notified)</label>
                <input type="file" name="transcript_doc" accept=".jpg, .png">
            </div>
            <div class="input-group">
                <label for="academic_doc">Academic Transcripts (Notified)</label>
                <input type="file" name="academic_doc" accept=".jpg, .png">
            </div>
            <div class="input-group">
                <label for="id_passport">Your Valid Passport</label>
                <input type="file" name="id_passport" accept=".jpg, .png">
            </div>
            <div class="input-group">
                <label for="passport_pic">Your Photo Passport</label>
                <input type="file" name="passport_pic" accept=".jpg, .png">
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
            Abroad
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
