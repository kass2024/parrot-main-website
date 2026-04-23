import { Container } from "@/components/Container";

const recruitmentOrgs = [
  { name: "Global University System", href: "https://guscanada.com/" },
  { name: "Global Group of Education", href: "https://www.globalgroupofeducation.com/" },
  { name: "Apply Board", href: "https://www.applyboard.com/" },
  { name: "Global Academia", href: "https://apply.globalacademia.com/" },
  { name: "British Council (Agent Hub)", href: "https://agent-counsellor-ukhub.britishcouncil.org" },
  { name: "Agent Bee", href: "https://agentbee.net/" },
  { name: "Coursefinder.ai", href: "https://coursefinder.ai/" },
] as const;

const offices = [
  {
    country: "RWANDA",
    detail: "Town Center Building, Kigali",
    email: "infos@visaconsultantcanada.com",
  },
  { country: "KENYA", detail: "Embu Dallas, CFF Street", email: "info@visaconsultantcanada.co.ke" },
  { country: "GHANA", detail: "Ahinsah Estate - Kumasi", email: "admission@visaconsultantcanada.com" },
  { country: "ZAMBIA", detail: "Bonaventure, Lusaka", email: "infos@visaconsultantcanada.com" },
  { country: "TANZANIA", detail: "Ubungo District, Dar Es Salaam", email: "infos@visaconsultantcanada.com" },
  { country: "SOUTH KOREA", detail: "Suwon, Paldal-gu", phone: "+82 10 9862 0978" },
] as const;

export default function PartnershipUniversitiesPage() {
  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-black/60">
            Parthership Universities
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Partners of Parrot Canada Visa Consultant
          </h1>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4 text-sm leading-7 text-black/75">
              <div className="rounded-3xl bg-black/[0.02] p-6 ring-1 ring-black/5">
                <div className="text-sm font-black text-black">Mission</div>
                <p className="mt-2">
                  To recruit international students from East Africa, across all of Africa, and around the world.
                </p>
              </div>

              <div className="rounded-3xl bg-black/[0.02] p-6 ring-1 ring-black/5">
                <div className="text-sm font-black text-black">Services</div>
                <ul className="mt-2 list-disc pl-5 space-y-1">
                  <li>
                    <b>Admission Letter Application Assistance:</b> Helping students choose and apply to institutions.
                  </li>
                  <li>
                    <b>Visa Application Processing:</b> Ensuring accurate visa applications.
                  </li>
                  <li>
                    <b>Consultation Services:</b> Personalized guidance for every student.
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl bg-black/[0.02] p-6 ring-1 ring-black/5">
                <div className="text-sm font-black text-black">Training</div>
                <p className="mt-2">
                  We are being trained by <b>Global University System (GUS)</b>. This ongoing ICEF training has enabled
                  significant progress.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[var(--brand-primary)] p-6 text-white ring-1 ring-black/10">
                <div className="text-[11px] font-black uppercase tracking-[0.22em] text-white/55">
                  General contact
                </div>
                <div className="mt-3 space-y-1 text-sm text-white/80">
                  <div>
                    WhatsApp:{" "}
                    <a
                      className="font-black text-white underline"
                      href="https://wa.me/14382906688"
                      target="_blank"
                      rel="noreferrer"
                    >
                      +1-438-290-6688
                    </a>
                  </div>
                  <div>Phone: +1-263-588-5750</div>
                  <div>
                    Email:{" "}
                    <a className="font-black text-white underline" href="mailto:infos@visaconsultantcanada.com">
                      infos@visaconsultantcanada.com
                    </a>
                  </div>
                  <div>
                    Website:{" "}
                    <a
                      className="font-black text-white underline"
                      href="https://www.visaconsultantcanada.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      www.visaconsultantcanada.com
                    </a>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                  <div className="text-xs font-black uppercase tracking-[0.2em] text-white/60">
                    Target market
                  </div>
                  <div className="mt-2 text-sm text-white/80">We serve students worldwide.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl bg-black/[0.02] p-6 ring-1 ring-black/5">
              <div className="text-sm font-black text-black">Partnership with recruitment organizations</div>
              <ul className="mt-3 space-y-2 text-sm text-black/75">
                {recruitmentOrgs.map((o) => (
                  <li key={o.href}>
                    <a
                      href={o.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-black text-[var(--brand-accent)] hover:underline"
                    >
                      {o.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-black/[0.02] p-6 ring-1 ring-black/5">
              <div className="text-sm font-black text-black">OUR OFFICES</div>
              <div className="mt-3 space-y-3 text-sm text-black/75">
                {offices.map((o) => (
                  <div key={o.country} className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
                    <div className="font-black text-black">{o.country}</div>
                    <div className="mt-1">{o.detail}</div>
                    {"email" in o && o.email ? (
                      <div className="mt-1">
                        <a className="font-black text-[var(--brand-accent)] hover:underline" href={`mailto:${o.email}`}>
                          {o.email}
                        </a>
                      </div>
                    ) : null}
                    {"phone" in o && o.phone ? <div className="mt-1">{o.phone}</div> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-black/[0.02] p-6 ring-1 ring-black/5">
            <div className="text-sm font-black text-black">Unique selling points</div>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {[
                { title: "Expert guidance", body: "Deep understanding of international education systems." },
                { title: "Strong partnerships", body: "Ties with leading global educational institutions." },
                { title: "Comprehensive support", body: "From course selection to arrival abroad." },
              ].map((c) => (
                <div key={c.title} className="rounded-3xl bg-white p-5 ring-1 ring-black/5">
                  <div className="text-sm font-black text-black">{c.title}</div>
                  <div className="mt-2 text-sm leading-7 text-black/70">{c.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

