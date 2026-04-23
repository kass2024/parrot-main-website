import { Container } from "@/components/Container";

export const dynamic = "error";

export default function Page() {
  const html = `<div class="body">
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
                <form action="" method="post">
                    <div class="form-group">
                        <input class="form-field" type="number" name="Amount" value="" placeholder="Amount" required>
                    </div>
                    <div class="form-group">
                        <input class="form-field" type="text" name="reason" value="" placeholder="Reason" required>
                    </div>
                    <div class="form-group">
                        <input class="form-field" type="text" name="names" value="" placeholder="Names" required>
                    </div>
                    <div class="PayButton">
                        <button name="checkout" class="buyBtn" id="start-payment-button">Check Out</button>
                        <!-- <a><button name="payNow" >Buy</button></a> -->
                    </div>
                </form>
                <div class="form">
                    <div class="">
                        
                    </div>
                    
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
                    <div class="con">
                        <h3 class="to1">Reason</h3>

                        <p>
                            
                        </p>
                    </div>
                    <div class="con">
                        <h3 class="to1">Names</h3>

                        <p>
                        
                        </p>
                    </div>



                    <div class="con">
                        <h3 class="to1">Price</h3>
                        <p>
                            
                        </p>
                    </div>

                    <div class="con dis">
                        <h3 class="to1">Discount</h3>
                        <p>
                            0%
                        </p>
                    </div>

                    <div class="h11">
                        <h1>Total:</h1>
                        <h1>
                            
                        </h1>
                    </div>
                    
                </div>
            </div>

        </div>
    </div>
    </div>`;

  return (
    <div className="bg-grid-fade">
      <Container className="py-12 sm:py-16">
        <div className="rounded-3xl bg-white p-6 sm:p-10 ring-1 ring-black/5">
          <h1 className="font-display text-3xl font-black tracking-tight text-black sm:text-4xl">
            checkout admission
          </h1>
          <div className="mt-6 ci4-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Container>
    </div>
  );
}
