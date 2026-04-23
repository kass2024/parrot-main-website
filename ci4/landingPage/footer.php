<?php
$successMsg = $errorMsg = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['send'])) {
    $name = isset($_POST['fname']) ? strip_tags(trim($_POST['fname'])) : '';
    $email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
    $message = isset($_POST['subject']) ? strip_tags(trim($_POST['subject'])) : '';

    if ($name && $email && $message) {
        $to = "infos@visaconsultantcanada.com";
        $subject = "New Footer Contact Message from $name";
        $headers = "From: $email\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

        $body = "You received a message from the footer contact form:\n\n";
        $body .= "Name: $name\n";
        $body .= "Email: $email\n";
        $body .= "Message:\n$message\n";

        if (mail($to, $subject, $body, $headers)) {
            $successMsg = "✅ Thank you, $name. Your message has been sent successfully!";
        } else {
            $errorMsg = "❌ Failed to send message. Please try again later.";
        }
    } else {
        $errorMsg = "❌ Please fill in all fields.";
    }
}
?>


<?php if ($successMsg): ?>
    <div class="alert alert-success text-center"> <?= $successMsg ?> </div>
<?php elseif ($errorMsg): ?>
    <div class="alert alert-danger text-center"> <?= $errorMsg ?> </div>
<?php endif; ?><!DOCTYPE html>
<html lang="en">

<head> <script type="text/javascript">
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6707887acec6d0125df476cc/1i9qmq8ju';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
</script>
    <meta charset="utf-8" />
    <meta name="description" content="CANADAVISA CONSULTANT" />
    <meta name="keywords" content="CANADAVISA CONSULTANT" />
    <meta name="author" content="CANADA VISA CONSULTANT" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
    <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>
    <link href="<?= base_url(); ?>assets/landing_new/fontawesome/css/all.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
        integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link href="<?= base_url(); ?>assets/landing_new/img/logo.png" rel="icon" />
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,400|Source+Code+Pro:700,900&display=swap"
        rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css">
    <!-- CSS Libraries -->
    <link href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css" rel="stylesheet">
    <link href="<?= base_url(); ?>assets/landing_new/bootstrap/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/css/all.min.css" rel="stylesheet">
    <link href="<?= base_url(); ?>assets/landing_new/css/main2.css" rel="stylesheet" type="text/css">
    <link href="<?= base_url(); ?>assets/landing_new/css/menu1.css" rel="stylesheet" type="text/css">
    <link href="<?= base_url(); ?>assets/landing_new/css/menu2.css" rel="stylesheet" type="text/css">
    <link href="<?= base_url(); ?>assets/landing_new/css/menu3.css" rel="stylesheet" type="text/css">
    <link href="<?= base_url(); ?>assets/landing_new/css/main.css" rel="stylesheet" type="text/css">
    <script src="https://code.jquery.com/jquery-3.4.1.min.js"></script>
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/js/bootstrap.bundle.min.js"></script>
    <link href="<?= base_url(); ?>assets/css/tailwind/output.css" rel="stylesheet">

    <style>
        .lower-footer {
            border-bottom: 1px solid rgba(3, 110, 157, 0.3);
            padding-bottom: 20px;

        }

        .lower-footer .logo img {
            width: 150px;
            height: auto;
        }

        @media only screen and (max-width: 768px) {

            .footer-heading {
                font-size: 16px;
            }

            .main_footer_links li a,
            .main_footer_links li {
                font-size: 12px !important;
            }

            .footer-social li i {
                font-size: 16px;
            }

            .footer-links a {
                font-size: 12px;
            }
        }

        @media screen and (max-width: 768px) {
            .map {
                display: flex !important;
                justify-content: center !important;
                align-items: center !important;
            }

            .lower-footer {
                flex-direction: column;
                text-align: center;
            }

            .lower-footer .logo {
                flex-direction: column;
                display: flex;
                align-items: center;
            }

            .lower-footer .logo img {
                padding: 10px;
                width: 120px;
            }
        }

        .contact-container0 {
            width: 99%;
            border-radius: 5px;
            padding: 0 5px;
        }

        .contact-container0 input[type=text],
        .contact-container0 input[type=email] {
            width: 45%;
            padding: 5px;
            border: 1px solid #036e9d;
            margin-top: 5px;
            margin-bottom: 5px;
            resize: vertical;
            border-radius: 3px;
        }

        .contact-container0 textarea {
            width: 90%;
            padding: 5px;
            border: 1px solid #036e9d;
            margin-top: 5px;
            margin-bottom: 10px;
            resize: vertical;
            border-radius: 3px;
        }

        .contact-container0 input[type=text]::placeholder,
        .contact-container0 input[type=email]::placeholder,
        .contact-container0 textarea::placeholder {
            color: black;
            opacity: 0.8;
        }

        .contact-container0 input[type=submit] {
            background-color: #0d6efd;
            color: white;
            padding: 12px 20px;
            border: none;
            cursor: pointer;
            border-radius: 5px;
            width: 90%;
        }

        input[type=submit]:hover {
            background-color: #009edd;
        }

        .column {
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #f2f2f2;
            margin-top: 6px;
            padding: 20px 0;
            box-shadow:
                0 2.8px 2.2px rgba(0, 0, 0, 0.034),
                0 6.7px 5.3px rgba(0, 0, 0, 0.048),
                0 12.5px 10px rgba(0, 0, 0, 0.06),
                0 22.3px 0 rgba(0, 0, 0, 0),
                0 41.8px 0 rgba(0, 0, 0, 0),
                0 100px 0 rgba(0, 0, 0, 0);
            border-radius: 10px;
        }

        .row:after {
            content: "";
            display: table;
            clear: both;
        }

        @media screen and (max-width: 600px) {

            .column,
            .contact-container0 input[type=submit] {
                width: 100%;
                margin-top: 0;
            }
        }
    </style>
</head>

<body>

    <div class="footer-container gray-bg_medium mt-4" style="height: auto; padding-bottom: auto;">
        <footer class="container" id="footer" style="padding: 20px; border-bottom: 1px solid rgba(3, 110, 157, 0.3);">
            <div class="row">
                <div class="col-lg-9 col-sm-12">
                    <h3 class="footer-heading fw_300">Contact us</h3>
                    <h1 class="mb-0" style="font-size: 16px; padding: 10px 0;">Feel free to reach out to us. We're
                        here to
                        assist you!</h1>
                    <div class="contact-container0">
                        <div class="row flex justify-content-center align-items-center small-block">
                            <div class="column" style="width: 48%; padding: 20px; margin-right: 10px">
                                <div class="">
                                    <div class="section-title position-relative pb-2 mb-2">
                                        <h1 class="mb-0">Need any help about how you can study and work abroad and Visa Application
                                            with PARROT CANADA VISA CONSULTANT COMPANY 
                                            Please Feel Free to Contact Us</h1>
                                    </div>
                                    <div class="row gx-3">
                                        <div class="col-sm-6 wow zoomIn" data-wow-delay="0.2s"
                                            style="visibility: visible; animation-delay: 0.2s; animation-name: zoomIn;">
                                            <h5 class="mb-4"><i class="fa fa-reply text-primary me-3"></i>Reply within
                                                24 hours</h5>
                                        </div>
                                        <div class="col-sm-6 wow zoomIn" data-wow-delay="0.4s"
                                            style="visibility: visible; animation-delay: 0.4s; animation-name: zoomIn;">
                                            <h5 class="mb-4"><i class="fa fa-phone-alt text-primary me-3"></i>24 hrs
                                                Support</h5>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center mt-2 small-block">
                                        <div class="bg-primary rounded small-none" style="padding: 10px 20px">
                                            <i class="fa fa-phone-alt text-white"></i>
                                        </div>
                                        <div style="margin-left: 10px">
                                            <h4 class="text-primary mb-0">+1 (431) 302-0226</h4>
                                            <h4 class="text-primary mb-0">infos@visaconsultantcanada.com</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="column" style="width: 48%; padding: 30px 0">
                                <form method="POST" action="#" class="flex flex-wrap justify-content-center align-items-center" style="padding: 0;">
    <input class="focus:outline-none" type="text" name="fname" placeholder="Enter your Name" style="margin-right: 2px" required>
    <input class="focus:outline-none" type="email" name="email" placeholder="Enter your Email" required>
    <textarea class="focus:outline-none" name="subject" placeholder="Write something.." required></textarea><br>
    <input type="submit" name="send" value="Submit">
</form>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-sm-12">
                    <div class="footer-links-group">
                        <h3 class="footer-heading fw_300">Address</h3>
                        <ul class="main_footer_links ">
                            <li style="font-weight: 600;color: #036e9d; font-size: 14px; padding-top: 5px;"><i
                                    class="fa fa-map-marker"></i>Nduba, Gasabo, Umujyi wa Kigali, RWANDA<br></li>
                            <li style="font-weight: 600;color: #036e9d; font-size:14px; padding: 5px 0;"> <i
                                    class="fa fa-envelope"></i>
                                infos@visaconsultantcanada.com</li>
                        </ul>
                    </div>
                <div class="map"> 
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63803.796112123644!2d30.066512960290282!3d-1.850642783109984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dc9f78b00161b5%3A0xc15eec08f5f2de5f!2sNduba!5e0!3m2!1sen!2srw!4v1726325605055!5m2!1sen!2srw" width="285" height="200" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
            </div>
            </div>
        </footer>
        <section class="footer-btm" style="margin-top: 0; margin-bottom: 0;">
            <div class="container">
                <div class="border-b border-blue-300" style="height: auto; padding: 10px auto;">
                    <div class="flex justify-center items-center w-full lower-footer">
                        <!-- First Div: Image -->
                        <div class="w-full px-4 logo">
                            <a href="">
                                <img src="<?= base_url(); ?>assets/images/logo.png" alt="img">
                            </a>
                        </div>

                        <!-- Second Div: Social Media -->
                        <div class="w-full px-4 social-media">
                            <ul class="footer-social">
                                <li class="inline-block m-2">
                                    <a href="#">
                                        <i class="fab fa-facebook inline-block align-middle"></i>
                                        <span class="sr-only">Link to Facebook</span>
                                    </a>
                                </li>
                                <li class="inline-block m-2">
                                    <a href="#">
                                        <i class="fab fa-twitter inline-block align-middle"></i>
                                        <span class="sr-only">Link to Twitter</span>
                                    </a>
                                </li>
                                <li class="inline-block m-2">
                                    <a href="#">
                                        <i class="fab fa-instagram inline-block align-middle"></i>
                                        <span class="sr-only">Link to Instagram</span>
                                    </a>
                                </li>
                                <li class="inline-block m-2">
                                    <a href="#">
                                        <i class="fab fa-youtube inline-block align-middle"></i>
                                        <span class="sr-only">Link to YouTube</span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <!-- Third Div: Copyright -->
                        <div class="w-full px-4 copyright">
                            <ul class="footer-links">
                                <li><a href="#" class="text-blue-600 pr-2.5">Copyright / Disclaimer / Privacy</a></li>
                            </ul>
                        </div>

                    </div>
                </div>
                <div class="row gray-bg" style="padding: 20px 0;">
                    <div class="col-md-12">
                        <p class="cricos">
                            <span style="color: #666;">&copy; 2023 CanadaVisaConsultant Company Parrot . All Right
                                Reserved</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </div>
    <!-- Back to Top -->
    <a href="#" class="back-to-top fixed bottom-4 right-4 bg-[#091e35] text-white p-2 rounded-full shadow-md">
        <i class="fa fa-chevron-up"></i>
    </a>
</body>

</html>
