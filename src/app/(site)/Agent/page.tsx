import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="mx-auto mt-2 text-center" style="width: 70%">
		<h2 class="bold text-2xl">KIAC AGENT APPLICATION FORM</h2>
		<div class="my-3">
			<p class="text-gray-700 fw_400 text-justify text-center">Please tell us about You, Current Address, Current
				Occupation and
				Educational Qualification & Enclose notified/certified copy</p>
		</div>
	</div>

	<form class="form" enctype="multipart/form-data" METHOD="POST">

		<div class="progressbar">
			<div class="progress" id="progress"></div>
			<div class="progress-step progress-step-active" data-title="Overview"></div>
			<div class="progress-step" data-title="Personal Information"></div>
			<div class="progress-step" data-title="Address"></div>
			<div class="progress-step" data-title="Occupation"></div>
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
				<label for="nationality">Nationality</label>
				<input type="text" name="nationality" required>
			</div>

			<div class="input-group">
				<label for="gender">Gender</label>
				<span>Male</span><input type="radio" name="gender" value="Male" required>
				<span>Female</span><input type="radio" name="gender" value="Female" required>
				<div class="error" id="genderError"></div>
			</div>

			<div class="input-group">
				<label for="academic_doc">Academic Transcripts (Notified)</label>
				<input type="file" name="academic_doc" accept=".jpg, .png">
			</div>
			<div class="input-group">
				<label for="id_passport">Your Valid Passport/ID</label>
				<input type="file" name="id_passport" accept=".jpg, .png">
			</div>
			<div class="input-group">
				<label for="status">Status</label>
				<div>
					<input type="checkbox" name="status" value=" Single " onclick=checkOnlyOne(this)> Single<br>
					<input type="checkbox" name="status" value=" Married " onclick=checkOnlyOne(this)> Married<br>
					<input type="checkbox" name="status" value=" Widow " onclick=checkOnlyOne(this)> Widow<br>
					<input type="checkbox" name="status" value=" Divorced " onclick=checkOnlyOne(this)>
					Divorced<br>
					<input type="checkbox" name="status" value=" Separated " onclick=checkOnlyOne(this)>
					Separated<br>
				</div>
			</div>
			<div class="btns-group">
				<a href="#" class="btn btn-prev">Previous</a>
				<a href="#" class="btn btn-next">Next</a>
			</div>
		</div>

		<div class="form-step">

			<div class="input-group">
				<label for="postal_box">Postal Box</label>
				<input type="text" name="postal_box" required>
			</div>
			<div class="input-group">
				<label for="district">District/City</label>
				<input type="text" name="district" required>
			</div>
			<div class="input-group">
				<label for="province">Province</label>
				<input type="text" name="province" required>
			</div>
			<div class="input-group">
				<label for="country">Country</label>
				<input type="text" name="country" required>
			</div>
			<div class="input-group">
				<label for="fax">Fax</label>
				<input type="text" name="fax" required>
			</div>
			<div class="btns-group">
				<a href="#" class="btn btn-prev">Previous</a>
				<a href="#" class="btn btn-next">Next</a>
			</div>
		</div>

		<div class="form-step">

			<div class="input-group">
				<label for="occupation">Current Occupation</label>
				<div>
					<input type="checkbox" name="occupation" value=" Student " onclick=checkOnlyOne(this)>
					Student<br>
					<input type="checkbox" name="occupation" value=" Wage Earner " onclick=checkOnlyOne(this)> Wage
					Earner<br>
					<input type="checkbox" name="occupation" value=" Self Employed " onclick=checkOnlyOne(this)>
					Self
					Employed<br>
					<input type="checkbox" name="occupation" value=" Job Seeker " onclick=checkOnlyOne(this)> Job
					Seeker<br>
					<input type="checkbox" name="occupation" value=" Without job " onclick=checkOnlyOne(this)>
					Without
					Job<br>
				</div>
			</div>

			<div class="input-group">
				<label for="level">Education Level</label>
				<select name="level" required>
					<option value="" disabled selected>Select level</option>
					<option value="secondary">Secondary</option>
					<option value="school">School</option>
					<option value="undergraduate">Undergraduate</option>
					<option value="graduate">Graduate</option>
					<option value="research">Research</option>
				</select>
				<div class="error" id="courseError"></div>
			</div>

			<div class="input-group">
				<label for="fieldDegree">Field/Degree</label>
				<input type="text" name="fieldDegree" required>
			</div>
			<div class="input-group">
				<label for="specialization">Specialization Awarded</label>
				<input type="text" name="specialization" required>
			</div>

			<div class="input-group">
				<label for="year">Year of Award</label>
				<input type="text" name="year" required>
			</div>
			<div class="input-group">
				<label for="institution">Institution/University</label>
				<input type="text" name="institution" required>
			</div>
			<div class="input-group">
				<label for="place">Place</label>
				<input type="text" name="place" required>
			</div>
			<div class="input-group">
				<label for="grade">Grade obtained</label>
				<input type="text" name="grade" required>
			</div>
			<div class="input-group">
				<label for="certificate">Enclose notified/certified copy</label>
				<input type="file" name="certificate" required>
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
            Agent
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
