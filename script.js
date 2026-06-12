async function buscarPokemon() {

    const nome = document
        .getElementById("pokemon")
        .value
        .toLowerCase()
        .trim();

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = "Carregando...";

    try {

        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nome}`
        );

        if (!resposta.ok) {
            throw new Error("Pokémon não encontrado");
        }

        const dados = await resposta.json();

        resultado.innerHTML = `
            <h2>${dados.name}</h2>
            <img src="${dados.sprites.front_default}">
            <p><strong>Altura:</strong> ${dados.height}</p>
            <p><strong>Peso:</strong> ${dados.weight}</p>
            <p><strong>Tipo:</strong> ${dados.types[0].type.name}</p>
        `;

    } catch (erro) {

        resultado.innerHTML = `
            <p>Pokémon não encontrado!</p>
        `;

    }
}