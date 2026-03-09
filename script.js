function showPage(page){

let sections=document.querySelectorAll("section");

sections.forEach(sec=>{
sec.classList.remove("active");
});

document.getElementById(page).classList.add("active");

}


function toggleDark(){
document.body.classList.toggle("dark");
}


function klikSaya(){
alert("Terima kasih sudah mengunjungi website saya!");
}


function login(){

let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u==="admin" && p==="123"){
showPage("dashboard");
}else{
alert("Username atau password salah");
}

}