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
    <title>KIAC | Study in Duabi</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@0.9.3/css/bulma.min.css">

    <link rel="stylesheet" href="assets/css/styles.css">
    <style>
        * {
            -webkit-box-sizing: border-box;
            -moz-box-sizing: border-box;
            box-sizing: border-box;
        }

        .big-p {
            text-align: justify;
            text-justify: auto;
        }

        .admission-requirements p {
            font-size: 16px !important;
            font-weight: 450 !important;
            text-align: justify;
            text-justify: auto;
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

        .col-span-1 {
            margin: 0 20px;
        }

        div.data {
            -webkit-box-pack: justify;
            -ms-flex-pack: justify;
            justify-content: space-between;
            position: relative;
            display: -webkit-box;
            display: -ms-flexbox;
            display: flex;
            text-align: justify;
        }

        @media screen and (max-width: 767px) {
            .data {
                -webkit-box-orient: vertical;
                -webkit-box-direction: normal;
                -ms-flex-direction: column;
                flex-direction: column;
                -webkit-box-align: center;
                -ms-flex-align: center;
                align-items: center justify;


            }
        }

        div.data .image {
            width: 250px;
            -ms-flex-negative: 0;
            flex-shrink: 0;
        }

        .data .info {
            margin-left: 40px;
            margin-right: 40px;
            -webkit-box-flex: 1;
            -ms-flex-positive: 1;
            flex-grow: 1;
        }

        .filterpage-row {
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
            padding: 30px 20px;
            border-radius: 10px;
        }

        .item-content {
            margin-top: -40px !important;
        }

        .data .meta {
            -ms-flex-negative: 0;
            flex-shrink: 0;
            display: -webkit-box;
            display: -ms-flexbox;
            display: flex;
            -webkit-box-orient: vertical;
            -webkit-box-direction: normal;
            -ms-flex-direction: column;
            flex-direction: column;
            -webkit-box-align: center;
            -ms-flex-align: center;
            align-items: center;
            -webkit-box-pack: justify;
            -ms-flex-pack: justify;
            justify-content: space-between;
        }

        .read_more {
            color: #3B82F6 !important;
        }

        .custom-botton {
            display: inline-block;
            cursor: pointer;
            outline: 0;
            text-align: center;
            white-space: nowrap;
            padding: 5px 22px;
            font-size: 14px;
            height: auto;
            line-height: 1.4;
            color: #fff;
            font-weight: 600;
            letter-spacing: 1px;
            border: none;
            text-shadow: 1px 1px 1px rgba(0, 0, 0, .2);
            border-radius: 3px;
            border-bottom: 3px solid rgba(0, 0, 0, .15);
            transition: none;
        }

        .custom-botton:hover {
            color: #fff !important;
        }
    </style>
</head>

<body class="bg-gray-100">
    <div class="container mx-auto p-3">
        <div class="py-4 rounded-lg big-p text-center">
            <h1 class="text-2xl font-bold mb-2">Study in Duabi</h1>
            <p class="text-gray-700 main-p">
                70-79% Duabi -UAE Admission rate 2023
            </p>
        </div>
        <div class="admission-requirements py-2 px-6 ">
            <h2 class="text-xl font-semibold mb-2">Apply to study in Duabi</h2>
            <div class="grid grid-cols-1" style="">
                <div class="container w-full">
                    <div class="grid grid-cols-1 py-4 rounded-md" style="background-color: #f0f2f5; margin: 1em -1em;">
                        <div id="top-section-course-uni" class="col-span-2 md:col-span-1 fancy" style="">
                            <form action="<?= base_url('abroad'); ?>">
                                <div class="grid grid-cols-1 md:grid-cols-3">
                                    <div class="col-span-1 md:col-span-1">
                                        <label for="university" class="text-gray-700" style="font-size: 18px">
                                            Select University:
                                        </label>
                                        <select name="university" id="university"
                                            class="w-full bg-white text-gray-700 border border-gray-400 rounded-md py-3 px-4">
                                            <option value="">University</option>
                                        </select>
                                    </div>
                                    <div class="col-span-1 md:col-span-1">
                                        <label for="course_id" class="text-gray-700" style="font-size: 18px">
                                            Select program:
                                        </label>
                                        <select name="course_id" value="" id="course_id"
                                            class="w-full bg-white text-gray-700 border border-gray-400 rounded-md py-3 px-4"
                                            style="border-radius: 5px;">
                                            <option value="">Select University first</option>
                                        </select>
                                    </div>
                                    <div class="col-span-1 md:col-span-1">
                                        <button type="submit" class="w-full bg-blue-500 text-white login mt-8"
                                            style="border-radius: 5px; font-size: 18px; padding: 14px 0">Apply
                                            now!</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <?php
    include('footer.php');
    ?>
</body>

</html>