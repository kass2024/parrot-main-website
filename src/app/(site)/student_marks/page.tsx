import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="col-md-12" style="display: inline-block;">
	<div class="col-sm-12 col-md-5 col-lg-4">
		<div class="form-group pull-left" style="width: calc(100% - 160px)">
			<label>Enter student reg no</label>
			<input type="text" class="form-control" placeholder="Enter student reg no here" id="txt-regno-0">
			<label class="text-danger" id="lbl-error-0"></label>
		</div>
		<button class="btn btn-primary pull-left" style="max-width: 160px;margin-top: 27px" id="btn-get-student-0">
			Continue
		</button>
	</div>
	<hr class="full clearfix"/>
	<div class="no-data-0 full"
		 style="height: 400px;background: url('') no-repeat 50% 30px;background-size: 480px;">
		<p class="text-center">Please enter registration number and press continue</p>
	</div>
	<div class="dv-student-0 full" id="" style="display: none">
		<div class="col-sm-12 col-md-4 pull-left boxed">
			<img src="" style="width: 100px;float:left;margin-right: 10px;border-radius: 10px;
border: 1px solid;" id="img-student">
			<div style="width: calc(100% - 110px);float: left" class="student-info">
				<label id="lbl-name">Name: <strong></strong></label>
				<label id="lbl-regno">Regno: <strong></strong></label>
				<label id="lbl-gender">Gender: <strong></strong></label>
				<label id="lbl-mode">Mode: <strong></strong></label>
				<label id="lbl-phone">Parent phone: <strong></strong></label>
				<label id="lbl-department">Department: <strong></strong></label>
				<label id="lbl-class">Class: <strong></strong></label>
				<label id="lbl-school">School: <strong></strong></label>
				<label id="lbl-school-phone">School Phone: <strong></strong></label>
				<label id="lbl-discipline">Discipline marks: <strong></strong></label>
			</div>
		</div>
		<div class="col-sm-12 col-md-8 pull-left">
			<div class="boxed full" style="max-height: 500px; overflow: auto;">
				<div class="form-group pull-left">
					<label for="sl-year">Academic year</label>
					<select id="sl-year">
						<option selected disabled value="">Select academic year</option>
					</select>
				</div>
				<div class="form-group pull-left ml-2">
					<label for="sl-term">Term</label>
					<select id="sl-term">
						<option selected disabled value="">Select term</option>
						<option value="1">First term</option>
						<option value="2">Second term</option>
						<option value="3">Third term</option>
						<option value="4">Annual</option>
					</select>
				</div>
				<button class="btn btn-primary pull-left" style="padding: 6px 10px;margin-left: 10px"
						id="btn-get-marks-0">
					Fetch
				</button>
				<a href="#" target="_blank" class="btn btn-warning pull-left" style="padding: 6px 10px;color:darkorange;float: right;border: 1px solid;display: none"
						id="btn-generate-report">
					Generate full report
				</a>
				<label class="text-danger full" id="lbl-error-1"></label>
				<table class="table table-striped table-condensed table-marks" style="display: none">
					<thead>
						<tr>
							<th>Course</th>
							<th>Code</th>
							<th>CAT</th>
							<th>EXAM</th>
							<th>TOTAL</th>
						</tr>
					</thead>
					<tbody  style="min-height: 40px;  max-height: 300px; overflow: auto;">

					</tbody>
					<tfoot>

					</tfoot>
				</table>
			</div>
		</div>
	</div>
</div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            student marks
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
