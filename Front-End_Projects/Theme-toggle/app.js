const button = document.getElementById('toggleTheme');

button.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode");
})