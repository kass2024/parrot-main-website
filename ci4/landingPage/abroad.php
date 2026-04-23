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
    <title>Apply For Visa</title>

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