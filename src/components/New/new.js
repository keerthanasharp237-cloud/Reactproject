import { Button } from "bootstrap"; 
import React from "react"; 
export function New(){ 
return( 
<> 
{/*-- Section Title --*/} 
  <section class="py-5 text-center"> 
    <div class="container"> 
     
      <div class="row g-4"> 
         
        {/*-- Product 1 --*/} 
        <div class="col-md-3 col-sm-6"> 
          <div class="product-card shadow-sm"> 
            <span class="badge-tag new">New</span> 
            <img src="https://www.hayclothing.in/cdn/shop/files/Artboard2_b8471b42-5227-4264-83e8-f6566179127a.png?v=1759478514&width=1100" alt="Dress 1"/> 
                        <h6 class="card-title">Nritya Lavender printed 2 Piece Linen Shimmer 
Kurta with Dupatta</h6> 
        <p class="price">Rs.1,999</p> 
        <button className="btn btn-outline-dark">S</button> <button className="btn 
btn-outline-dark">M</button> <button className="btn btn-outline-dark">L</button> 
<button className="btn btn-outline-dark">XL</button> <button className="btn btn
outline-dark">XLL</button> 
 
          </div> 
        </div> 
 
        {/*-- Product 2 --*/} 
        <div class="col-md-3 col-sm-6"> 
          <div class="product-card shadow-sm"> 
            <span class="badge-tag">New</span> 
            <img src="https://www.hayclothing.in/cdn/shop/files/Artboard7_f15fb937-db15-4b91-ac28-a14226a3ea7e.png?v=1759990390&width=1100" alt="Dress 2"/> 
           <h6 class="card-title">Bloomveil Half-White printed 2 Piece Linen Blend Kurta 
with Dupatta</h6> 
        <p class="price">Rs.2,999</p> 
        <button className="btn btn-outline-dark">S</button> <button className="btn 
btn-outline-dark">M</button> <button className="btn btn-outline-dark">L</button> 
<button className="btn btn-outline-dark">XL</button> <button className="btn btn
outline-dark">XLL</button> 
          </div> 
        </div> 
 
        {/*-- Product 3 --*/} 
        <div class="col-md-3 col-sm-6"> 
          <div class="product-card shadow-sm"> 
            <span class="badge-tag">New</span> 
            <img src="https://www.hayclothing.in/cdn/shop/files/Artboard5_b5791a7d-9ab4-43cd-b5a1-c437c523acce.png?v=1759991023&width=1780" alt="Dress 3"/> 
                      <h6 class="card-title">Tanira Brown printed 2 Piece Khata Silk Kurta 
with Dupatta</h6> 
        <p class="price">Rs.1,999</p> 
        <button className="btn btn-outline-dark">S</button> <button className="btn 
btn-outline-dark">M</button> <button className="btn btn-outline-dark">L</button> 
<button className="btn btn-outline-dark">XL</button> <button className="btn btn
outline-dark">XLL</button> 
 
          </div> 
        </div> 
 
        {/*-- Product 4 --*/} 
        <div class="col-md-3 col-sm-6"> 
          <div class="product-card shadow-sm"> 
            <span class="badge-tag new">New</span> 
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaUlsAR70AzYhuG5oRDdcj_QtceojjXWwePg&s" alt="Dress 4"/> 
                        <h6 class="card-title">Mistyrose Pink printed 2 Piece Muslin Shimmer 
Butti Kurta with Dupatta</h6> 
        <p class="price">Rs.2,499</p> 
        <button className="btn btn-outline-dark">S</button> <button className="btn 
btn-outline-dark">M</button> <button className="btn btn-outline-dark">L</button> 
<button className="btn btn-outline-dark">XL</button> <button className="btn btn
outline-dark">XLL</button> 
 
          </div> 
        </div> 
 
      </div> 
     {/*-- View More Button --*/} 
      <div class="mt-5"> 
        <button class="view-more-btn">VIEW MORE</button> 
      </div> 
    </div> 
  </section> 
   
  </> 
    ); 
} 