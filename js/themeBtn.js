const botao = document.getElementById("themeBtn");

let dark = false;


botao.addEventListener("click",()=>{

    dark = !dark;

    document.body.classList.toggle("dark");

    botao.innerHTML = dark
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    lucide.createIcons();

});