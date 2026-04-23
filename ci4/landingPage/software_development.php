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
    <title>KIAC | Software Development</title>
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
            <h2 class="text-xl font-semibold mb-2">Software Development</h2>
            <p class="text-gray-700 main-p">
                Software industries have the biggest markets in the world, Kigali International Art College has
                designed this training course for six months for helping learners to learn how to create,
                design, deploy, and support computer software and cover system software, the latest programming
                languages, and helps the learners to learn how to build apps for any platform.
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">On successful completion of Software Development at KIAC, the trainee should
                be able to:</h2>
            <ul>
                <li> Solve problems by designing, coding, testing, and implementing programs using several
                    programming languages, at least one to a professional language-specific standard. </li>
                <li> Develop integrated systems of hardware and software, using current system development
                    methodologies to fulfil the processing needs of a client.</li>
                <li>Use and configure several operating systems in the development and deployment of software at
                    a professional level. </li>
                <li>Develop and deploy Internet-based applications using current technologies to meet client
                    needs. </li>
                <li>Design databases and develop applications that process database contents using a DBMS and
                    various programming languages, to current industry standards. </li>
                <li>Apply data communications, networking, and security concepts to the development of
                    multi-site, multi-user systems, following relevant industry standards. </li>
                <li>Use effective written, oral, and visual communication skills to communicate with technical
                    and non-technical audiences, at levels appropriate for a variety of business settings.</li>
                <li>Apply project management theory and techniques to the development of automated systems,
                    using a basic understanding of business principles and practices.</li>
                <li>Work effectively and cooperatively as a team member in different roles and settings using
                    appropriate technical and interpersonal skills, in the development of automated systems.
                </li>
                <li>Continue the life-long learning process of acquiring new skills and knowledge through formal
                    and self-directed means using information and learning resources.</li>
                <li>Incorporate knowledge of organizational structure, management functions, business objects,
                    and established practices in the design of business systems and software, including
                    strategic planning and corporate objectives, administrative processes, human resources,
                    accounting, marketing, and e-business.</li>
            </ul>
            <p class="text-gray-700 mb-2">
                For more information, please Follow the link :
            </p>
            <p class="pb-10"><a href="<?= base_url('study_at_kiac'); ?>">Apply to Study Software Development</a></p>
        </div>
    </div>
    <?php
    include('footer.php');
    ?>
</body>

</html>