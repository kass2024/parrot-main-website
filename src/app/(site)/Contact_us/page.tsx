import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="container">
    <h1 class="contact-header"><i class="fas fa-headset"></i> Contact Us</h1>

    <!-- Success or Error Messages -->
    
        <div class="alert alert-success text-center"></div>
    
        <div class="alert alert-danger text-center"></div>
    

    <div class="row">
        <!-- Contact Form -->
        <div class="col-md-6">
            <form class="contact-form" method="POST" action="">
                <input type="text" name="name" placeholder="Your Name" required>
                <input type="email" name="email" placeholder="Your Email" required>
                <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
                <button type="submit" name="send">Send Message</button>
            </form>
        </div>

                <!-- Office Contacts -->
        <div class="col-md-6">
            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/rw.png" class="flag-icon-img" alt="RW">RWANDA - Kigali</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Town Center Building (near Simba Supermarket), 2nd Floor, Door: F2B-022C, Nyarugenge</p>
                <p><i class="fas fa-envelope text-primary"></i> infos@visaconsultantcanada.com</p>
                <p><i class="fas fa-phone-alt text-success"></i> +250 788 284 544 , +250 789 515 593</p>
            </div>

            <!-- RWANDA - MUSANZE -->
            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/rw.png" class="flag-icon-img" alt="RW">RWANDA - Musanze</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Rubanda House, Near Bus Station, 3rd Floor, NM 153 Street, Musanze City</p>
                <p><i class="fas fa-phone-alt text-success"></i>
                    +250 785 569 141, +250 780 320 970,<br>
                    +250 782 102 752, +250 783 314 265
                </p>
            </div>

            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/ke.png" class="flag-icon-img" alt="KE">KENYA</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Embu Dallas, CFF Street</p>
                <p><i class="fas fa-envelope text-primary"></i> info@visaconsultantcanada.co.ke</p>
                <p><i class="fas fa-phone-alt text-success"></i> +254 798 854944, +254 745 277231</p>
            </div>

            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/gh.png" class="flag-icon-img" alt="GH">GHANA</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Ahinsah Estate - Kumasi</p>
                <p><i class="fas fa-envelope text-primary"></i> admission@visaconsultantcanada.com</p>
                <p><i class="fas fa-phone-alt text-success"></i> +233 59 340 0478</p>
            </div>

            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/zm.png" class="flag-icon-img" alt="ZM">ZAMBIA</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Plot No. 40, Saint Francis Road, Bonaventure, LUSAKA</p>
                <p><i class="fas fa-envelope text-primary"></i> infos@visaconsultantcanada.com</p>
                <p><i class="fas fa-phone-alt text-success"></i> +260 972 968 285</p>
            </div>

            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/tz.png" class="flag-icon-img" alt="TZ">TANZANIA</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Dar Es Salaam Region, Ubungo District, Ward Mbezi, Postal Code 16113, Mbezi Luis</p>
                <p><i class="fas fa-envelope text-primary"></i> infos@visaconsultantcanada.com</p>
                <p><i class="fas fa-phone-alt text-success"></i> +1-263-588-5750 &nbsp; | &nbsp; <i class="fab fa-whatsapp text-success"></i> +1-438-290-6688</p>
                <p><i class="fas fa-globe text-info"></i> <a href="https://www.visaconsultantcanada.com" target="_blank">www.visaconsultantcanada.com</a></p>
            </div>

            <!-- SOUTH KOREA -->
            <div class="office-box">
                <h5><img src="https://flagcdn.com/24x18/kr.png" class="flag-icon-img" alt="KR">SOUTH KOREA</h5>
                <p><i class="fas fa-map-marker-alt text-danger"></i> Gasan-dong, Geumcheon-gu, Seoul, Republic of Korea</p>
                <p><i class="fas fa-phone-alt text-success"></i> +82 10-9632-1984</p>
            </div>
        </div>

    </div>
</div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            Contact us
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
