<?php
include('header.php');
?>
<!DOCTYPE html>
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
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KIAC | Electronic Services</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@0.9.3/css/bulma.min.css">

    <link rel="stylesheet" href="assets/css/styles.css">
    <style>
        .big-p {
            text-align: justify;
            text-justify: auto;
        }

        .admission-requirements p {
            font-size: 16px !important;
            font-weight: 450 !important;
            text-justify: ;
        }

        p.main-p {
            font-size: 18px !important;
            font-weight: 450 !important;
        }

        h1,
        h2 {
            color: #036e9d;
        }

        p a {
            color: #036e9d !important;
            text-decoration: underline;
        }

        p a:hover {
            color: #007bff !important;
            text-decoration: underline !important;
        }

        .admission-requirements {
            background-color: #fff;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
            margin-top: 20px;
        }

        .admission-requirements ul {
            list-style-type: none;
            padding-left: 0;
        }

        .admission-requirements ul li {
            position: relative;
            padding-left: 25px;
            margin-bottom: 10px;
        }

        .admission-requirements ul li:before {
            content: "\2713\0020";
            position: absolute;
            color: #036e9d;
            left: 0;
        }

        .kiac-values ul {
            list-style-type: none;
            padding-left: 0;
        }

        .kiac-values ul li {
            position: relative;
            padding-left: 25px;
            margin-bottom: 10px;
        }
    </style>
</head>

<body class="bg-gray-100">
    <div class="container mx-auto p-3">
        <div class="p-6 rounded-lg big-p">
            <h2 class="text-xl font-semibold mb-2">Electronic Services</h2>
            <p class="text-gray-700 main-p">
                Kigali International Art College set of competencies to acquire to perform the occupation of an
                electronic sound equipment repairer and a phone repairer in short term training for six months
                in electronics. It is designed with an approach that takes into account the training needs, the
                work situation, as well as the goals and the means to implement training which focuses on the
                labor market.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Electronic Services at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li>Provide a comprehensive understanding of electronic devices and circuits </li>
                <li>Understand the working diode and transistor.</li>
                <li>Study basic circuits using diodes and transistors. </li>
                <li>Know the concept of feedback and design feedback amplifier. </li>
                <li>Study oscillators and power amplifiers using transistor. </li>
                <li>Know the characteristics of diodes and transistors </li>
                <li>Design simple circuits and mini projects.</li>
                <li>Know the benefits of feedback in amplifier </li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p style="padding-bottom: 20px;"><a href="<?= base_url('study_at_kiac'); ?>">Apply to Study Electronic Services</a></p>
        </div>
    </div>
    <?php
    include('footer.php');
    ?>
</body>

</html>