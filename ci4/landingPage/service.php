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
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Visa Application</title>
   <style>
   /* Apply styles to the body element */
body {
    font-family: 'Garamond';
    background-color: #f0f0f0; /* Light gray background */
    /*font-family: Arial, sans-serif;*/ /* Choose a readable font */
    font-size: 16px; /* Increase the base font size for better readability */
    line-height: 1.5; /* Increase line height for better spacing */
}

/* Apply styles to the main content container */
.content {
  font-family: 'Garamond';
    text-align: center;
    display: flex;
    /* align-items: center ; */
    justify-content: center;
    background-color: #fff; /* White background */
    width: 80%; /* Slightly wider container */
    margin: 0 auto; /* Center the container horizontally */
    padding: 5em; /* Add some spacing around the content */
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Add a subtle shadow */
    border-radius: 5px; /* Round the corners */
}

/* Apply styles to the sub-content section */
.sub-content {
    margin-top: 20px; /* Add space at the top */
}
.sub-content .paragraph h2 b{
    font-weight: 600;
    font-size: 1.3em;
}
/* Apply styles to links (anchors) */
h2 a {
  font-family: 'Garamond';
    color: #036e9d; /* Dark blue color for links */
    font-weight: bold;
    text-decoration: none; /* Remove underlines from links */
}

h2 a:hover {
    text-decoration: underline; /* Underline links on hover */
}

/* Apply styles to tables */
table tr:nth-child(1) td,
table tr:nth-child(2) td{
  font-size: 1em;
  text-align: center;
}
table tr:nth-child(1) td b,
table tr:nth-child(2) td b{
  font-weight: 500;
}
table {
  font-family: 'Garamond';
    border-collapse: collapse; /* Collapse table borders */
    width: 90%; /* Make the table width 100% of its container */
    margin: 2em 0 2em 3em; /* Add space above the table */
}

table, th, td {
    border: 1px solid #ddd; /* Light gray border for table and cells */
}

th, td {
    font-size: 1.1em;/* Increase padding inside table cells for better spacing */
    text-align: justify; /* Justify text inside table cells */
}

th {
    background-color: #f2f2f2; /* Light gray background for table header */
}
p b,
ul li p b{
    color: #003349;
    font-weight: 600;
    font-size: 1.2em;
}
/* Apply styles to the bold section */
.bold {
    background: #014663;
    color: #fff;
  font-size: 1.3em;
    font-family: sans-serif,'poppin';
    width: 90%;
    margin: 0 auto;
    text-align: center;
    margin-top: 20px; /* Add space at the top */
    padding: 1em; /* Increase padding inside the bold section for better spacing */
    border-radius: 5px;
}
.bold:hover{
    background: #1a5b78;
}
.other-word{
  font-family: 'Garamond';
    margin: 0;
    padding: 2em 2em 2em 1em;
    text-align: justify;
}
.other-word .first-list h1{
    margin-bottom: .2em;
    color: #003349;
    font-size:2em;
    font-weight: 600;
}
.other-word .first-list li{
    margin-bottom: .2em;
}
.other-word .first-list li p{
    font-size: 1.1em;
    margin: 0;
}
.other-word .fistcontent p{
    font-size: 1.1em;
    margin: 2em 0;
}
.other-word .requiment-list h3 b{
    text-align: justify;
    color: #003349;
    font-size: 1.2em;
}
.other-word .requiment-list ul{
  list-style: disc;
}
.other-word .requiment-list ul li{
  list-style: disc;
}
.other-word .requiment-list ul li p{
    list-style: disc;
    font-size: 1.1em;
    margin: 0;
}
.other-word .requiment-list ul li p b{
    color: #000;
}
/* .other-word .document-list{
    margin-left: 4em;
} */
.other-word .document-list{
  display: flex;
  align-items: center;
  justify-content: center;
  height: 77vh;
  width: 100%;
  border: 1px solid #ddd;
  border-radius: 9px;
}
.other-word .document-list .required{
  width: 100%;
  height: 100%
}
.other-word .document-list .required.one{
  padding-right: 1em;
  /*border-radius: 5px 0 0 5px;*/
}
.other-word .document-list .required.two{
  /*border-radius: 0 5px 5px 0;*/
}
.other-word .document-list h2{
    font-size: 1.3em;
    font-weight: 700;
    color: #003349;
    border-bottom: 1px solid #ddd;
    /*text-decoration: underline;*/
}
.other-word .document-list .required ul{
    font-size: 1.1em;
    padding: 1.5em;
}
.other-word .document-list .required li{
  list-style: disc;
}
.other-word .document-list .required p b{
    color: #003349;
}
.ending-text{
    font-size: 1.1em;
    text-align: center;
}
/* Apply styles to the list items */
ul {
    margin: 1em 0 1em -0;
    list-style-type: disc; /* Use bullets for list items */
     /* Add space to the left of the list */
}

/* Media query for smaller screens */
@media (max-width: 768px) {
    .content {
        width: 95%; /* Slightly narrower container on smaller screens */
        padding: 0;
        margin: 0;
    }
    .sub-content {
        margin: 0;
        width: 100%; /* Make sub-content full width */
    }
    table{
      margin: .5em;
    }
     .other-word{
       margin: 1em 1em 2em 1.5em;
       padding: 1em 1em 1em .5em;
     }
    .other-word .document-list{
        display: block;
        height: max-content;
    }
    .other-word .document-list .required{
        border: none;
    }
}
</style>
</head>

<body>
    <div class="content">
        <div class="sub-content">
            <div class="paragraph">
                <h2 style="font-weight: 900; font-size: 1.4em;"><b>Contact Name: PARROT CANADA VISA CONSULTING COMPANY(PCVCC)</b></h2>
                <h2><b>Contact Information:</b></h2>
                <h2><b>Email: <a
                            href="mailto:infos@visaconsultantcanada.com" style="color: #005579;">infos@visaconsultantcanada.com</a></b>
                </h2>
                <h2><b>WhatsApp Phone Number: <a href="tel: +1 (302) 632-8709" style="color: #005579;"> +1 (302) 632-8709</a></b></h2>
            </div>

            <div class="table">
                <table border="">
                    <tr>
                        <td colspan="2"><b>PARROT CANADA VISA CONSULTING COMPANY(PCVCC) SERVICES PROVIDED TO CLIENT</b>
                        </td>
                    </tr>

                    <tr>
                        <td colspan="2"><b>SERVICES WE PROVIDE TO CLIENTS WISHING TO COME IN CANADA</b></td>
                    </tr>

                    <tr>
                        <td>1, Visa Application</td>
                        <td>We help you to apply for your visa to immigrate to Canada.</td>
                    </tr>

                    <tr>
                        <td>2, We provide you advice and guidance in<br>
                            in looking for apartment address (get out your<br>
                            temporary residence = shelter and get to rent<br>
                            your own place (apartment) = permanent <br>address)
                        </td>
                        <td>
                            A shelter being a temporary address, you will<br>
                            need to get out of shelter and start renting your<br>
                            own apartment to be able to study and work<br>
                            and fully start an independent life. We will<br>
                            provide and share with you all available<br>
                            resources to look for housing to enable you <br>
                            start renting your first apartment in Canada.

                        </td>
                    </tr>

                    <tr>
                        <td>
                            3, We provide you advice and guidance in<br>
                            applying for your PERMANENT<br>
                            RESIDENCE and later your CANADIAN<br>
                            CITIZENSHIP.
                        </td>
                        <td>
                            As a temporary resident in Canada, if you wish<br>
                            to apply to become a permanent resident and<br>
                            later to become a Canadian citizen, we will<br>
                            provide you advice and guidance throughout<br>
                            your application process.
                        </td>
                    </tr>
                </table>

                <p><b>HOW MUCH YOU PAY FOR THE ABOVE-MENTIONED CONSULTING SERVICES:</b></p>
                <p><b>1,500 CANADIAN DOLLARS</b></p>
                <div class="bold">
                    <p>Payment Arrangements</p>
                </div>
                <div class="other-word">
                    <!-- first list ---------------------------------------------------------------------- -->
                    <div class="first-list">
                        <h1>Two payment installments:</h1>
                        <ul>
                            <li>
                                <p><b>-First payment installment:(1,000 Canadian Dollars):</b> To be paid immediately
                                    after
                                    requesting our consulting services and after signing the contract with us that
                                    points out
                                    the
                                    above services to be provided to you.
                                </p>
                            </li>

                            <li>
                                <p><b>-Second payment installment:(500 Canadian Dollars):</b> To be paid immediately
                                    when we
                                    start visa application in Canadian Portal.
                                </p>
                            </li>
                        </ul>
                        <!-- end of fist list---------------------------------------------------------------------------------------------------------------------- -->
                        <!-- content one ------------------------------------------------------------------------------------------------------------------------------------- -->
                        <div class="fistcontent">
                            <p><b>Estimated timeline:</b> The client should expect at least an estimated timeline of
                                <b>1 month to
                                    12
                                    months</b> from <b>DAY 1</b> of signing the contract with us to the time of their
                                <b>Visa
                                    issuance/Refusal.</b>
                            </p>
                        </div>
                        <!-- end of content one----------------------------------------------------------------------------------------------------------------------------- -->
                    </div>
                    <!-- requiment div ------------------------------------------------------------------------ -->    
                    <div class="requiment-list">
                        <h3><b>REQUIRED DOCUMENTS FROM CLIENTS TO START THIS IMMIGRATION JOURNEY.</b></h3>

                        <ul>
                            <li>
                                <p><b>For study visa able to obtain most recent bank statements (last 3 months)</b> that
                                    show
                                    that
                                    the client has at least <b>80,000 Canadian Dollars</b> in their bank
                                    account:<b>mandatory</b>
                                </p>
                            </li>

                            <li>
                                <p><b>For visit visa able to obtain most recent bank statements (last 3 months)</b> that
                                    show
                                    that the client
                                    has at least <b>12,000 Canadian Dollars</b> in their bank account:<b>mandatory</b>
                                </p>
                            </li>

                            <li>
                                <p>Have at least a High School Secondary School Diploma and school transcripts for the
                                    last 3
                                    years:
                                    mandatory.</p>
                            </li>

                            <li>
                                <p>Resume/CV: optional</p>
                            </li>

                            <li>
                                <p>Passport: mandatory</p>
                            </li>

                            <li>
                                <p>Passport photo (An electronic passport photo): mandatory</p>
                            </li>

                            <li>
                                <p>Proof of any financial assets possessed by the client (residential house, commercial
                                    house,
                                    land,
                                    forest, a car, etc): optional
                                </p>
                            </li>
                        </ul>
                    </div>
                    <div class="document-list">
                    <div class="required one">
                          <h2>DOCUMENTS FOR STUDY VISA:</h2>
                    <ul>
                        <li>Photo passport (Embassy Profile)</li>
                        <li>Passport which is valid</li>
                        <li>Birth Certificate</li>
                        <li>Admission letter or Acceptance letter from school</li>
                        <li>Marriage or Single certificate</li>
                        <li>Proof of sufficient funds to cover your tuition fees and living fees</li>
                        <li>Application fees 150$ CAD + 85$ CAD Biometric Datas (to be paid by the client)</li>
                        <li>Other all related documents as justification of your financial capacity<br>
                            With only <b>1500 Canadian Dollars</b> as Service Fees where you pay <b>1000 Canadian
                                Dollars</b> for<br>
                            starting and <b>500 Canadian Dollars</b> once we start visa application
                        </li>
                    </ul>
                    </div>
                     <div class="required two">
                       <h2>DOCUMENTS FOR VISIT VISA:</h2>
                    <ul>
                        <li>Photo passport (Embassy Profile)</li>
                        <li>Passport which is valid</li>
                        <li>Birth Certificate</li>
                        <li>Marriage or Single Certificate</li>
                        <li>Air ticket reservation & Hotel Reservation proof</li>
                        <li>Conference Invitation letter of 600$ (To be paid by the client)</li>
                        <li>Proof of sufficient funds to cover your stay and living fees</li>
                        <li>Application fees 100$ CAD + 85$ CAD Biometric Datas</li>
                        <li>Other all related documents as justification of your financial capacity<br>
                            With only <b>1500 Canadian Dollars</b> as Service Fees where you pay <b>1000 Canadian
                                Dollars</b> for<br>
                            starting and <b>500 Canadian Dollars</b> once we start visa application.
                        </li>
                    </ul>
                      </div>
                    </div>
                    <br>
                    <div class="ending-text">
                        <p style="font-size: 1em;">If you are interested in our services, please reach out at the following:</p>
                    <p style="font-size: 1em;">Email: <a style="color: #005579;"
                            href="mailto:canadavisaconsultantparrot@gmail.com">canadavisaconsultantparrot@gmail.com</a>
                        or at the WhatsApp Number: +86 132 0176 6319.<br>
                        for more details and for answering any other questions you might have with regards to our
                        provided
                        services.
                    </p>

                    <p style="font-size: 1em;"><b>We believe in providing outstanding customer service experience to our customers'
                            satisfaction. We
                            look forward to hearing from you.</b><br>
                        Wish you all Success, Chinese Visa Expert Yu Min Ye: Wechat Contact: +86 132 0176 6319
                    </p>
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