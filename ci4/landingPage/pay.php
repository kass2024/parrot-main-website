<?php
// PHP variables
// $customer_id = $_SESSION['uniqueUserId'];

$customer_phone = 2507;
$customer_email = 'infos@visaconsultantcanada.com';
$customer_name = 'Golden';
$transaction_id = rand(1, 999999) . 'code' . date('ymdhis') . rand(10000, 999999);
$type=1;
?>
<form class="FinalForm" method="POST" action="https://checkout.flutterwave.com/v3/hosted/pay">
    <input type="hidden" name="public_key" value="FLWPUBK-6dc9c58b5a29bfcc95a32ac13fe612aa-X" />
    <input type="hidden" name="customizations[title]" value="visaconsultantcanada" />
    <input type="hidden" name="customizations[description]" value="Apply Visa" />
    <input type="hidden" name="customizations[logo]" value="https://visaconsultantcanada.com/assets/images/logo.png" />
    <input type="hidden" name="customer[email]" value="<?php echo $customer_email; ?>" />
    <input type="hidden" name="customer[name]" value="<?php echo $customer_name; ?>" />
    <input type="hidden" name="tx_ref" value="<?php echo $transaction_id; ?>" />
    <input type="hidden" name="amount" value="<?php echo $finalAmount; ?>" />
    <input type="hidden" name="currency" value="USD" />
    <input type="hidden" name="redirect_url" value="https://visaconsultantcanada.com/TransactionCompleted.php?type=<?php echo $type; ?>" />
    <div class="PayButton">
        <button type="submit" class="buyBtn" id="start-payment-button">Pay Now</button>
        <!-- <a><button name="payNow" >Buy</button></a> -->
    </div>
</form>
<!-- <script src="../js/preventFormResubmition.js"></script> -->
