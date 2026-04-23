import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="mx-auto mt-2 text-center" style="width: 70%">
        <h2 class="bold text-2xl">KIAC PARTNERSHIP APPLICATION FORM</h2>
        <div class="my-3">
            <p class="text-gray-700 fw_400 text-justify text-center">Tell about you and your company</p>
        </div>
    </div>

    <form class="form" enctype="multipart/form-data" METHOD="POST">

        <div class="progressbar">
            <div class="progress" id="progress"></div>
            <div class="progress-step progress-step-active" data-title="Overview"></div>
            <div class="progress-step" data-title="Personal Information"></div>
            <div class="progress-step" data-title="Company Info "></div>
            <div class="progress-step" data-title="Address"></div>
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

            <div class="">
                <a href="#" class="btn btn-next width-50 ml-auto">Next</a>
            </div>
        </div>


        <div class="form-step">
            <div class="input-group">
                <label for="code">Area Code</label>
                <input type="text" name="code" required>
            </div>

            <div class="input-group">
                <label for="phone">Phone Number</label>
                <input type="tel" name="phone" required pattern="[0-9]{10}">
            </div>
            <div class="input-group">
                <label for="hear_about_us">How did you hear about us?</label>
                <select name="hear_about_us" id="hear_about_us">
                    <option value="#" selected disabled>--Select--</option>
                    <option value="socialMedia">Social media</option>
                    <option value="radio">Radio</option>
                    <option value="ourWebsite">Our Website</option>
                    <option value="onlineNews">Online News</option>
                    <option value="person">Person</option>
                </select>
            </div>
            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <a href="#" class="btn btn-next">Next</a>
            </div>
        </div>

        <div class="form-step">
            <div class="input-group">
                <label for="company">Your Company Name</label>
                <input type="text" name="company" required>
            </div>

            <div class="input-group">
                <label for="business">Type of Business</label>
                <input type="text" name="business" required>
            </div>

            <div class="input-group">
                <label for="interested">Are You Most Interested In?</label>
                <div>
                    <input type="checkbox" name="interested" value="Scholarship " onclick=checkOnlyOne(this)>Scholarship
                    on
                    Technical Short Courses<br>
                    <input type="checkbox" name="interested" value=" Internship " onclick=checkOnlyOne(this)>
                    Internship<br>
                    <input type="checkbox" name="interested" value=" Abroad " onclick=checkOnlyOne(this)> Study Abroad
                    <br>
                </div>
            </div>

            <div class="btns-group">
                <a href="#" class="btn btn-prev">Previous</a>
                <a href="#" class="btn btn-next">Next</a>
            </div>
        </div>

        <div class="form-step">
            <div class="input-group">
                <label for="street">Street Address</label>
                <input type="text" name="street" required>
            </div>

            <div class="input-group">
                <label for="addressline">Address Line 2</label>
                <input type="text" name="addressline" required>
            </div>

            <div class="input-group">
                <label for="city">City</label>
                <input type="text" name="city" required>
            </div>

            <div class="input-group">
                <label for="state">State / Province</label>
                <input type="text" name="state" required>
            </div>

            <div class="input-group">
                <label for="zip_code">Postal / Zip Code</label>
                <input type="text" name="zip_code" required>
            </div>

            <div class="input-group">
                <label for="website">Website</label>
                <input type="text" name="website" placeholder="http://www.example.com" required>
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
            partners
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
