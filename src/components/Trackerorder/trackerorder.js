import { Button } from "bootstrap"; 
import React from "react"; 
export function Trackerorder(){ 
return( 
        <> 
         
 
    {/*footer section*/} 
              <footer class="footer"> 
    <div class="container"> 
      <div class="row text-start"> 
         
        {/* SHIPPING INFO*/} 
        <div class="col-md-3 col-sm-6 mb-4"> 
          <h6>SHIPPING INFO</h6> 
          <ul> 
            <li><a href="#">Payments</a></li> 
            <li><a href="#">Shipping & Exchange</a></li> 
            <li><a href="#">Bulk Queries</a></li> 
            <li><a href="#">Terms & Conditions</a></li> 
            <li><a href="#">Privacy Policy</a></li> 
            <li><a href="#">Fabric/Print Disclaimer</a></li> 
            <a href="#" class="download-btn">📱 Download the Android App</a><br></br> 
       </ul> 
        </div> 
    
    {/*The Company*/} 
        <div class="col-md-3 col-sm-6 mb-4"> 
          <h6>THE COMPANY</h6> 
          <ul> 
            <li><a href="#">About</a></li> 
            <li><a href="#">Our Company</a></li> 
            <li><a href="#">Contact Us</a></li> 
            <li><a href="#">Store Locator</a></li> 
            <li><a href="#">Franchise Enquiry</a></li> 
            <a href="#" class="download-btn"> Download the iOS App</a> 
 
          </ul> 
        </div> 
 
      {/* MY ACCOUNT */} 
    <div class="col-md-3 col-sm-6 mb-4"> 
          <h6>MY ACCOUNT</h6> 
          <ul> 
            <li><a href="#">Track Order</a></li> 
            <li><a href="#">Exchange Request</a></li> 
          </ul> 
        </div> 
 
        {/* EXCLUSIVE BENEFITS*/} 
        <div class="col-md-3 col-sm-6 mb-4"> 
          <h6>EXCLUSIVE BENEFITS</h6> 
          <form> 
            <input type="email" placeholder="Enter email here"/> 
          </form> 
          <p> 
            Apply for our free membership to receive exclusive deals, news, and events. 
          </p> 
          <div class="social-icons mt-3"> 
            <a href="#"><i class="bi bi-facebook"></i></a> 
            <a href="✆✉ⓕ">✆✉ⓕ<i class="bi bi-instagram"></i></a> 
          </div> 
        </div> 
 
      </div> 
 
      <div class="footer-bottom"> 
        © 2025, <strong>HAY!</strong> All rights reserved. 
      </div> 
    </div> 
  </footer> 
        </> 
    ); 
  }