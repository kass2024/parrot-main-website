<?php include('header.php'); ?>
<?php
$successMsg = $errorMsg = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['send'])) {
    $name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : '';
    $email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
    $message = isset($_POST['message']) ? strip_tags(trim($_POST['message'])) : '';

    if ($name && $email && $message) {
        $to = "infossss@visaconsultantcanada.com";
        $subject = "Inquiry from $name";
        $headers = "From: $email\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

        $body = "You received a message from the website contact form:\n\n";
        $body .= "Name: $name\n";
        $body .= "Email: $email\n";
        $body .= "Message:\n$message\n";

        if (mail($to, $subject, $body, $headers)) {
            $successMsg = "✅ Thank you, $name. Your message has been sent successfully!";
        } else {
            $errorMsg = "❌ Oops! Something went wrong. Please try again later.";
        }
    } else {
        $errorMsg = "❌ Please fill in all required fields.";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Contact Us - Parrot Canada Visa Consultant Co. Ltd</title>
    <link href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" rel="stylesheet">
    <style>
        body { font-family: Arial, sans-serif; background-color: #f9f9f9; }
        .contact-header { font-size: 28px; font-weight: bold; color: #036e9d; text-align: center; margin: 40px 0 20px; }
        .office-box {
            background: #fff; padding: 20px; margin-bottom: 20px;
            border-left: 5px solid #036e9d; border-radius: 8px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }
        .office-box h5 { font-size: 18px; color: #036e9d; }
        .office-box p { margin: 5px 0; font-size: 14px; }
        .contact-form input, .contact-form textarea {
            width: 100%; padding: 10px; margin-bottom: 15px;
            border: 1px solid #ccc; border-radius: 4px;
        }
        .contact-form button {
            background-color: #036e9d; color: white; border: none;
            padding: 10px 20px; border-radius: 4px; cursor: pointer;
        }
        .contact-form button:hover { background-color: #024e71; }
        .flag-icon-img {
            width: 24px;
            height: 18px;
            margin-right: 8px;
            vertical-align: text-bottom;
        }
    </style>
</head>
<body>

<div class="container">
    <h1 class="contact-header"><i class="fas fa-headset"></i> Contact Us</h1>

    <!-- Success or Error Messages -->
    <?php if ($successMsg): ?>
        <div class="alert alert-success text-center"><?= $successMsg ?></div>
    <?php elseif ($errorMsg): ?>
        <div class="alert alert-danger text-center"><?= $errorMsg ?></div>
    <?php endif; ?>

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
</div>

</body>
<?php include('footer.php'); ?>
</html>
