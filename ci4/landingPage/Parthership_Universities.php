<?php 
include 'db.php';

// Fetch APPROVED universities with website
$universities = $conn->query("
SELECT school_name, school_website 
FROM schools 
WHERE status='APPROVED'
ORDER BY school_name ASC;
");
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Parrot Canada Visa Consultant Co. Ltd.</title>

<!-- Tawk.to live chat -->
<script type="text/javascript">
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function(){
var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
s1.async = true;
s1.src = 'https://embed.tawk.to/6707887acec6d0125df476cc/1i9qmq8ju';
s1.charset = 'UTF-8';
s1.setAttribute('crossorigin', '*');
s0.parentNode.insertBefore(s1, s0);
})();
</script>

<style>
:root {
  --primary-color: #007bff;
  --text-color: #333333;
  --background-color: #f9f9f9;
  --container-bg: #ffffff;
  --footer-bg: #333333;
  --footer-text: #ffffff;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--background-color);
  margin: 0;
  padding: 20px;
  color: var(--text-color);
  line-height: 1.6;
}

.container {
  max-width: 960px;
  margin: 40px auto;
  background-color: var(--container-bg);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 30px;
}

h1 {
  color: var(--primary-color);
  font-size: 2.5em;
  text-align: center;
  margin-bottom: 25px;
}

h2 {
  color: var(--primary-color);
  font-size: 1.8em;
  margin-top: 30px;
  margin-bottom: 15px;
  border-bottom: 2px solid var(--primary-color);
  padding-bottom: 5px;
}

p, li {
  color: #555555;
}

ul, ol {
  padding-left: 25px;
  margin-bottom: 20px;
}

li {
  margin-bottom: 10px;
  text-align: justify;
}

a {
  color: var(--primary-color);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

.footer {
  text-align: center;
  padding: 20px;
  background-color: var(--footer-bg);
  color: var(--footer-text);
  margin-top: 50px;
  border-radius: 8px;
}

.footer p {
  margin: 0;
}

strong {
  font-weight: bold;
}
</style>
</head>
<body>

<div class="container">
  <h1>Partners of Parrot Canada Visa Consultant</h1>

  <p><strong>Industry:</strong> 
    <span style="color: var(--primary-color);">Educational Consulting</span>
  </p>

  <h2>Mission</h2>
  <p>To recruit international students from East Africa, across all of Africa, and around the world...</p>

  <h2>Services</h2>
  <ul>
    <li><strong>Admission Letter Application Assistance:</strong> Helping students choose and apply to institutions.</li>
    <li><strong>Visa Application Processing:</strong> Ensuring accurate visa applications.</li>
    <li><strong>Consultation Services:</strong> Personalized guidance for every student.</li>
  </ul>

  <h2>Training</h2>
  <p>We are being trained by: <strong>Global University System (GUS)</strong></p>
  <p>This ongoing ICEF training has enabled significant progress.</p>

  <h2>Complete Partner & Affiliated Universities / Institutions</h2>

<ol>
<?php
if ($universities && $universities->num_rows > 0) {

    while ($u = $universities->fetch_assoc()) {

        $name = htmlspecialchars($u['school_name']);
        $url  = trim($u['school_website']);

        // Handle website formatting
        if (!empty($url)) {

            // Clean domain display (remove https, http, www)
            $display = preg_replace('/https?:\/\/(www\.)?/i', '', $url);
            $display = rtrim($display, '/');

            echo "<li>{$name} (<a href='{$url}' target='_blank'>{$display}</a>)</li>";
        } 
        else {
            echo "<li>{$name}</li>";
        }
    }

} else {
    echo "<li>No approved universities found.</li>";
}
?>
</ol>

  <h2>Partnership with Recruitment Organizations</h2>
  <ul>
    <li>Global University System (<a href="https://guscanada.com/" target="_blank">guscanada.com</a>)</li>
    <li>Global Group of Education (<a href="https://www.globalgroupofeducation.com/" target="_blank">globalgroupofeducation.com</a>)</li>
    <li>Apply Board (<a href="https://www.applyboard.com/" target="_blank">applyboard.com</a>)</li>
    <li>Global Academia (<a href="https://apply.globalacademia.com/" target="_blank">apply.globalacademia.com</a>)</li>
    <li>British Council (<a href="https://agent-counsellor-ukhub.britishcouncil.org" target="_blank">britishcouncil.org</a>)</li>
    <li>Agent Bee (<a href="https://agentbee.net/" target="_blank">agentbee.net</a>)</li>
    <li>Coursefinder.ai (<a href="https://coursefinder.ai/" target="_blank">coursefinder.ai</a>)</li>
  </ul>

  <h2>Target Market</h2>
  <p>We serve students from East Africa, Africa, and worldwide.</p>

  <p><strong>OUR OFFICES – PARROT CANADA VISA CONSULTANT CO. LTD</strong></p>

  <ul>
    <li><img src="https://flagcdn.com/24x18/rw.png"> <strong>RWANDA</strong><br>
      📍 Town Center Building, Kigali<br>
      📧 <a href="mailto:infos@visaconsultantcanada.com">infos@visaconsultantcanada.com</a>
    </li>

    <li><img src="https://flagcdn.com/24x18/ke.png"> <strong>KENYA</strong><br>
      📍 Embu Dallas, CFF Street<br>
      📧 <a href="mailto:info@visaconsultantcanada.co.ke">info@visaconsultantcanada.co.ke</a>
    </li>

    <li><img src="https://flagcdn.com/24x18/gh.png"> <strong>GHANA</strong><br>
      📍 Ahinsah Estate - Kumasi<br>
      📧 <a href="mailto:admission@visaconsultantcanada.com">admission@visaconsultantcanada.com</a>
    </li>

    <li><img src="https://flagcdn.com/24x18/zm.png"> <strong>ZAMBIA</strong><br>
      📍 Bonaventure, Lusaka<br>
      📧 <a href="mailto:infos@visaconsultantcanada.com">infos@visaconsultantcanada.com</a>
    </li>

    <li><img src="https://flagcdn.com/24x18/tz.png"> <strong>TANZANIA</strong><br>
      📍 Ubungo District, Dar Es Salaam<br>
      📧 <a href="mailto:infos@visaconsultantcanada.com">infos@visaconsultantcanada.com</a>
    </li>

    <li><img src="https://flagcdn.com/24x18/kr.png"> <strong>SOUTH KOREA</strong><br>
      📍 Suwon, Paldal-gu<br>
      📞 +82 10 9862 0978
    </li>
  </ul>

  <p><strong>General Contact Info</strong><br>
    📱 WhatsApp: <a href="https://wa.me/14382906688" target="_blank">+1-438-290-6688</a><br>
    📞 Phone: +1-263-588-5750<br>
    📧 <a href="mailto:infos@visaconsultantcanada.com">infos@visaconsultantcanada.com</a><br>
    🌐 <a href="https://www.visaconsultantcanada.com" target="_blank">www.visaconsultantcanada.com</a>
  </p>

  <h2>Unique Selling Points</h2>
  <ul>
    <li><strong>Expert Guidance:</strong> Deep understanding of international education systems.</li>
    <li><strong>Strong Partnerships:</strong> Ties with leading global educational institutions.</li>
    <li><strong>Comprehensive Support:</strong> From course selection to arrival abroad.</li>
  </ul>
</div>

<footer class="footer">
  <p>&copy; 2023 Parrot Canada Visa Consultant Co. Ltd.</p>
</footer>

</body>
</html>
