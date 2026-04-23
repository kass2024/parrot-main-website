import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container">
        <h1>Study in Germany Guide</h1>

        <p>Studying in Germany can be a fantastic opportunity due to the country's high-quality education system, diverse cultural experiences, and relatively low tuition fees compared to other countries. Here's an overview of what you need to know if you're considering studying in Germany:</p>

        <div class="content-section">
            <h2>1. Types of Institutions</h2>
            <ul>
                <li><strong>Universities:</strong> Focus on theoretical knowledge and research. They offer a wide range of courses, including humanities, sciences, engineering, and social sciences.</li>
                <li><strong>Universities of Applied Sciences (Fachhochschulen):</strong> Focus on practical and professional education, particularly in fields like engineering, business, and social sciences.</li>
                <li><strong>Colleges of Art, Film, and Music:</strong> Specialized institutions offering courses in the arts, including music, fine arts, and film.</li>
            </ul>
        </div>

        <div class="content-section">
            <h2>2. Popular Fields of Study</h2>
            <ul>
                <li>Engineering</li>
                <li>Computer Science</li>
                <li>Business and Management</li>
                <li>Social Sciences</li>
                <li>Medicine</li>
                <li>Arts and Humanities</li>
            </ul>
        </div>

        <div class="content-section">
            <h2>3. Tuition Fees</h2>
            <p>Public universities in Germany typically do not charge tuition fees for undergraduate programs. However, there might be a small semester fee (usually between €150-€300) that covers administrative costs and includes a public transportation ticket. Private universities may charge tuition fees, which vary depending on the institution and program.</p>
        </div>

        <div class="content-section">
            <h2>4. Language Requirements</h2>
            <p><strong>German-Taught Programs:</strong> Most undergraduate programs are taught in German, so proficiency in the language is often required. The TestDaF or DSH are common exams to prove German language proficiency.</p>
            <p><strong>English-Taught Programs:</strong> Many master's programs and some undergraduate programs are offered in English, especially in fields like engineering and business. For these, you'll need to provide proof of English proficiency through tests like TOEFL or IELTS.</p>
        </div>

        <div class="content-section">
            <h2>5. Admission Requirements</h2>
            <ul>
                <li>A recognized secondary school diploma or equivalent.</li>
                <li>Proof of language proficiency (German or English, depending on the program).</li>
                <li>For some programs, entrance exams or interviews might be required.</li>
                <li>A well-prepared application including a CV, motivation letter, and sometimes letters of recommendation.</li>
            </ul>
        </div>

        <div class="content-section">
            <h2>6. Application Process</h2>
            <p>Applications for most programs can be made through the university's online portal or through a centralized system like Uni-Assist. The application deadlines vary by university and program but generally fall around mid-July for the winter semester and mid-January for the summer semester.</p>
        </div>

        <div class="content-section">
            <h2>7. Visa and Residence Permit</h2>
            <p>Non-EU students will need a student visa to study in Germany. This usually requires proof of admission to a German university, proof of sufficient financial means, and health insurance. After arriving in Germany, you'll need to apply for a residence permit at the local immigration office.</p>
        </div>

        <div class="content-section">
            <h2>8. Cost of Living</h2>
            <p>The cost of living in Germany varies by city but typically ranges between €700 and €1,200 per month, including rent, food, transportation, and other expenses. Some cities like Munich and Frankfurt are more expensive, while others like Leipzig and Dresden are more affordable.</p>
        </div>

        <div class="content-section">
            <h2>9. Scholarships and Financial Aid</h2>
            <p>There are several scholarship opportunities available for international students, including the DAAD (German Academic Exchange Service) scholarships, Erasmus+ scholarships, and others offered by universities and private organizations.</p>
        </div>

        <div class="content-section">
            <h2>10. Work Opportunities</h2>
            <p>International students are allowed to work part-time during their studies (usually up to 120 full days or 240 half days per year). Many universities have career centers that can help students find internships or part-time jobs related to their field of study.</p>
        </div>

        <div class="content-section">
            <h2>11. Post-Graduation Opportunities</h2>
            <p>After graduating, international students can apply for an 18-month job-seeking visa to find employment related to their field of study. Germany is known for its strong job market, particularly in engineering, IT, and healthcare sectors.</p>
        </div>

        <div class="content-section">
            <h2>12. Cultural Experience</h2>
            <p>Germany offers a rich cultural experience with a history that spans thousands of years, vibrant cities, diverse landscapes, and a variety of festivals and events throughout the year. Learning German, even if your course is in English, can enhance your experience and open up more opportunities.</p>
        </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            study Germany
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
