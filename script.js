let selectedBus='';
let ticketPrice=0;
let selectedSeats=[];
const seatWrap=document.getElementById('seats');
for(let i=1;i<=24;i++){
  const seat=document.createElement('div');
  seat.classList.add('seat');
  seat.innerText=i;
  if([3,7,12,18].includes(i))seat.classList.add('booked');
  seat.onclick=()=>toggleSeat(seat,i);
  seatWrap.appendChild(seat);
}function searchBus(){
  alert('Showing available buses...');

  }
function selectBus(name,price){
  selectedBus=name;
  ticketPrice=price;
  document.getElementById('busName').innerText=name;updateSummary();
}
function toggleSeat(el,num){
  if(el.classList.contains('booked'))return;
  if(!selectedBus){
    alert('Please select a bus first');
    return;
}
el.classList.toggle('selected');
if(selectedSeats.includes(num)){
  selectedSeats=selectedSeats.filter(s=>s!==num);
}else{selectedSeats.push(num);
  
}updateSummary();
}
function updateSummary(){
  document.getElementById('seatCount').innerText=selectedSeats.length;
  document.getElementById('total').innerText=selectedSeats.length*ticketPrice;
}
function bookNow(){
  if(!selectedBus||selectedSeats.length===0){
    alert('Select bus and seats first');
    return;
  }alert('Booking Confirmed!');
}
