import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container">

  <!-- Header -->
  <div class="text-center mb-4">
    <img src="logo1.png" alt="Parrot Canada Visa" class="brand-logo">
    <h2 class="text-success fw-bold">Parrot Canada Visa Consultant Company</h2>
    <p class="text-muted mb-0">Schools & Universities Partnership Management</p>
  </div>

  <!-- Back to Dashboard -->
  <div class="mb-3 text-end">
    <a href="admin-dashboard.php" class="dashboard-btn">
      <i class="bi bi-arrow-left-circle me-1"></i> Back to Dashboard
    </a>
  </div>

  <!-- Add School -->
  <div class="card shadow-lg mb-4">
    <div class="card-header">Add New School</div>
    <div class="card-body p-3">
      <form id="schoolForm">
        <div class="row g-2">

          <div class="col-md-6">
            <label class="form-label">School Name</label>
            <input type="text" name="school_name" class="form-control form-control-sm" required>
          </div>

          <!-- ⭐ WEBSITE ADDED -->
          <div class="col-md-6">
            <label class="form-label">School Website</label>
            <input type="text" name="school_website" class="form-control form-control-sm" placeholder="https://example.com">
          </div>

          <div class="col-md-4">
            <label class="form-label">Category</label>
            <select name="category" class="form-select form-select-sm">
              <option>High School</option>
              <option>Public University</option>
              <option>Rwanda Polytechnic</option>
              <option>Private University</option>
              <option>Abroad</option>
            </select>
          </div>

          <div class="col-md-2">
            <label class="form-label">Status</label>
            <select name="status" class="form-select form-select-sm">
              <option>TARGETED</option>
              <option>REQUESTED</option>
              <option>APPROVED</option>
            </select>
          </div>

        </div>

        <div class="text-end mt-3">
          <button type="submit" class="btn btn-parrot px-3">
            <i class="bi bi-save2 me-1"></i> Save School
          </button>
        </div>

      </form>
    </div>
  </div>

  <!-- School List -->
  <div class="card shadow-sm">
    <div class="card-header bg-success text-white text-center">School List</div>

    <div class="card-body table-responsive">
      <table id="schoolTable" class="table table-striped align-middle table-sm">
        <thead>
          <tr>
            <th>#</th>
            <th>School Name</th>

            <!-- ⭐ WEBSITE COLUMN ADDED -->
            <th>Website</th>

            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody id="schoolList">
          <tr><td colspan="6" class="text-muted text-center">Loading...</td></tr>
        </tbody>
      </table>
    </div>

  </div>

</div> <!-- END container -->

<!-- Edit Modal -->
<div class="modal fade" id="editModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">

      <div class="modal-header bg-success text-white">
        <h5 class="modal-title">Edit School</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <div class="modal-body">
        <form id="editForm">

          <input type="hidden" name="id" id="edit_id">

          <div class="mb-3">
            <label class="form-label">School Name</label>
            <input type="text" name="school_name" id="edit_school_name" class="form-control">
          </div>

          <!-- ⭐ WEBSITE FIELD IN EDIT MODAL -->
          <div class="mb-3">
            <label class="form-label">School Website</label>
            <input type="text" name="school_website" id="edit_school_website" class="form-control">
          </div>

          <div class="mb-3">
            <label class="form-label">Category</label>
            <select name="category" id="edit_category" class="form-select">
              <option>High School</option>
              <option>Public University</option>
              <option>Rwanda Polytechnic</option>
              <option>Private University</option>
              <option>Abroad</option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label">Status</label>
            <select name="status" id="edit_status" class="form-select">
              <option>TARGETED</option>
              <option>REQUESTED</option>
              <option>APPROVED</option>
            </select>
          </div>

          <div class="text-end">
            <button type="submit" class="btn btn-parrot px-4">
              <i class="bi bi-check-circle me-2"></i> Save Changes
            </button>
          </div>

        </form>
      </div>

    </div>
  </div>
</div>

<!-- JS Logic -->`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            schools
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
