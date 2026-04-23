import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<!-- Top bar Start -->
        <header id="header" class="header d-flex align-items-center">

    <div class="container-fluid container-xl d-flex align-items-center justify-content-between">

        <div class="top-bar">
            <div class="container-fluid">
                <div class="row">
                    <img src="/assets/landing_new/img/banner.jpg" style="width: 100%;height: 8rem;">
                </div>
                 <!-- ======= Header ======= -->
      <i class="mobile-nav-toggle mobile-nav-show bi bi-list"></i>
      <i class="mobile-nav-toggle mobile-nav-hide d-none bi bi-x"></i>

    </div>
  </header><!-- End Header -->
  <!-- Nav Bar Start -->
        <div class="nav">
            <div class="container-fluid">
                <nav class="navbar navbar-expand-md bg-dark navbar-dark">
                    <a href="#" class="navbar-brand">MENU</a>
                    <button type="button" class="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse justify-content-between" id="navbarCollapse">
                        <div class="navbar-nav mr-auto">
                            <a href="http://164.68.127.249/public/" class="nav-item nav-link active">Home</a>
                           
                            <a href="http://164.68.127.249" class="nav-item nav-link">Programs</a>
                            <a href="http://164.68.127.249" class="nav-item nav-link">KIAC AGENT</a>
                        <a href="http://164.68.127.249" class="nav-item nav-link">kiac life</a>
                            <a href="http://164.68.127.249" class="nav-item nav-link">Contact us</a>
                           
                        </div>
<!--                         <div class="navbar-nav ml-auto">
                           <a href="" class="btn-get-started">Login</a>&nbsp;
                        </div> -->
                    </div>
                </nav>
            </div>
        </div>
        <!-- Nav Bar End -->
        <br>

<section class="section swiper-container swiper-slider swiper-slider-2" id="home" data-loop="true" data-autoplay="50000"
		 data-simulate-touch="false" data-slide-effect="fade" style="">
	<div class="container-fluid">
		<div class="row justify-content-center">
			<div class="col-11 col-sm-9 col-md-9 col-lg-12 col-xl-12 text-center p-2 mt-3 mb-2 progress-card" style="margin-left:-5px;padding-left:30px;">
				<div class="card">
					
						<div  class="failedPay">
							<div class="row row justify-content-center">
								<div class="col-10">
									<p></p>
								</div>
							</div>
						</div>
							
						<div id="msform">
							<!-- progressbar -->
							<ul id="progressbar">
								<li id="personal" class="active"><strong>Personal</strong></li>
								<li id="payment" class=""><strong>Parent
										information</strong></li>
								<li id="complete" class="">
									<strong>Payment</strong></li>
								<li id="confirm" class="">
									<strong>Finish</strong></li>
							</ul><!-- fieldsets -->
							
								<form method="post" id="autoSave"
									  action=""
									  class="validates">
									<fieldset>
										<div class="form-card ">
											<div class="row">
												<div class="col-7">
													<h6 class="fs-title">Student self application.
												</div>
											</div>
											<div class="row">
												<div class="col-11">
													<div class="form-check">
														<input type="checkbox" class="form-check-input" id="confirmBox">
														<label class="form-check-label" for="confirmBox">Have you
															paid
															and
															have
															registration code ?</label>
													</div>
													<div class="row" id="currentApplicant" style="display: none">
														<div class="col-sm-12 col-md-9 col-lg-9">
															<div class="form-group">
																<label for="cc-payment" class="control-label mb-1">Fill
																	out
																	your
																	code to complete your registration</label>
																<input name="code" type="text" class="form-control"
																	   placeholder="Enter your code">
															</div>
														</div>
														<input type="button" name="search" id="searchBtn"
															   class="search-button"
															   value="Search"/>
													</div>
													<br>
													<h6 class="newApplicant">Fill this form to start new
														Application</h6>
													<hr class="newApplicant">
													<div class="newApplicant">
														<div class="form-group">
															<label for="cc-payment" class="control-label mb-1">School
																program</label>
															<select class="form-control" name="schoolProgram"
																	id="schoolProgram">
																<option disabled selected>-- Choose program --</option>
																<option value="2">REB</option>
																<option value="1">WDA</option>
																
															</select>
														</div>
														<div class="form-group">
															<label for="schoolOptions"
																   class="control-label mb-1">Schools</label>
															<select class="form-control" name="school"
																	id="schoolOptions">
																<option disabled selected>-- Choose school --</option>
															</select>
														</div>


														<div class="requirement-doc" style="display: none;
														border: 1px dashed orangered;padding: 10px;color: orangered;margin: 5px 0;">
															<h5 style="text-align: center"><a target="_blank"><i class="fa fa-exclamation-triangle"></i> Requirement document <i class="fa fa-exclamation-triangle"></i></a></h5>
															<p class="text-desc" style="text-align: center">Please make sure you read all requirement before continue </p>
														</div>
														<div  class="failedPay registration-error" style="display: none">
															<div class="row row justify-content-center">
																<div class="col-10">
																	<p></p>
																</div>
															</div>
														</div>
														<div class="registration-data" style="display: none">
															<div class="form-group">
																<label for="facultyOptions"
																	   class="control-label mb-1">Faculty</label>
																<select class="form-control" name="faculty"
																		id="facultyOptions">
																	<option disabled selected>-- Choose faculty --</option>
																</select>
															</div>
															<div class="form-group">
																<label for="departmentOptions" class="control-label mb-1">Department</label>
																<select class="form-control" name="department"
																		id="departmentOptions">
																	<option disabled selected>-- Choose department --
																	</option>
																</select>
															</div>
															<div class="form-group has-success">
																<label for="levelOptions"
																	   class="control-label mb-1">Level</label>
																<select class="form-control" name="level" required
																		id="levelOptions">
																	<option disabled selected>-- Choose Level --</option>
																</select>
															</div>
															<div class="form-group">
																<label for="cc-payment" class="control-label mb-1">First
																	name</label>
																<input required name="firstName" type="text"
																	   class="form-control" placeholder="First name">
															</div>
															<div class="form-group">
																<label for="cc-payment" class="control-label mb-1">Last
																	name</label>
																<input required name="lastName" type="text"
																	   class="form-control" placeholder="Last name">
															</div>
															<div class="form-group">
																<label for="cc-payment"
																	   class="control-label mb-1">Gender</label>
																<select class="form-control" name="gender" required>
																	<option disabled selected>-- Choose Gender --</option>
																	<option value="M">Male</option>
																	<option value="F">Female</option>
																</select>
															</div>
															<div class="form-group has-success">
																<label for="cc-name" class="control-label mb-1">Phone number
																	(Enter
																	parent's
																	phone if you don't have phone)</label>
																<input id="cc-name" name="phoneNumber"
																	   placeholder="Phone number"
																	   type="text"
																	   required
																	   class="form-control">
															</div>

															<div class="form-group has-success">
															<label for="cc-payment" class="control-label mb-1">Studying
																mode</label>
															<select class="form-control" name="studingMode">
																<option disabled selected>-- Choose mode --</option>
																<option value="0">Boarding</option>
																<option value="1">Day</option>
															</select>
														</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<input type="button" name="next" class="next action-button newApplicant"
											   value="Next" style="display:none;"/>
									</fieldset>
									<fieldset>
										<div class="form-card">

											<div class="form-group">
												<label for="cc-payment" class="control-label mb-1">Parent
													relationship</label>
												<select class="form-control" name="relationship" id="relationship"
														required>
													<option disabled selected>-- Choose relationship --</option>
													<option value="1">Father</option>
													<option value="2">Mother</option>
													<option value="3">Guardian</option>
												</select>
											</div>
											<div class="form-group">
												<label for="cc-payment" class="control-label mb-1">Names</label>
												<input id="cc-payment" name="parentNames" type="text"
													   class="form-control"
													   required>
											</div>
											<div class="form-group has-success">
												<label for="cc-name" class="control-label mb-1">Phone number</label>
												<input name="parentPhone" type="text" class="form-control" required>
											</div>
											<div class="form-group">
												<label for="cc-number" class="control-label mb-1">Email</label>
												<input name="email" type="email" class="form-control">
											</div>
										</div>
										<input type="button" name="next" class="next action-button" value="Next"/>
										<input
												type="button" name="previous" class="previous action-button-previous"
												value="Previous"/>
									</fieldset>
									<fieldset>
										<div class="form-card">
											<div class="row">
												<div class="col-7">
													<h5 class="fs-title" style="font-size: 16px">Total amount due is <strong id="registration_due">10,600 Rwf</strong></h5>
													<h6>Registration: <strong id="registration_amount">10,000 Rwf</strong></h6>
													<h6>Charges: <strong>600 Rwf</strong></h6>
												</div>
												<input type="hidden" name="applicationId">
												<input type="hidden" name="applicationSettings">
											</div>
											<div class="form-group has-success">
												<label for="cc-name" class="control-label mb-1">Phone number <span
															style="font-size: 10px;color: red !important;">*Phone number that will be used to pay using MTN MOMO</span></label>
												<input id="cc-name" name="momoPhoneNumber" required type="number"
													   class="form-control">
												<div class="form-check">
													<input type="checkbox" class="form-check-input" name="confirm"
														   id="exampleCheck1" onchange="agreeTerms()">
													<label class="form-check-label" for="exampleCheck1">I agree to the
														<a
																href="#">terms
															& conditions</a></label>
												</div>
												<div class="row justify-content-center">
													<button type="submit" class="btn btn-md btn-info" id="btn-pay" disabled>Pay</button>
												</div>
												<div id="pending" class="payment_pending">
													<div class="row row justify-content-center">
														<div class="col-10">
															<p>Complete payment on your phone and continue with your
																application, if you didn't receive payment popup dial
																*182*7*1#</p>
															<img src="/assets/images/loading.gif" alt="Pending">
														</div>
													</div>
												</div>

											</div>
										</div>
										<input type="button" name="previous"
											   class="previous action-button-previous finalPrev"
											   value="Previous"/>
									</fieldset>
								</form>
								
								<fieldset>
									<h5>UPLOAD ACADEMIC REPORT IN PDF FORMAT FOR YOUR LAST PREVIOUS ACADEMIC YEAR </h5>
									<ul>
										<li style="font-size: 10pt;text-align: left;border-bottom: 1px solid #cdcdcd;padding: 10px;">
											EXAMPLE 1 . For student of O'LEVEL upload all previous academic years of
											class
											you finish O'level
										</li>
										<li style="font-size: 10pt;text-align: left;border-bottom: 1px solid #cdcdcd;padding: 10px;">
											EXAMPLE 2 . For student of A'LEVEL upload all previous academic years of
											class
											you finish A'level and upload nation examination sleep PDF format BUT IF YOU
											NEED S4 only upload
											nation examination sleep PDF format
										</li>
									</ul>
									<form action="" class="dropzone"
										  id="myDropzone">
										<input name="applicationId" type="hidden" value=""/>
										<div class="fallback">
											<input name="file" type="file" multiple/>
										</div>
									</form>
									<button class="btn btn-primary" onclick="finishRegistration()">Finish registration
									</button>
								</fieldset>
								
								<fieldset>
									<div class="form-card">
										<div class="row justify-content-center">
											<h2 class="purple-text text-center" style="width: 100%;"><strong>SUCCESS
													!</strong></h2> <br>
											<div class="row justify-content-center">
												<div class="col-3"><img src="https://i.imgur.com/GwStPmg.png"
																		class="fit-image">
												</div>
											</div>
											<br><br>
											<div class="row justify-content-center">
												<div class="col-10 text-center">
													<h5 class="purple-text text-center">Your application is successfully
														received. <br>If you don't get sms in 24 hours call this number:
														0788319169</h5>
												</div>
											</div>
										</div>
									</div>
								</fieldset>
								
						</div>
						
				</div>
			</div>
		</div>
	</div>
	
		
		
		
	<!-- Footer Start -->
        <div class="footer" style="background: #091e35;color: white;">
            <div class="container-fluid">
                <div class="row">

                    <div class="col-lg-3 col-md-6">
                        <div class="footer-widget">
                            <img src="/assets/landing_new/img/kiac-logo.png" alt="Logo">
                        </div>
                    </div>

                    <div class="col-lg-3 col-md-6">
                        <div class="footer-widget">
                            <h2>Get in Touch</h2>
                            <div class="contact-info">
                                <p><i class="fa fa-map-marker"></i>4 KG 11 Ave, Kigali
                                YUSSA PLAZZA Building at 1st Floor</p>
                                <p><i class="fa fa-envelope"></i>info@kiac.ac.rw</p>
                                <p><i class="fa fa-phone"></i>+250 783 205 698</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-lg-3 col-md-6">
                        <div class="footer-widget">
                            <h2>Follow Us</h2>
                            <div class="contact-info">
                                <div class="social">
<a href="https://twitter.com/kiac_rwanda" target="_blank"><i class="fab fa-twitter"></i></a>
<a href="https://www.facebook.com/kiac.rw1" target="_blank"><i class="fab fa-facebook-f"></i></a>
<a href="https://www.linkedin.com/in/kigaliartcollege/" target="_blank"><i class="fab fa-linkedin-in"></i></a>
<a href="https://www.instagram.com/kiac_rwanda?" target="_blank"><i class="fab fa-instagram"></i></a>
<a href="https://www.youtube.com/channel/UClc_sPYUsjFGVgFGOi1k01g" target="_blank"><i class="fab fa-youtube"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-3 col-md-6">
                        <div class="footer-widget">
                            <h2>Usefull Links</h2>
                            <ul>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms & Condition</a></li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </div>
        <!-- Footer End -->
        <!-- Footer Bottom Start -->
        <div class="footer-bottom" style="background: #061429;">
            <div class="container text-center">
                <div class="row">
                    <div class="copyright">
                        <p class="navbar-text col-md-12 col-sm-12 col-xs-12">Copyright &copy; <a href="#">KIAC</a>. All Rights Reserved</p>
                    </div>

                   
                </div>
            </div>
        </div>
        <!-- Footer Bottom End -->
	<!-- 
	
	 -->
	
</section>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            application
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
