let selectedTime = "10 min";
function selectTime(time) {
    selectedTime = time;
    alert("Selected time control: " + selectedTime);
}
function playNow() {
    alert("Starting a " + selectedTime + " game on Chess Master!");
}
function loginAlert() {
    alert("Login feature coming soon!");
}
function signupAlert() {
    alert("Account creation coming soon!");
}
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("show");
}
