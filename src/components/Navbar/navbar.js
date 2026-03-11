import React from "react"; 
 
export function Navbar(){ 
    return( 
        <> 
         {/* Navbar --*/} 
  <nav class="navbar navbar-expand-lg navbar-dark fixed-top"> 
    <div class="container"> 
      <a class="navbar-brand fw-bold text-warning" href="#">HAY!</a> 
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs
target="#navbarNav"> 
        <span class="navbar-toggler-icon"></span> 
      </button> 
 
      <div class="collapse navbar-collapse" id="navbarNav"> 
        <ul class="navbar-nav ms-auto"> 
          <li class="nav-item"><a class="nav-link" href="#home">HOME</a></li> 
          <li class="nav-item"><a class="nav-link" href="#new">NEW</a></li> 
          <li class="nav-item"><a class="nav-link" href="#shop">SHOP</a></li> 
          <li class="nav-item"><a class="nav-link" href="#tracker">TRACKER 
ORDER</a></li> 
          <li class="nav-item"><a class="nav-link" href="#store">STORE 
LOCATOR</a></li> 
          <li class="nav-item"><a class="nav-link" href="#franchise">FRANCHISE 
ENQUIRY</a></li> 
        </ul> 
      </div> 
    </div> 
  </nav> 
    </> 
    );
  }