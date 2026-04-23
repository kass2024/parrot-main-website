<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Events Editor (no DB)</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet"
        href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css">
  <style>
    body{background:#f7f7fb}
    .row-card{border:1px solid #e5e7eb;border-radius:12px;padding:12px;margin-bottom:12px;background:#fff}
    .row-head{display:flex;align-items:center;gap:8px;margin-bottom:8px}
    .del-row{margin-left:auto}
    textarea{min-height:96px}
    .mono{font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;}
    .help{font-size:.85rem;color:#6b7280}
    .draggable{cursor:grab}
    /* drag feedback */
    .dragging{opacity:.6}
  </style>
</head>
<body>
<div class="container py-4">
  <div class="d-flex align-items-center mb-3">
    <h4 class="mb-0">🗓️ Events Editor</h4>
    <button class="btn btn-primary ml-auto" id="addRow" type="button">Add Event</button>
  </div>

  <?php if(session()->getFlashdata('msg')): ?>
    <div class="alert alert-info"><?= esc(session()->getFlashdata('msg')) ?></div>
  <?php endif; ?>

  <?php if(!$writable): ?>
    <div class="alert alert-warning">
      Target file is not writable:<br><code><?= esc($targetFile) ?></code><br>
      Please adjust permissions (e.g., <code>chmod 664</code>).
    </div>
  <?php endif; ?>

  <form method="post" action="<?= site_url('admin/events-editor/save') ?>">
    <?= csrf_field() ?>
    <div id="rows">
      <?php if (!empty($events)): foreach($events as $ev): ?>
        <div class="row-card draggable" draggable="true">
          <div class="row-head">
            <strong>Event</strong>
            <button type="button" class="btn btn-sm btn-outline-danger del-row">Remove</button>
          </div>
          <div class="form-row">
            <div class="form-group col-md-2">
              <label>ID (e.g. ev-4)</label>
              <input name="id[]" class="form-control" value="<?= esc($ev['id']) ?>" required>
            </div>
            <div class="form-group col-md-6">
              <label>Title</label>
              <input name="title[]" class="form-control" value="<?= esc($ev['title']) ?>" required>
            </div>
            <div class="form-group col-md-4">
              <label>Date</label>
              <input name="date[]" class="form-control" value="<?= esc($ev['date']) ?>" placeholder="2025-09-18 16:00 (EAT)">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group col-md-4">
              <label>Location</label>
              <input name="location[]" class="form-control" value="<?= esc($ev['location']) ?>">
            </div>
            <div class="form-group col-md-4">
              <label>Type</label>
              <input name="type[]" class="form-control" value="<?= esc($ev['type']) ?>" placeholder="Webinar / Meeting / Info Session">
            </div>
            <div class="form-group col-md-4">
              <label>Badge</label>
              <input name="badge[]" class="form-control" value="<?= esc($ev['badge']) ?>" placeholder="New / Upcoming / Closed">
            </div>
          </div>

          <div class="form-group">
            <label>Action URL</label>
            <input name="action_url[]" class="form-control" value="<?= esc($ev['action_url']) ?>" placeholder="https://...">
          </div>

          <div class="form-group">
            <label>Description (supports line breaks & <?= htmlspecialchars('<?= base_url(); ?>') ?>)</label>
            <textarea name="description[]" class="form-control mono"><?= esc($ev['description']) ?></textarea>
          </div>

          <div class="form-group">
            <label>Image/Video URLs (one per line)</label>
            <textarea name="images[]" class="form-control mono" placeholder="<?= htmlspecialchars('<?= base_url(); ?>assets/landing_new/img/example.jpg') ?>"><?= esc($ev['images']) ?></textarea>
            <small class="help">One per line. Supports images (.jpg/.png) and videos (.mp4/.webm/.ogg). You may use <?= htmlspecialchars('<?= base_url(); ?>') ?>.</small>
          </div>
        </div>
      <?php endforeach; endif; ?>

      <?php if (empty($events)): // starter empty row ?>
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
            <textarea name="images[]" class="form-control mono" placeholder="<?= htmlspecialchars('<?= base_url(); ?>assets/landing_new/img/1.jpg') . "\n" . htmlspecialchars('<?= base_url(); ?>assets/landing_new/img/2.jpg') ?>"></textarea>
          </div>
        </div>
      <?php endif; ?>
    </div>

    <div class="text-right">
      <button class="btn btn-success">Save & Update File</button>
    </div>
  </form>

  <hr class="my-4">
  <p class="help">
    Writes between <code>&lt;!-- EVENTS:START --&gt;</code> and <code>&lt;!-- EVENTS:END --&gt;</code> in:<br>
    <code><?= esc($targetFile) ?></code><br>
    A backup is created on each save (<code>.bak-YYYYmmdd-HHMMSS</code>).
  </p>
</div>

<script>
// Container for all rows
const rows = document.getElementById('rows');

// Template for a new row
function rowTemplate(){
  return `
  <div class="row-card draggable" draggable="true">
    <div class="row-head">
      <strong>Event</strong>
      <button type="button" class="btn btn-sm btn-outline-danger del-row">Remove</button>
    </div>
    <div class="form-row">
      <div class="form-group col-md-2">
        <label>ID (e.g. ev-4)</label>
        <input name="id[]" class="form-control" placeholder="ev-4" required>
      </div>
      <div class="form-group col-md-6">
        <label>Title</label>
        <input name="title[]" class="form-control" placeholder="Event title" required>
      </div>
      <div class="form-group col-md-4">
        <label>Date</label>
        <input name="date[]" class="form-control" placeholder="2025-09-25 10:00 (EAT)">
      </div>
    </div>

    <div class="form-row">
      <div class="form-group col-md-4">
        <label>Location</label>
        <input name="location[]" class="form-control" placeholder="Kigali Office & Live Stream">
      </div>
      <div class="form-group col-md-4">
        <label>Type</label>
        <input name="type[]" class="form-control" placeholder="Webinar / Meeting">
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
      <textarea name="images[]" class="form-control mono" placeholder="<?= htmlspecialchars('<?= base_url(); ?>assets/landing_new/img/example.jpg') ?>"></textarea>
      <small class="help">One per line (supports .mp4 video too).</small>
    </div>
  </div>`;
}

// Add Row
document.getElementById('addRow').addEventListener('click', () => {
  rows.insertAdjacentHTML('beforeend', rowTemplate());
});

// Remove Row (event delegation, works for existing & future rows)
rows.addEventListener('click', (e) => {
  const btn = e.target.closest('.del-row');
  if (!btn) return;
  const card = btn.closest('.row-card');
  if (card) card.remove();
});

// --- Drag & drop reordering ---
let dragging = null;

rows.addEventListener('dragstart', (e) => {
  const card = e.target.closest('.row-card');
  if (!card) return;
  dragging = card;
  card.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  // some browsers require dataTransfer to be set
  e.dataTransfer.setData('text/plain', 'dragging');
});

rows.addEventListener('dragend', (e) => {
  const card = e.target.closest('.row-card');
  if (card) card.classList.remove('dragging');
  dragging = null;
});

rows.addEventListener('dragover', (e) => {
  if (!dragging) return;
  e.preventDefault(); // allow drop
  const after = getDragAfterElement(rows, e.clientY);
  if (after == null) {
    rows.appendChild(dragging);
  } else {
    rows.insertBefore(dragging, after);
  }
});

function getDragAfterElement(container, y) {
  const els = [...container.querySelectorAll('.row-card:not(.dragging)')];
  return els.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
}
</script>
</body>
</html>
