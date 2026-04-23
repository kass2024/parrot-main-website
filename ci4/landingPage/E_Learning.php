<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Basic -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>E‑Learning Platform | PARROT CANADA VISA CONSULTANT CO. LTD</title>
  <meta name="description" content="Learn anytime, anywhere with digital excellence. E‑learning programs and partnerships by PARROT CANADA VISA CONSULTANT CO. LTD." />

  <!-- Canonical & Social -->
  <link rel="canonical" href="https://www.visaconsultantcanada.com/" />
  <meta property="og:title" content="E‑Learning Platform | PARROT CANADA VISA CONSULTANT CO. LTD" />
  <meta property="og:description" content="Learn anytime, anywhere with digital excellence. Explore programs, partnerships, and flexible study options." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.visaconsultantcanada.com/" />
  <meta name="twitter:card" content="summary" />

  <!-- Colors -->
  <meta name="theme-color" content="#0a4fd6" />

  <style>
    /* ===== CSS Reset (minimal) ===== */
    *, *::before, *::after { box-sizing: border-box; }
    html:focus-within { scroll-behavior: smooth; }
    body { margin: 0; line-height: 1.6; text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; }
    img, svg { display: block; max-width: 100%; }
    a { text-decoration: none; }
    :focus-visible { outline: 3px solid var(--ring); outline-offset: 2px; }

    /* ===== Design Tokens ===== */
    :root{
      --brand: #0a4fd6;
      --brand-2: #0fb3ff;
      --ink: #0f172a;         /* headings */
      --muted: #475569;       /* body text */
      --bg: #f6f7fb;
      --card: #ffffff;
      --ring: rgba(15,179,255,.55);
      --shadow: 0 12px 40px rgba(2,6,23,.08);
      --radius: 18px;
      --container: 1180px;
    }
    @media (prefers-color-scheme: dark){
      :root{
        --ink:#e6e7ee; --muted:#bdc6d5; --bg:#0b1324; --card:#0f1a33;
        --shadow: 0 10px 28px rgba(0,0,0,.4);
      }
      body { color-scheme: dark; }
    }

    /* ===== Layout ===== */
    body { background: var(--bg); color: var(--muted); font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, Noto Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif; }
    .container { width: min(100%, var(--container)); margin-inline: auto; padding: clamp(16px, 2.5vw, 28px); }

    /* Skip link */
    .skip { position:absolute; left:-999px; top:0; background:#fff; color:#000; padding:.6rem 1rem; border-radius:8px; box-shadow:var(--shadow); }
    .skip:focus { left: 12px; z-index: 1000; }

    /* ===== Header / Hero ===== */
    header.site {
      position: relative; isolation: isolate; overflow: clip;
      background:
        radial-gradient(1200px 600px at 90% -10%, rgba(255,255,255,.18), transparent 40%),
        linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%);
      color: #fff;
    }
    .brandbar { display:flex; align-items:center; justify-content:space-between; gap:12px; }
    .brandbar .logo { display:flex; align-items:center; gap:.6rem; font-weight:800; letter-spacing:.2px; }
    .brandbar .logo .dot { width:12px; height:12px; border-radius:999px; background:#fff; opacity:.9; }
    .brandbar a { color:#fff; opacity:.95; }
    .brandbar a:hover { text-decoration: underline; }

    .hero {
      padding-block: clamp(36px, 8vw, 88px);
      display:grid;
      gap: 14px;
    }
    .hero h1 {
      margin: 0;
      font-size: clamp(1.6rem, 3.2vw + .8rem, 3rem);
      line-height: 1.2;
    }
    .hero p.lead {
      margin: 0;
      font-size: clamp(1rem, 1.2vw + .6rem, 1.25rem);
      opacity: .98;
    }

    /* ===== Cards / Sections ===== */
    .grid-2 { display:grid; gap: clamp(16px, 2vw, 24px); grid-template-columns: 1fr; }
    @media (min-width: 860px){ .grid-2 { grid-template-columns: 1fr 1fr; } }

    section.card {
      background: var(--card);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      border: 1px solid rgba(2,6,23,.06);
      padding: clamp(18px, 2.2vw, 28px);
    }
    section.card h2, section.card h3 { color: var(--ink); margin-top: 0; }
    section.card p, section.card li { color: var(--muted); font-size: clamp(.95rem, .35vw + .9rem, 1.05rem); }
    .badge {
      display:inline-flex; align-items:center; height:30px; padding:0 .75rem; border-radius:999px;
      background: rgba(15,179,255,.1); color: var(--brand); font-weight:700; border:1px solid var(--ring);
    }

    .list {
      list-style: none; padding:0; margin: .6rem 0 0 0; display:grid; gap:.7rem;
    }
    .list li { display:grid; grid-template-columns: 24px 1fr; gap:.6rem; align-items:start; }
    .check svg { width: 24px; height: 24px; }
    .note {
      background: #ecf7ff; color:#0b2b52; border-left: 5px solid var(--brand);
      padding: 1rem; border-radius: 12px; margin-top: 1rem;
    }
    @media (prefers-color-scheme: dark){
      .note { background: rgba(15,179,255,.08); color:#cfeaff; }
    }

    /* Partnership list styling */
    .school-list { columns: 1; column-gap: 24px; padding-left: 18px; }
    .school-list li { break-inside: avoid; margin-bottom: .45rem; }
    @media (min-width: 900px){ .school-list { columns: 2; } }

    /* Buttons & links */
    .btn {
      display:inline-block; margin-top: 10px; padding: 12px 16px; border-radius: 12px;
      background: var(--brand); color: #fff; font-weight: 800;
      box-shadow: 0 6px 18px rgba(10,79,214,.28);
      transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
    }
    .btn:hover, .btn:focus-visible { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(10,79,214,.36); }

    /* Footer */
    footer.site {
      margin-top: 28px; background:#0e152b; color:#c7d2fe;
    }
    footer .container { padding-block: 28px; }
    footer a { color:#9fd1ff; text-decoration: underline; }

    /* Reveal animation (intersection observer) */
    .reveal { opacity: 0; transform: translateY(14px); }
    .reveal.in { opacity: 1; transform: none; transition: opacity .6s ease, transform .6s ease; }
    @media (prefers-reduced-motion: reduce){
      .reveal, .reveal.in { opacity: 1; transform: none; transition: none; }
    }

    /* Cookie banner (lightweight) */
    .cookie {
      position: fixed; inset: auto 12px 12px 12px; z-index: 40;
      background: var(--card); color: var(--muted); border:1px solid rgba(2,6,23,.08);
      box-shadow: var(--shadow); padding: 12px 14px; border-radius: 14px; display: none;
    }
    .cookie.show { display: grid; gap: 10px; }
    .cookie .row { display:flex; align-items:center; gap:10px; }
    .cookie .actions { display:flex; gap:8px; }
    .cookie button { border:0; padding:10px 12px; border-radius: 10px; cursor:pointer; font-weight:700; }
    .cookie .ok { background: var(--brand); color:#fff; }
    .cookie .no { background: #e5e7eb; color:#111827; }
  </style>
</head>
<body>
  <a href="#main" class="skip">Skip to main content</a>

  <!-- ===== Header & Hero ===== -->
  <header class="site">
    <div class="container brandbar">
      <div class="logo" aria-label="PARROT CANADA VISA CONSULTANT CO. LTD">
        <span class="dot" aria-hidden="true"></span>
        <span>PARROT CANADA VISA CONSULTANT CO. LTD</span>
      </div>
      <nav aria-label="Top navigation">
        <a href="#about">About</a> · <a href="#benefits">Benefits</a> · <a href="#partnerships">Partnerships</a> · <a href="#contact">Contact</a>
      </nav>
    </div>

    <div class="container hero">
      <h1>Welcome to E‑Learning at PARROT CANADA VISA CONSULTANT CO. LTD</h1>
      <p class="lead">Learn Anytime, Anywhere with Digital Excellence</p>
    </div>
  </header>

  <main id="main">
    <div class="container grid-2">
      <!-- About -->
      <section id="about" class="card reveal" aria-labelledby="about-title">
        <h2 id="about-title">About E‑Learning</h2>
        <p>
          E‑learning, also known as electronic learning, refers to the use of digital technologies and the internet to
          deliver educational content, training, or courses to learners. It allows individuals to learn at their own
          pace, place, and time, often through interactive multimedia resources such as videos, quizzes, virtual
          classrooms, and online discussion forums.
        </p>
        <p style="margin-top:.8rem"><span class="badge">Targeted Universities</span></p>
        <p style="margin-top:.4rem">
          Our targeted universities are <strong>Université Africaine Franco‑Arabe (UPAFA)</strong>, <strong>DPHU</strong>, and
          <strong>IST BURKINA FASO</strong> — globally recognized institutions whose degrees are quickly accepted by U.S. and
          Canadian universities, including those eligible for student loan programs.
        </p>
      </section>

      <!-- Benefits -->
      <section id="benefits" class="card reveal" aria-labelledby="benefits-title">
        <h2 id="benefits-title">The Best of E‑Learning</h2>
        <ul class="list">
          <li class="check">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
            <span>Earn degrees without leaving your job — as soon as possible, the important thing is to fulfill your academic activities on time.</span>
          </li>
          <li class="check">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
            <span>Balance education with personal and professional commitments.</span>
          </li>
          <li class="check">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
            <span>Access world‑class education from anywhere in the world.</span>
          </li>
        </ul>
        <div class="note" role="note">
          This flexibility makes these universities ideal for working professionals seeking to upskill and achieve
          academic goals without compromising their careers.
        </div>
      </section>
    </div>

    <!-- Strategic Partnership -->
    <section class="container card reveal" aria-labelledby="sp-title">
      <h2 id="sp-title">Strategic Partnership</h2>
      <p class="badge" aria-hidden="true">Parrot Canada × DPHU</p>
      <p class="partnership">
        Parrot Canada Visa Consultant Co. Ltd is pleased to announce a collaborative agreement with DPHU to enhance
        e‑learning, global student recruitment and program management.
      </p>
      <h3>Key Highlights of the Partnership</h3>
      <ul class="list" style="margin-top:.6rem">
        <li class="check"><svg viewBox="0 0 24 24"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
          <span><strong>Global Student Recruitment:</strong> Facilitating access to DPHU programs worldwide.</span></li>
        <li class="check"><svg viewBox="0 0 24 24"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
          <span><strong>Comprehensive Program Support:</strong> Managing orientations, face‑to‑face sessions, and program administration.</span></li>
        <li class="check"><svg viewBox="0 0 24 24"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
          <span><strong>Commitment to Quality:</strong> Robust curricula and regular evaluations.</span></li>
        <li class="check"><svg viewBox="0 0 24 24"><path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z"/></svg>
          <span><strong>Shared Vision:</strong> Accessible, high‑quality online education that empowers students globally.</span></li>
      </ul>
    </section>

    <!-- DPHU Profile -->
    <section class="container card reveal" aria-labelledby="profile-title">
      <h2 id="profile-title">DPHU Profile in Summary</h2>
      <p>
        Distant Production House University (DPHU), approved in the Democratic Republic of Congo, offers a wide range of
        Bachelor’s, Master’s, and PhD programs. It maintains an extensive network of partner universities worldwide
        (<a href="https://dphu.org/#toggle-id-10" target="_blank" rel="noopener noreferrer">view partners</a>).
        The university’s governance is managed by highly qualified staff
        (<a href="https://dphu.ac.cd/university-governance/" target="_blank" rel="noopener noreferrer">view governance</a>)
        and extends operations through recruitment centers in Europe (Finland) and the USA (Delaware).
      </p>
      <p>
        Additionally, DPHU collaborates with the Reflexion Center of United Nations
        (<a href="https://www.crn-nations.org/etats-membres" target="_blank" rel="noopener noreferrer">view member states</a>).
        The university also publishes a scientific review, “University Without Borders,” where researchers from Anglophone
        and Francophone countries share their findings
        (<a href="https://rufso.ac.cd/journal/rjsse/" target="_blank" rel="noopener noreferrer">view journal</a>).
      </p>
      <p><a href="https://www.dphu.ac.cd" class="btn" target="_blank" rel="noopener noreferrer">Learn More About DPHU</a></p>
    </section>

    <!-- Government Universities List (DRC) -->
    <section id="partnerships" class="container card reveal" aria-labelledby="gov-title">
      <h2 id="gov-title">Exciting Partnership News: DPHU Collaborates with Government Universities in DRC</h2>
      <p>DPHU has formed partnerships with <strong>22</strong> government universities across the Democratic Republic of Congo, opening doors for students to access top‑tier education. Below is the list of partner universities:</p>
      <ul class="school-list">
        <li>Université Catholique Don Peti Peti à Kinshasa</li>
        <li>ISTM Don Peti Peti</li>
        <li>ISTM Ankoro</li>
        <li>ISTM Révérend Bokundoa</li>
        <li>ISPT Goma</li>
        <li>ISIG‑Lukula</li>
        <li>Université Simon Kimbangu de Bukavu</li>
        <li>Institut Supérieur Pédagogique de Mukedi</li>
        <li>ISDR Kongolo</li>
        <li>Université de Lisala</li>
        <li>ISTM Manono</li>
        <li>Université de Manono</li>
        <li>Université de Kalemie</li>
        <li>ISTM Kongolo</li>
        <li>ISP Kalemie</li>
        <li>ISP Kongolo</li>
        <li>ISP Manono</li>
        <li>ISP Nyunzu</li>
        <li>ISDR Kabalo</li>
        <li>ISDR Moba</li>
        <li>ISHP Kalemie</li>
        <li>ISEA Kongolo</li>
      </ul>
      <p><a href="https://www.dphu.ac.cd" class="btn" target="_blank" rel="noopener noreferrer">Learn More About Our Partnerships</a></p>
    </section>
  </main>

  <!-- Footer -->
  <footer id="contact" class="site" role="contentinfo">
    <div class="container">
      <p style="margin:0 0 .4rem 0; font-weight:700; color:#fff">Contact us</p>
      <p style="margin:.2rem 0">DPHU: <a href="https://www.dphu.ac.cd" target="_blank" rel="noopener noreferrer">www.dphu.ac.cd</a> · Email: <a href="mailto:info@dphu.fi">info@dphu.fi</a></p>
      <p style="margin:.2rem 0">Parrot Canada Visa Consultant Co. Ltd: <a href="https://www.visaconsultantcanada.com" target="_blank" rel="noopener noreferrer">www.visaconsultantcanada.com</a> · Email: <a href="mailto:infos@visaconsultantcanada.com">infos@visaconsultantcanada.com</a></p>
      <p style="margin:.6rem 0 0 0">&copy; 2024 PARROT CANADA VISA CONSULTANT CO. LTD. All rights reserved.</p>
    </div>
  </footer>

  <!-- Cookie Banner -->
  <div class="cookie" id="cookie">
    <div class="row">
      <strong>Cookies & Chat</strong>
    </div>
    <div>We use cookies and a third‑party chat (Tawk.to) to improve your experience. See our privacy policy for details.</div>
    <div class="actions">
      <button class="ok" id="cookie-ok" type="button" aria-label="Accept cookies">Accept</button>
      <button class="no" id="cookie-no" type="button" aria-label="Decline cookies">Decline</button>
    </div>
  </div>

  <!-- JS: reveal + cookie + Tawk (moved to end for performance) -->
  <script>
    // Smooth reveal
    (function () {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')); return;
      }
      const io = new IntersectionObserver((entries)=>entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -10% 0px', threshold:.1});
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    })();

    // Cookie banner
    (function(){
      const key='pcvc_cookie_ok';
      const box=document.getElementById('cookie');
      if(!localStorage.getItem(key)){ box.classList.add('show'); }
      const ok=()=>{ localStorage.setItem(key,'1'); box.remove(); };
      const no=()=>{ box.remove(); }; // keep minimal; integrate your real policy as needed
      document.getElementById('cookie-ok').addEventListener('click', ok);
      document.getElementById('cookie-no').addEventListener('click', no);
    })();
  </script>

  <!-- Tawk Chat (async, end of body) -->
  <script>
    var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
    (function(){
      var s1=document.createElement("script"), s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src="https://embed.tawk.to/6707887acec6d0125df476cc/1i9qmq8ju";
      s1.charset="UTF-8";
      s1.setAttribute("crossorigin","anonymous");
      s0.parentNode.insertBefore(s1,s0);
    })();
  </script>
</body>
</html>
