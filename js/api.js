async function buscarPersonagem(nome) {
    
    
    const resposta = await fetch(`https://dattebayo-api.onrender.com/characters?name=${nome}`);
    console.log(nome);
    
    const dados = await resposta.json();

    return dados.characters;

}
