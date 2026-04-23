<?php
include('header.php');
?>
<!DOCTYPE html>
<html lang="en">

<head> <script type="text/javascript">
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6707887acec6d0125df476cc/1i9qmq8ju';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
</script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Apply To Study And Work Abroad</title>

  <style>
    :root {
      --primary-color: rgb(11, 78, 179) !important;
    }

    label {
      display: block;
      margin-bottom: 0.1rem;
      width: 100%;
    }

    input[type="text"],
    input[type="file"],
    input[type="email"],
    input[type="tel"],
    input[type="date"],
    select {
      display: block !important;
      width: 100% !important;
      padding: 0.7rem !important;
      border: 1px solid #ccc !important;
      border-radius: 0.25rem !important;
    }

    input[type="text"]:focus,
    input[type="file"]:focus,
    input[type="email"]:focus,
    input[type="tel"]:focus,
    input[type="date"]:focus,
    select:focus {
      outline: 1px solid #3B82F6;
      border: none !important;
    }

    input[type="radio"] {
      margin-right: 30px;
    }

    input[type="checkbox"] {
      margin-right: 5px;

    }

    input[type="radio"],
    input[type="checkbox"] {
      transform: scale(1);
    }

    span {
      margin-right: 5px;
    }

    .width-50 {
      width: 50%;
    }

    .ml-auto {
      margin-left: auto;
    }

    .text-center {
      text-align: center;
    }

    .progressbar {
      position: relative;
      display: flex;
      justify-content: space-between;
      counter-reset: step;
      margin: 2rem 0 4rem;
    }

    .progressbar::before,
    .progress {
      content: "";
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      height: 4px;
      width: 100%;
      background-color: #dcdcdc;
      z-index: -1;
    }

    .progress {
      background-color: var(--primary-color);
      width: 0%;
      transition: 0.3s;
    }

    .progress-step {
      width: 2.1875rem;
      height: 2.1875rem;
      background-color: #dcdcdc;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .progress-step::before {
      counter-increment: step;
      content: counter(step);
    }

    .progress-step::after {
      content: attr(data-title);
      position: absolute;
      top: calc(100% + 0.5rem);
      font-size: 0.85rem;
      color: #666;
    }

    .progress-step-active {
      background-color: var(--primary-color);
      color: #f3f3f3;
    }

    .form {
      width: clamp(520px, 40%, 430px) !important;
      font-family: Montserrat, "Segoe UI", Tahoma, Geneva, Verdana, sans-serif !important;
      margin: 10px auto;
      border: 1px solid #ccc;
      border-radius: 0.35rem;
      padding: 1.5rem 2rem;
    }

    .form-step {
      display: none;
      transform-origin: top;
      animation: animate 0.5s;
    }

    .form-step-active {
      display: block;
    }

    .input-group {
      margin: 2rem 0;
    }

    @keyframes animate {
      from {
        transform: scale(1, 0);
        opacity: 0;
      }

      to {
        transform: scale(1, 1);
        opacity: 1;
      }
    }

    .btns-group {
      display: grid !important;
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 1.5rem !important;
    }

    .btn {
      padding: 0.75rem !important;
      display: block !important;
      text-decoration: none !important;
      background-color: var(--primary-color) !important;
      color: #f3f3f3 !important;
      text-align: center !important;
      border-radius: 0.25rem !important;
      cursor: pointer !important;
      transition: 0.3s !important;
    }

    .btn:hover {
      box-shadow: 0 0 0 2px #fff, 0 0 0 3px var(--primary-color) !important;
    }

    h2.bold {
      color: #036e9d;
    }

    p.fw_400 {
      font-size: 16px;
    }
  </style>
</head>

<body class="bg-gray-200">

  <div class="mx-auto mt-2 text-center" style="width: 70%">
    <h2 class="bold text-2xl">STUDY AND WORK ABROAD APPLICATION </h2>
    <div class="my-3">
      <p class="text-gray-700 fw_400 text-justify text-center">you can
                explore study abroad opportunities with scholarships that cover 90% of your expenses. We specialize in
                providing guidance and support to students interested in studying in India, Canada, China, and
                Schengen countries.</p>
                
    </div>
  </div>

  <form class="form" id="" enctype="multipart/form-data" method="POST"
    action="<?= base_url('student_application_form'); ?>">

    <?php if (!empty(session()->getFlashData('error'))): ?>
      <div class="alert alert-danger">
        <?= session()->getFlashData('error'); ?>
      </div>
    <?php endif; ?>
    <?php if (!empty(session()->getFlashData('success'))): ?>
      <div class="alert alert-success">
        <?= session()->getFlashData('success'); ?>
      </div>
    <?php endif; ?>

    <div class="progressbar">
      <div class="progress" id="progress"></div>
      <div class="progress-step progress-step-active" data-title="Overview"></div>
      <div class="progress-step" data-title="Personal Information"></div>
      <div class="progress-step" data-title="Academics"></div>
      <div class="progress-step" data-title="Address"></div>
      <div class="progress-step" data-title="Documents"></div>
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
        <input type="tel" name="phone" required>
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
        <label for="country_of_birth">Country of Birth</label>
        <input type="text" name="country_of_birth" id="country_of_birth">
      </div>
      <div class="input-group">
        <label for="country_of_residence">Current Residence Country</label>
        <input type="text" name="country_of_residence" id="country_of_residence">
      </div>
      <div class="btns-group">
        <a href="#" class="btn btn-prev">Previous</a>
        <a href="#" class="btn btn-next">Next</a>
      </div>
    </div>
    <div class="form-step">
    <!-- <div class="form-step">
      <div class="input-group">
        <label for="education_level">What is your Highest level of education</label>
        <span>University Level</span><input type="radio" name="education_level" value="University Level" required>
        <span>Secondary Level</span><input type="radio" name="education_level" value="Secondary Level" required>
        <div class="error" id="educationLevelError"></div>
      </div> -->
      <div class="input-group">
       <label for="education_level">Select your Highest education level</label>
        <select name="education_level" id="education_level">
          <option value="" disabled selected>Select your level:</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Masters">Masters</option>
          <option value="Phd">Phd</option>
          <option value="professional Course">Professional Courses/Certificate</option>
          
        </select>
        <div class="error" id="educationLevelError"></div>
      </div>
    <div class="input-group">
        <label for="major_field">Major Field</label>
        <input type="text" name="majorField" required>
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

    <div class="form-step">
      <!-- <div class="input-group">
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
            <?= lang("app.selectStudyingShift"); ?>
          </option>
          <option>
            <?= lang("app.shift1"); ?>
          </option>
          <option>
            <?= lang("app.shift2"); ?>
          </option>
          <option>
            <?= lang("app.shift3"); ?>
          </option>
          <option>
            <?= lang("app.shift4"); ?>
          </option>
          <option>
            <?= lang("app.weekendShift"); ?>
          </option>
        </select>
      </div>
      <div class="input-group">
        <label for="shift">Choose Level</label>
        <select name="level_to_study" required>
          <option selected disabled>
            <?= lang("app.selectLevel"); ?>
          </option>
          <option>
            <?= lang("app.level1"); ?>
          </option>
          <option>
            <?= lang("app.level2"); ?>
          </option>
          <option>
            <?= lang("app.level3"); ?>
          </option>
          <option>
            <?= lang("app.level4"); ?>
          </option>
          <option>
            <?= lang("app.level5"); ?>
          </option>
          <option>
            <?= lang("app.shortCourse"); ?>
          </option>
        </select>
      </div> -->

      <div class="input-group">
        <label for="national_id">National ID Number</label>
        <input type="text" name="national_id">
      </div>
      <div class="input-group">
        <label for="passport_no">Passport Number</label>
        <input type="text" name="passport_no">
      </div>
      <div class="input-group">
        <label for="passport_no">Select your Desired Immigration Country</label>
        <select name="immigration_country" id="immigration_country">
          <option value="" disabled selected>Select country:</option>
          <option value="Canada">Canada</option>
          <option value="India">India</option>
          <option value="China">China</option>
          
        </select>
        <div class="error" id="immigrationCountry"></div>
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
      <div class="btns-group">
        <a href="#" class="btn btn-prev">Previous</a>
        <a href="#" class="btn btn-next">Next</a>
      </div>
    </div>
    <div class="form-step">
      <div class="input-group">
        <label for="">Academic Transcript</label>
        <input type="file" name="transcript" accept=".jpg, .png, .pdf" required>
      </div>
      <div class="input-group">
        <label for="">Passport Photo</label>
        <input type="file" name="passport" accept=".jpg, .png" required>
      </div>
      <div class="input-group">
        <label for="">Academic Degree</label>
        <input type="file" name="degree" accept=".jpg, .png, .pdf" required>
      </div>
      <div class="input-group">
        <label for="">Resume/Cv</label>
        <input type="file" name="cv" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="">Recommendation Letters</label>
        <input type="file" name="recommendation1" accept=".jpg, .png, .pdf">
        <input type="file" name="recommendation2" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Valid Passport</label>
        <input type="file" name="passport_document" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">National Id</label>
        <input type="file" name="national_id_image" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Birth Certificate</label>
        <input type="file" name="birth_certificate" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Marital Status Certificate</label>
        <input type="file" name="statuscerticate" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">English Certificate <span>If applicable</span></label>
        <input type="file" name="english_certificate" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Motication Letter</label>
        <input type="file" name="motivation_letter" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Research Proposal <span>For masters and Phd</span></label>
        <input type="file" name="research_proposal" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Physical Examination <span>for china applicants</span></label>
        <input type="file" name="physical_examination" accept=".jpg, .png, .pdf">
      </div>
       <div class="input-group">
        <label for="">Non criminal records <span>For china applicants</span></label>
        <input type="file" name="criminal_record" accept=".jpg, .png, .pdf">
      </div>
      <div class="input-group">
        <label for="paymentMethod">Application Fee</label>
        <select name="paymentMethod">
          <option selected disabled>Choose payment method</option>
          <option value="paylater">Pay Later</option>
          <!-- <option value="PayPal">PayPal</option> -->
          <!-- <option value="Visa card">Visa card</option> -->
          <option value="paynow" >Pay Now</option>
        </select>
        <div class="error" id="paymentMethodError"></div>
      </div>
      <div class="btns-group">
        <a href="#" class="btn btn-prev">Previous</a>
        <input type="submit" value="Submit Application" class="btn" id="submitButton">
        <!-- <input type="submit" value="Submit Application" class="btn" id="submitButton"> -->
      </div>
    </div>
  </form>

  <?php
  include('footer.php');
  ?>

</body>

<script>
  const prevBtns = document.querySelectorAll(".btn-prev");
  const nextBtns = document.querySelectorAll(".btn-next");
  const progress = document.getElementById("progress");
  const formSteps = document.querySelectorAll(".form-step");
  const progressSteps = document.querySelectorAll(".progress-step");

  let formStepsNum = 0;

  nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      formStepsNum++;
      updateFormSteps();
      updateProgressbar();
    });
  });

  prevBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      formStepsNum--;
      updateFormSteps();
      updateProgressbar();
    });
  });

  function updateFormSteps() {
    formSteps.forEach((formStep) => {
      formStep.classList.contains("form-step-active") &&
        formStep.classList.remove("form-step-active");
    });

    formSteps[formStepsNum].classList.add("form-step-active");
  }

  function updateProgressbar() {
    progressSteps.forEach((progressStep, idx) => {
      if (idx < formStepsNum + 1) {
        progressStep.classList.add("progress-step-active");
      } else {
        progressStep.classList.remove("progress-step-active");
      }
    });

    const progressActive = document.querySelectorAll(".progress-step-active");

    progress.style.width =
      ((progressActive.length - 1) / (progressSteps.length - 1)) * 100 + "%";
  }
</script>

</html>