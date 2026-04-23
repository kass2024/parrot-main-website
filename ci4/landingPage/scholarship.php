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
     .heading {
    text-align: center;
  }

  .heading h2 {
    font-size: 24px; /* Adjust the size as needed */
  }
    .links {
    text-align: center; /* Center align the content */
  }

  .links ul {
    list-style-type: decimal; /* Use numbers for the list */
    padding-left: 20px; /* Add padding to the left */
    display: inline-block; /* Display the list as inline-block */
    text-align: left; /* Left align the list */
  }

  .links li {
    margin-bottom: 10px; /* Add spacing between list items */
  }

  .links a {
    color: blue; /* Change link color */
    text-decoration: none; /* Remove underlines from links */
  }

  .links a:hover {
    text-decoration: underline; /* Add underline on hover */
  }
</style>
</head>

<body>
    <div class="paragraph">

  <div class="heading">

    <h2>Available Scholarships</h2>

  </div>

  <div class="links">

    <ul>

      <li>

        <a href="<?php echo base_url('PHD_PARTIAL_SCHOLARSHIP'); ?>">

          PHD PARTIAL SCHOLARSHIP EMPLOYMENT PROGRAM  AT USA

        </a>

      </li>
      <li>

        <a href="<?php echo base_url('MASTERS_PARTIAL_SCHOLARSHIP'); ?>">

          MASTERS  PARTIAL SCHOLARSHIP EMPLOYMENT PROGRAM  AT USA

        </a>

      </li>
       <li>

        <a href="<?php echo base_url('Chinese_Government_Scholarship_Application'); ?>">

          CHINESE GOVERNMENT SCHOLARSHIP APPLICATION NOTICES FOR HIGH-LEVEL POSTGRADUATE PROGRAM, DEADLINE MARCH 20TH, 2024

        </a>

      </li>
        <li>

        <a href="<?php echo base_url('AUSTRALIA_FULL_FUNDED_SCHOLARSHIP'); ?>">

         AUSTRALIA'S FULL FUNDED SCHOLARSHIP MASTERS AND PHD PROGRAM

        </a>

      </li>

      <!-- other links -->

    </ul>

  </div>

</div>
 <?php
include('footer.php');
?>
</body>

</html>