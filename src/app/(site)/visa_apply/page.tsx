import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="mx-auto mt-2 text-center" style="width: 70%">
    <h2 class="bold text-2xl">VISA APPLICATION FORM </h2>
    <div class="my-3">
      <p class="text-gray-700 fw_400 text-justify text-center">A visa consultant in Canada and India is a professional or agency that offers expert guidance and assistance to individuals and businesses seeking to obtain visas for travel, work, study, or immigration in Canada and India
                </p>
                
    </div>
  </div>

  <form class="form" id="" enctype="multipart/form-data" method="POST"
    action="">

    
      <div class="alert alert-danger">
        
      </div>
    
    
      <div class="alert alert-success">
        
      </div>
    

    <div class="progressbar">
      <div class="progress" id="progress"></div>
      <div class="progress-step progress-step-active" data-title="Overview"></div>
      <div class="progress-step" data-title="Personal Information"></div>
      <div class="progress-step" data-title="Academics"></div>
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
        <input type="text" name="nationality" id="nationality">
      </div>
      <div class="input-group">
        <label for="nationality">Country of Birth</label>
        <input type="text" name="countryofbirth" id="nationality">
      </div>
      <div class="input-group">
        <label for="nationality">Coutry of residence</label>
        <input type="text" name="cntryresidence" id="nationality">
      </div>
      <div class="btns-group">
        <a href="#" class="btn btn-prev">Previous</a>
        <a href="#" class="btn btn-next">Next</a>
      </div>
    </div>

    <div class="form-step">
      <!-- <div class="input-group">
        <label for="education_level">What is your highest level of education</label>
        <span>University Level</span><input type="radio" name="education_level" value="University Level" required>
        <span>Secondary Level</span><input type="radio" name="education_level" value="Secondary Level" required>
        <div class="error" id="educationLevelError"></div>
      </div> -->
        <div class="input-group">
        <label for="education_level">What is your highest level of Education?</label>
        <select name="education_level" id="education_level">
          <option value="" disabled selected>Select your level:</option>
          <option value="Bachelor">BACHELOR</option>
          <option value="Masters">MASTERS</option>
          <option value="Phd">PHD</option>
          
        </select>
        <div class="error" id="educationLevelError"></div>
      </div>
      <div class="input-group">
        <label for="major_field">Major Field</label>
        <input type="text" name="majorField" id="majorField">
      </div>

      <!-- <div class="input-group">
        <label for="secondary_level">Did you finish your secondary school</label>
        <span>Yes</span><input type="radio" name="secondary_level" value="YES" required>
        <span>No</span><input type="radio" name="secondary_level" value="NO" required>
        <div class="error" id="secondaryFinishedError"></div>
      </div>

      <div class="input-group">
        <label for="secondaryYear">If your answer is no, indicate your year of study at your high school?</label>
        <select name="secondaryYear" id="secondaryYear">
          <option value="" disabled selected>Select your year:</option>
          <option value="S3">S3</option>
          <option value="S4[LEVEL 3]">S4[LEVEL 3]</option>
          <option value="S4[LEVEL 4]">S4[LEVEL 4]</option>
          <option value="S6[LEVEL 5]">S6[LEVEL 5]</option>
        </select>
        <div class="error" id="secondaryYearError"></div>
      </div>

      <div class="input-group">
        <label for="universityGraduated">Did you graduate from university?</label>
        <span>Yes</span><input type="radio" name="universityGraduated" value="YES" required>
        <span>No</span><input type="radio" name="universityGraduated" value="NO" required>
        <div class="error" id="universityGraduatedError"></div>
      </div>

      <div class="input-group">
        <label for="universityYear">If your answer is no, indicate your year of study at your university?</label>
        <select name="universityYear" id="universityYear">
          <option value="" disabled selected>Select your year:</option>
          <option value="YEAR 1">YEAR 1</option>
          <option value="YEAR 2">YEAR 2</option>
          <option value="YEAR 3">YEAR 3</option>
          <option value="YEAR 4">YEAR 4</option>
          <option value="YEAR 5">YEAR 5</option>
        </select>
        <div class="error" id="universityYearError"></div>
      </div>

      <div class="input-group">
        <label for="school">Select school</label>
        <select name="school">
          <option value="" disabled selected>Select your school:</option>
          <option value="Kigali International Art College">Kigali International Art College - KIAC</option>
        </select>
        <div class="error" id="schoolError"></div>
      </div> -->
      <div class="btns-group">
        <a href="#" class="btn btn-prev">Previous</a>
        <a href="#" class="btn btn-next">Next</a>
      </div>
    </div>

    <!-- <div class="form-step">
      <div class="input-group">
        <label for="country">Country</label>
        <input type="text" name="country" required>
      </div>
      <div class="input-group">
        <label for="province">City</label>
        <input type="text" name="province" required>
      </div> -->
      <!-- <div class="input-group">
        <label for="district">District</label>
        <input type="text" name="district" required>
      </div>
      <div class="input-group">
        <label for="sector">Sector</label>
        <input type="text" name="sector" required>
      </div>
      <div class="input-group">
        <label for="familyInKigali">If you don't live in kigali city, do you have any of your family members in Kigali
          City?</label>
        <span>Yes</span><input type="radio" name="familyInKigali" value="Yes" required>
        <span>No</span><input type="radio" name="familyInKigali" value="No" required>
        <div class="error" id="familyInKigaliError"></div>
      </div> -->

      <!-- <div class="input-group">
        <label for="course">Select the Program you want to study</label>
        <select name="course" required>
          <option value="" disabled selected>Choose Program:</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Masters">Masters</option>
          <option value="Phd">Phd</option>
          <option value="Graphic Design">Graphic Design</option>
          <option value="Video Production">Video Production</option>
          <option value="Creative Art">Creative Art</option>
          <option value="Web design">Web design</option>
          <option value="Software Development">Software Development</option>
          <option value="Photography">Photography</option>
          <option value="Electronic Services">Electronic Services</option>
        </select>
        <div class="error" id="courseError"></div>
      </div> -->

      <!-- <div class="input-group">
        <label for="program">Choose Studying Program</label>
        <div>
          <input type="checkbox" id="day" name="program" value="Day" onclick="checkOnlyOne(this)"> Day<br>
          <input type="checkbox" id="night" name="program" value="Night" onclick="checkOnlyOne(this)"> Night<br>
          <input type="checkbox" id="weekend" name="program" value="Weekend" onclick="checkOnlyOne(this)"> Weekend<br>
          <div class="error" id="programError"></div>
        </div>
      </div> -->

      <!-- <div class="input-group">
        <label for="shift">Choose Shift</label>
        <select name="shift" required>
          <option selected disabled>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
        </select>
      </div>
      <div class="input-group">
        <label for="shift">Choose Level</label>
        <select name="level_to_study" required>
          <option selected disabled>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
          <option>
            
          </option>
        </select>
      </div> -->
      <div class="form-step">
      <div class="input-group">
        <label for="national_id">National Id Number</label>
        <input type="text" name="national_id">
      </div>
      <div class="input-group">
        <label for="national_id">Passport Number</label>
        <input type="text" name="passport_id">
      </div>
      <div class="input-group">
        <label for="course">Desired Immigration Country</label>
        <select name="immigrationCountry" required>
          <option value="" disabled selected>Choose Country:</option>
          <option value="China">China</option>
          <option value="India">India</option>
          <option value="Canada">Canada</option>
          
        </select>
        <div class="error" id="immigrationCountry"></div>
      </div> 
      <div class="input-group">
        <label for="visaType">Type of Visa</label>
        <select name="typeofvisa" required>
          <option value="" disabled selected>Choose type:</option>
          <option value="Study Visa">Study Visa</option>
          <option value="Visit Visa">Visit Visa</option>
     
          
        </select>
        <div class="error" id="immigrationCountry"></div>
      </div> 
      <div class="input-group">
        <label for="">Academic Degree</label>
        <input type="file" name="degree" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="">Academic Transcript</label>
        <input type="file" name="transcript" accept=".jpg, .png">
      </div>
      <div class="input-group">
        <label for="">Resume/Cv <span>optional</span></label>
        <input type="file" name="cv" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="">National Id</label>
        <input type="file" name="id" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="">Passport Photo</label>
        <input type="file" name="passport" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="">Birth Certificate</label>
        <input type="file" name="birthCertificate" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="">Marital Status Certificate</label>
        <input type="file" name="maritalStatusCertificate" accept=".jpg, .png, .pdf">
      </div>

      <!-- Parential Information -->
      <!-- <div class="input-group">
        <label for="fatherNames">Father Names</label>
        <input type="text" name="fatherNames">
      </div>
      <div class="input-group">
        <label for="fphone">Father Phone Number</label>
        <input type="tel" name="fphone" pattern="[0-9]{10}">
      </div>

      <div class="input-group">
        <label for="motherNames">Mother Names</label>
        <input type="text" name="motherNames">
      </div>

      <div class="input-group">
        <label for="mphone">Mother Phone Number</label>
        <input type="tel" name="mphone" pattern="[0-9]{10}">
      </div>

      <div class="input-group">
        <label for="gurdianNames">Guardian Names</label>
        <input type="text" name="gurdianNames">
      </div>

      <div class="input-group">
        <label for="gphone">Guardian Phone Number</label>
        <input type="tel" name="gphone" pattern="[0-9]{10}">
      </div> -->

      <div class="input-group">
        <label for="paymentMethod">Application Fee</label>
        <select name="paymentMethod">
          <option selected disabled>Choose payment method</option>
          <option value="Cash" name="paylater">Pay Later</option>
          <!-- <option value="PayPal">PayPal</option> -->
          <!-- <option value="Visa card">Visa card</option> -->
          <option value="Visa card" name="paynow">Pay Now</option>
        </select>
        <div class="error" id="paymentMethodError"></div>
      </div>
      <div class="btns-group">
        <a href="#" class="btn btn-prev">Previous</a>
        <input type="submit" value="Submit Application" class="btn" id="submitButton">
        <!-- <input type="submit" value="Submit Application" class="btn" id="submitButton"> -->
      </div>
    </div>
  </form>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            visa apply
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
