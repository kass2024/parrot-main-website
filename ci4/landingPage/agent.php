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
	<title>Apply for agent</title>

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
	<script>
		function checkOnlyOne(checkboxGroupName) {
			const checkboxes = document.querySelectorAll(`input[name="${checkboxGroupName}"]`);

			checkboxes.forEach(checkbox => {
				checkbox.addEventListener('change', function () {
					if (this.checked) {
						checkboxes.forEach(postal_box => {
							if (postal_box !== this) postal_box.checked = false;
						});
					}
				});
			});
		}

		window.onload = function () {
			checkOnlyOne('status');
			checkOnlyOne('occupation');
		}

	</script>
</body>

</html>