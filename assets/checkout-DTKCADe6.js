import{h as l,c as n,s as t,a as c}from"./highlightCurrentPage-ekClHR1A.js";import{s as i}from"./showEmptyState-BRMYayK0.js";document.addEventListener("DOMContentLoaded",()=>{l()});const a=document.querySelector(".js-checkout-list"),d=document.querySelector(".total");n(t.basketArray,a);t.basketArray.length===0?i("basket"):u(t.basketArray);function u(s){const r=s.reduce((e,o)=>(e+=o.price,e),0);d.innerHTML=`
  <div class="total-wrapper">
    <span class="total-label">Total:</span>
    <span class="total-value">$${r.toFixed(2)}</span>
  </div>
`}a.addEventListener("click",c);
