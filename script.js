let next = document.querySelector(".next");
let prev = document.querySelector(".prev");

next.addEventListener("click", ()=>{
let items = document.querySelectorAll(".item");
document.querySelector(".slide").appendChild(items[0]);
});

prev.addEventListener("click", ()=>{
let items = document.querySelectorAll(".item");
document.querySelector(".slide").prepend(items[items.length-1]);
});

/* AUTO SLIDE */
function autoSlide(){
next.click();
setTimeout(autoSlide, 5000);
}
autoSlide();

/* BOOKING LOGIC */

document.getElementById("bookingForm").addEventListener("submit",function(e){
e.preventDefault();

let zoo = document.getElementById("zoo").value;
let date = document.getElementById("date").value;
let adult = document.getElementById("adult").value;
let child = document.getElementById("child").value;

let total = (adult*200)+(child*100);

document.getElementById("result").innerHTML =
`
<h3>Booking Successful ✅</h3>
Zoo: ${zoo}<br>
Date: ${date}<br>
Adults: ${adult}<br>
Children: ${child}<br>
<b>Total Amount: ₹${total}</b>
`;

});
