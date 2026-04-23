<?php
// include('header.php');
$msg = "";
$class = "";
$reason = '';
$customer_name = '';
$Amount = '';
$finalAmount = 0;
$country = '';
$currency = '';
?>
<!DOCTYPE html>
<html>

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
    <title>Check Out</title>
    <link rel="shortcut icon" href="https://visaconsultantcanada.com/assets/images/logo.png" type="image/x-icon">
</head>

<body>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap');

        *,
        html {
            font-family: Lato;
            padding: 0;
            margin: 0;
            box-sizing: border-box;
            font-family: 'Lato', sans-serif;
        }

        .img2 {
            display: none;
        }

        .FinalForm {
            width: 100%;
        }

        .userDetails input {
            border: none;
            border: 1px solid #000;
            padding: 10px;
            outline: none;
            width: 100%;
            margin: 5px 0px;

        }

        .clecklist {
            padding: 0px;
        }

        .clecklist>div {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 5px 0px;
            /* background-color: silver; */
            border: 1px solid silver;
        }

        .clecklist>div:hover {
            background-color: silver;
            cursor: default;
        }

        .clecklist p {
            padding: 5px;
            width: 250%;
            /* background-color: red; */
        }

        .clecklist input {
            margin: 0px !important;
            padding: 0px !important;
        }

        .userDetails select {
            border: none;
            border: 1px solid #000;
            padding: 10px;
            outline: none;
            width: 100%;
            margin: 5px 0px;
        }

        .PayButton {
            margin-top: 20px;
            align-self: center;
            /* width: 90%; */
            background-color: #000000;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 10px;
            font-size: 15px;
            color: #ffffff;
        }

        .backAndLogo {
            display: flex;
            justify-content: space-around;
            align-items: center;
        }

        .buyBtn {
            color: white;
            font-size: 15px;
            font-weight: bold;
            border: none;
            background-color: transparent;
            width: 100%;
            height: 100%;
            cursor: pointer;
        }

        .body {
            margin-top: 1cm;
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .container21 {
            width: 70%;
            display: flex;
            align-items: center;

        }

        .img {
            align-self: flex-start;
        }

        .bxx1 {
            padding: 1cm;
            background-color: white;
            width: 50%;
            padding: 10px;
            font-size: 12px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;

        }

        .quickBtns {
            cursor: pointer;
            color: white;
            background-color: #004E75;
        }

        .bxx2 {
            width: 60%;
        }

        .bcx {
            width: 90%;
            padding: 1cm;
            display: flex;
            flex-direction: column;
            gap: 4%;
        }

        .hhh3 {
            color: #000000;
            font-size: 14px;
        }

        .formMsgSuccess2 {

            text-transform: capitalize;
            width: 100%;
            font-size: 16px;
            background-color: #45bb0038;
            font-weight: bold;
            padding: 10px;
            margin: 10px 0px;
            color: #45bb00;
            border-radius: 5px;
        }

        .checkoutImage {
            width: 3cm;
        }

        .a1 {
            cursor: pointer;
            font-size: 25px;
        }

        .checkoutImage img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .formMsgFail2 {
            font-size: 16px;
            text-transform: capitalize;
            width: 100%;
            font-weight: bold;
            background-color: #ff00005e;
            padding: 10px;
            margin: 10px 0px;
            color: #ad0e0e;
            border-radius: 5px;
        }

        :root {

            --input-color: #fff;
            --input-border: #fff;
            --input-background: #fff;
            --input-placeholder: #000000;
            --input-border-focus: #fff;
            --group-color: #fff;
            --group-border: #fff;
            --group-background: #45bb00;
            --group-color-focus: #fff;
            --group-border-focus: ;
            --group-background-focus: #000000;
        }

        .form-field {
            display: block;
            width: 100%;
            padding: 8px 0px;
            line-height: 25px;
            font-size: 14px;
            font-weight: 500;
            font-family: inherit;
            border-radius: 6px;
            color: #000000;
            text-transform: uppercase;
            border: 1px solid var(--input-border);
            /* background: #b1acac2f; */
            transition: border .3s ease;

            &::placeholder {
                color: var(--input-placeholder);
            }

            &:focus {
                outline: none;
                border-color: var(--input-border-focus);
            }
        }

        .form-group {
            position: relative;
            display: flex;
            width: 100%;

            &>span,
            .form-field {
                white-space: nowrap;
                display: block;

                &:not(:first-child):not(:last-child) {
                    border-radius: 0;
                }

                &:first-child {
                    border-radius: 6px 0 0 6px;
                }

                &:last-child {
                    border-radius: 0 6px 6px 0;
                }

                &:not(:first-child) {
                    margin-left: -1px;
                }
            }

            .form-field {
                position: relative;
                z-index: 1;
                flex: 1 1 auto;
                width: 1%;
                margin-top: 0;
                margin-bottom: 0;
            }

            &>span {
                text-align: center;
                padding: 8px 12px;
                font-size: 14px;
                line-height: 25px;
                color: #000000;
                background: var(--group-background);
                border: 1px solid var(--group-border);
                transition: background .3s ease, border .3s ease, color .3s ease;
            }

            &:focus-within {
                &>span {
                    color: #fff;
                    background: var(--group-background-focus);
                    border-color: var(--group-border-focus);
                }
            }
        }

        .tangiraBtn button {
            margin: 0px 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 10px;
            padding: 10px;
            background-color: #1d4d75;
            font-size: 15px;
            color: #ffffff;
            text-decoration: none;
        }

        .tangiraBtn button:hover {
            background-color: white;
            color: #004E75;
            outline: 1px solid #004E75;
        }

        .pay {
            align-self: center;
        }

        .h11 {
            margin-top: 2cm !important;
            display: flex;
            justify-content: space-between;
            border-top: 1px solid #000000;
            border-bottom: 1px dashed #000000;

            padding: 10px 0px;
            font-size: 42px;
        }

        .backBTn {
            cursor: pointer;
            background-color: #00000048 !important;
            border-radius: 100%;
            padding: 5px;
            width: 1cm;
            height: 1cm;
        }

        .SubscribeTitle {
            font-size: 18px;
        }

        .h11 h1 {
            font-size: 22px;
            font-weight: 1000;
        }

        span {
            font-size: 20px;
            color: #2f3234;
        }

        #icon {
            width: 12px;
            fill: rgb(0, 223, 0);
            margin: 2px;
        }

        .pay1 {
            color: #00131dbf;
        }

        .bcx div {
            margin-top: 10px;
        }

        .con {
            font-weight: bold;
            justify-content: space-between;
            /* align-items: center; */
            display: flex;
            flex-wrap: nowrap;
        }

        .dis {
            color: #45bb00;
        }

        .h11 {
            color: #45bb00;
        }

        @media (max-width: 1024px) {

            .img2 {
                display: block;
            }

            span {
                font-size: 18px;
                color: #2f3234;
            }

            .bxx1 {
                font-size: 10px;
                display: flex;
                flex-direction: column;

                .container21 {
                    width: 100%;
                }

            }

            .form {
                margin: 0% 3% 0% 3%;
            }

            #i2 {
                display: none;
            }


            @media(max-width: 956px) {
                .h11 {
                    font-size: 36px;
                    color: #45bb00;
                }

                .container21 {
                    width: 100%;
                    display: flex;
                    flex-direction: column-reverse;
                }

                body {
                    background-color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .bxx1 {
                    width: 80%;
                    padding: 1cm;
                    font-size: 12px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;

                }

                .bxx2 {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-direction: column;
                }

                .bcx {
                    margin: 10px;
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-start;
                }

                .img1 {
                    display: none;
                }

                .pay {
                    width: 60%;
                    margin-bottom: 1cm;
                }

                #i1 {
                    display: none;
                }

                #i2 {
                    display: inline-block;
                }
            }

            @media(max-width:956px) {
                .bcx {
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-start;
                }

                .bxx1 {
                    width: 100%;
                    display: flex;
                    font-size: 10px;
                }

            }

            .couponBtn {
                text-align: center;
                padding: 8px 12px;
                font-size: 14px;
                color: white;
                line-height: 25px;
                background: var(--group-background);
                border: none;
                transition: background .3s ease, border .3s ease, color .3s ease;
            }

            .couponBtn a {
                text-decoration: none;
                color: black;
            }

            .couponBtn:hover {
                background-color: #000000;
                color: white;
            }

            .button1 {
                background-color: transparent;
                border: 0px;
            }

            .img2 {
                align-self: center;
            }

            @media(max-width: 720px) {
                .SubscribeTitle {
                    margin-top: -.5cm;
                    font-size: 16px;
                }

                .bcx {
                    width: 90%;
                }

                .bxx2 {
                    width: 100%;
                }

                .bxx1 {
                    padding: .5cm 1cm 1cm 1cm;
                }
            }
    </style>
    <div class="body">
        <div class="container21">

            <div class="bxx1">
                <div class="backAndLogo">
                    <div class="checkoutImage " onclick="history.back()">
                        <svg class="backBTn" id="i1" baseProfile="tiny" height="24px" id="Layer_1" version="1.2"
                            viewBox="0 0 24 24" width="24px" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"
                            xmlns:xlink="http://www.w3.org/1999/xlink">
                            <path
                                d="M12,9.059V6.5c0-0.256-0.098-0.512-0.293-0.708C11.512,5.597,11.256,5.5,11,5.5s-0.512,0.097-0.707,0.292L4,12l6.293,6.207  C10.488,18.402,10.744,18.5,11,18.5s0.512-0.098,0.707-0.293S12,17.755,12,17.5v-2.489c2.75,0.068,5.755,0.566,8,3.989v-1  C20,13.367,16.5,9.557,12,9.059z" />
                        </svg>
                    </div>

                    <div class="checkoutImage">
                        <a href="../index.php">
                            <img src="https://visaconsultantcanada.com/assets/images/logo.png"
                                alt="visaconsultantcanada logo" width="50%" height="50%" class="img1" />
                        </a>
                    </div>
                </div>
                <div class="SubscribeTitle">
                    <h1><i class="fa-solid fa-bag-shopping"></i> Thank you</h1>

                </div>
                <p class="hhh3">
                    To finalize your application, kindly complete your payment by clicking bellow.
                </p>
                <div class="userDetails form-field">
                    <form action="" method="post">
                        <div class="con">
                        <h3 class="to1">Reason</h3>
                        
                    </div>
                        <div class="clecklist">
                            <div>
                                <p>Admission letter&nbsp;&nbsp;&nbsp;500USD</p>
                                <input type="checkbox" name="reason[]" value="500">
                            </div>
                            <div>
                                <p>Conference Invitation 600USD</p>
                                <input type="checkbox" name="reason[]" value="600">
                            </div>
                            <div>
                                <p>Service Fees  1500USD</p>
                                <input type="checkbox" name="reason[]" value="1500">
                            </div>
                            <div>
                                <p>First Installment of Service Fees 100USD</p>
                                <input type="checkbox" name="reason[]" value="1000">
                            </div>
                            <div>
                                <p>Second Installment of Service Fees 500USD</p>
                                <input type="checkbox" name="reason[]" value="500">
                            </div>
                        </div>
                        <div>
                            <input type="text" placeholder="Name" name="username">
                        </div>
                        <!-- <div>
                            <input type="number" placeholder="Enter amount in RWF" name="amount">
                        </div> -->
                        <div>
                            <input type="text" placeholder="Country" name="country">
                        </div>
                        <div class="PayButton">
                            <button class="buyBtn" name="validate">Validate</button>
                        </div>
                    </form>
                </div>
                <div class="form">
                    <div class="<?php echo $class; ?>">
                        <?php echo $msg ?>
                    </div>
                    <?php
                    if (isset($_POST['validate'])) {
                        $customer_name = $_POST['username'];
                        // $Amount=$_POST['amount'];
                        // $finalAmount=$_POST['amount'];
                        $country = $_POST['country'];
                        $currency = "USD";
                        $Amount = 0;


                    }
                    //Variables
                    
                    ?>
                    </form>

                </div>


                <!-- <img src="../media/fa.png" alt="" width="70%" class="pay"> -->
            </div>
            <div class="bxx2">
                <div class="backAndLogo hide2">
                    <div class="checkoutImage" onclick="history.back()">
                        <!-- <svg class="backBTn" id="i2" baseProfile="tiny" height="24px" id="Layer_1" version="1.2" viewBox="0 0 24 24"
                            width="24px" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"
                            xmlns:xlink="http://www.w3.org/1999/xlink">
                            <path
                                d="M12,9.059V6.5c0-0.256-0.098-0.512-0.293-0.708C11.512,5.597,11.256,5.5,11,5.5s-0.512,0.097-0.707,0.292L4,12l6.293,6.207  C10.488,18.402,10.744,18.5,11,18.5s0.512-0.098,0.707-0.293S12,17.755,12,17.5v-2.489c2.75,0.068,5.755,0.566,8,3.989v-1  C20,13.367,16.5,9.557,12,9.059z" />
                        </svg> -->
                    </div>

                    <!-- <div class="checkoutImage">
                        <a href="../index.php">
                            <img src="../media/logo1.png" alt="" class="img2" />
                        </a>
                    </div> -->
                </div>
                <div class="bcx">
                    <div class="con con2">
                        <h3 class="to1">Reason(s)</h3>

                        <p style="color:#8B0000;">
                            <?php
                            if (!empty($_POST['reason'])) {
                                foreach ($_POST['reason'] as $value) {
                                    $Amount = $Amount + $value;
                                    $reasons = [];
                                    if ($value == 350) {
                                        echo 'Admission letter: ' . $value . '$<br>';
                                    } elseif ($value == 600) {
                                        echo 'Conference Invitation: ' . $value . '$<br>';
                                    } elseif ($value == 1300) {
                                        echo 'Service Fees: ' . $value . '$<br>';
                                    } elseif ($value == 800) {
                                        echo 'First Installment of Service Fees: ' . $value . '$<br>';
                                    } elseif ($value == 500) {
                                        echo 'Second Installment of Service Fees: ' . $value . '$<br>';
                                    }
                                    // echo "<p>". $value."</p>";
                                }
                                $finalAmount = $Amount;
                            } else {
                                echo 'No value selected';
                            }
                            ?>
                        </p>
                    </div>
                    <div class="con">
                        <h3 class="to1">Name</h3>
                        <p>
                            <?php echo $customer_name ?>
                        </p>
                    </div>
                    <div class="con">
                        <h3 class="to1">Country</h3>
                        <p>
                            <?php echo $country ?>
                        </p>
                    </div>

                    <div class="con">
                        <h3 class="to1">Price</h3>
                        <p>
                            <?php echo $Amount . ' ' . $currency; ?>
                        </p>
                    </div>

                    <!-- <div class="con dis">
                        <h3 class="to1">Discount</h3>
                        <p>
                            0%
                        </p>
                    </div> -->

                    <div class="h11">
                        <h1>Total:</h1>
                        <h1>
                            <?php echo $finalAmount . ' ' . $currency; ?>
                        </h1>
                    </div>
                    <?php
                    if ($finalAmount < 1) {
                        ?>
                        <div class="formMsgSuccess2">No Reason selected</div>
                        <?php
                    } elseif (empty($customer_name) or $customer_name= '') {
                        ?>
                        <div class="formMsgSuccess2">Write customer name </div>
                        <?php
                    } elseif (empty($country) or $country ='') {
                        ?>
                        <div class="formMsgSuccess2">Write country </div>
                        <?php
                    } else {
                        include('pay_later.php');
                    }
                    ?>
                </div>
            </div>

        </div>
    </div>
    </div>
    <script src="../js/preventFormResubmition.js"></script>
</body>

</html>