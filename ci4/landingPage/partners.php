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
    <title>Apply For Partnership</title>
    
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