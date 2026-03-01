const btn = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copy = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");
btn.addEventListener("click", ()=>{
    createPassword()
})
copy.addEventListener("click", ()=>{
    copypassword();
    if(inputEl.value !== ""){
    alertContainerEl.classList.remove("active");
    setTimeout(()=>{
        alertContainerEl.classList.add("active");
    }, 2000);
}
})
function createPassword(){

    let  password="";
    let chars = "abcdefghijklmnopqrstuvwxyz1234567890@!#$%^&*()";
    let length =14;
    for(i=0 ; i<length; i++)
    {
        let x = Math.floor(Math.random()*chars.length);
        password+=chars.charAt(x);
    }
    console.log(password);
    inputEl.value=password;
}
function copypassword(){
        
    inputEl.select();
    inputEl.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(inputEl.value);
    //alert("Password copied to clipboard");
    alertContainerEl.innerHTML= inputEl.value + " copied ";

}