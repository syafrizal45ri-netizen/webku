let user =
JSON.parse(
localStorage.getItem("loginUser")
);

if(!user){

location.href="index.html";

}

const konsol =
document.getElementById("konsol");

const durasi =
document.getElementById("durasi");

const harga =
document.getElementById("harga");

function hitungHarga(){

let tarif = 0;

if(konsol.value==="PS3"){

tarif=15000;

}else{

tarif=25000;

}

harga.innerText=
tarif*(durasi.value||0);

}

durasi.addEventListener(
"input",
hitungHarga
);

konsol.addEventListener(
"change",
hitungHarga
);

document
.getElementById("bookingForm")
.addEventListener(
"submit",

function(e){

e.preventDefault();

let booking = {

nama:user.nama,

email:user.email,

konsol:konsol.value,

tanggal:
document.getElementById("tanggal").value,

jam:
document.getElementById("jam").value,

durasi:
document.getElementById("durasi").value,

pemain:
document.getElementById("pemain").value,

harga:
harga.innerText,

status:"Menunggu"

};

let bookings =
JSON.parse(
localStorage.getItem("bookings")
)||[];

bookings.push(booking);

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

alert(
"Booking berhasil"
);

});

