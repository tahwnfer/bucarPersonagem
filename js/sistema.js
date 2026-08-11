const resultados = document.getElementById("resultados");
resultados.style.display = "none";

const input = document.getElementById("pesquisa");

const btnBuscar = document.getElementById("btn-buscar");

async function pesquisar(){
    const nome = input.value.trim();
    if(!nome){
        return;
    }
    const characters = await buscarPersonagem(nome);

    exibirResultados(characters);
}
btnBuscar.addEventListener("click", pesquisar);

input.addEventListener("keydown", (event)=> {
    if(event.key === "Enter"){
        pesquisar();
    }
})

function exibirResultados(characters) {
    resultados.innerHTML = "";

    if (characters.length === 0) {
        resultados.innerHTML = `
        <div class="erro">
        <h1>  (╯︵╰,) </h1>
        <h2>Sinto muito , personagem não encontrado</h2>
        <p>funciona somente com personagens de NARUTO !</p>
        </div>`;

        resultados.style.display = "flex";
        return;
    }
    characters.forEach((character) => {
        const cardMain = document.createElement("ContainerResultados");

        cardMain.classList.add("ContainerResultados");

        cardMain.innerHTML = `
        <img src="${character.images[0]}" "alt="${character.name}">
            <h2>${character.name}</h2>
            <p ID:${character.id}></p>
        `;

        resultados.appendChild(cardMain);

    });
    resultados.style.display = "flex";

}