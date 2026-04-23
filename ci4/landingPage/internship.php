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
    <title>Apply For Internship</title>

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
        select,
        textarea {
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
        select:focus,
        textarea:focus {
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
        <h2 class="bold text-2xl">KIAC INTERNSHIP APPLICATION FORM</h2>
        <div class="my-3">
            <p class="text-gray-700 fw_400 text-justify text-center">Tell about you, Education Background, Language
                Competence, Internship Duration, About Internship,
                Internship Goals and Expectations and References</p>
        </div>
    </div>

    <form class="form" enctype="multipart/form-data" METHOD="POST" action="<?= base_url('internship_application'); ?>">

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
    </form>
    <?php
    include('footer.php');
    ?>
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
</body>

</html>