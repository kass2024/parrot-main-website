import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<a href="#main" class="skip">Skip to main content</a>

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
  

  <!-- Tawk Chat (async, end of body) -->`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            E Learning
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
