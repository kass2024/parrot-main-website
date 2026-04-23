import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container py-4">
  <div class="d-flex align-items-center mb-3">
    <h4 class="mb-0">🗓️ Events Editor</h4>
    <button class="btn btn-primary ml-auto" id="addRow" type="button">Add Event</button>
  </div>

  
    <div class="alert alert-info"></div>
  

  
    <div class="alert alert-warning">
      Target file is not writable:<br><code></code><br>
      Please adjust permissions (e.g., <code>chmod 664</code>).
    </div>
  

  <form method="post" action="">
    
    <div id="rows">
      
        <div class="row-card draggable" draggable="true">
          <div class="row-head">
            <strong>Event</strong>
            <button type="button" class="btn btn-sm btn-outline-danger del-row">Remove</button>
          </div>
          <div class="form-row">
            <div class="form-group col-md-2">
              <label>ID (e.g. ev-4)</label>
              <input name="id[]" class="form-control" value="" required>
            </div>
            <div class="form-group col-md-6">
              <label>Title</label>
              <input name="title[]" class="form-control" value="" required>
            </div>
            <div class="form-group col-md-4">
              <label>Date</label>
              <input name="date[]" class="form-control" value="" placeholder="2025-09-18 16:00 (EAT)">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group col-md-4">
              <label>Location</label>
              <input name="location[]" class="form-control" value="">
            </div>
            <div class="form-group col-md-4">
              <label>Type</label>
              <input name="type[]" class="form-control" value="" placeholder="Webinar / Meeting / Info Session">
            </div>
            <div class="form-group col-md-4">
              <label>Badge</label>
              <input name="badge[]" class="form-control" value="" placeholder="New / Upcoming / Closed">
            </div>
          </div>

          <div class="form-group">
            <label>Action URL</label>
            <input name="action_url[]" class="form-control" value="" placeholder="https://...">
          </div>

          <div class="form-group">
            <label>Description (supports line breaks & ') ?>)</label>
            <textarea name="description[]" class="form-control mono"></textarea>
          </div>

          <div class="form-group">
            <label>Image/Video URLs (one per line)</label>
            <textarea name="images[]" class="form-control mono" placeholder="/assets/landing_new/img/example.jpg') ?>"></textarea>
            <small class="help">One per line. Supports images (.jpg/.png) and videos (.mp4/.webm/.ogg). You may use ') ?>.</small>
          </div>
        </div>
      

      
        <div class="row-card draggable" draggable="true">
          <div class="row-head">
            <strong>Event</strong>
            <button type="button" class="btn btn-sm btn-outline-danger del-row">Remove</button>
          </div>
          <div class="form-row">
            <div class="form-group col-md-2">
              <label>ID (e.g. ev-1)</label>
              <input name="id[]" class="form-control" placeholder="ev-1" required>
            </div>
            <div class="form-group col-md-6">
              <label>Title</label>
              <input name="title[]" class="form-control" placeholder="Event title" required>
            </div>
            <div class="form-group col-md-4">
              <label>Date</label>
              <input name="date[]" class="form-control" placeholder="2025-09-18 16:00 (EAT)">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group col-md-4">
              <label>Location</label>
              <input name="location[]" class="form-control" placeholder="Kigali Office & Live Stream">
            </div>
            <div class="form-group col-md-4">
              <label>Type</label>
              <input name="type[]" class="form-control" placeholder="Webinar">
            </div>
            <div class="form-group col-md-4">
              <label>Badge</label>
              <input name="badge[]" class="form-control" placeholder="New / Upcoming / Closed">
            </div>
          </div>

          <div class="form-group">
            <label>Action URL</label>
            <input name="action_url[]" class="form-control" placeholder="https://...">
          </div>

          <div class="form-group">
            <label>Description</label>
            <textarea name="description[]" class="form-control mono" placeholder="Write description..."></textarea>
          </div>

          <div class="form-group">
            <label>Image/Video URLs (one per line)</label>
            <textarea name="images[]" class="form-control mono" placeholder="/assets/landing_new/img/1.jpg') . "\n" . htmlspecialchars('/assets/landing_new/img/2.jpg') ?>"></textarea>
          </div>
        </div>
      
    </div>

    <div class="text-right">
      <button class="btn btn-success">Save & Update File</button>
    </div>
  </form>

  <hr class="my-4">
  <p class="help">
    Writes between <code>&lt;!-- EVENTS:START --&gt;</code> and <code>&lt;!-- EVENTS:END --&gt;</code> in:<br>
    <code></code><br>
    A backup is created on each save (<code>.bak-YYYYmmdd-HHMMSS</code>).
  </p>
</div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            events editor
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
