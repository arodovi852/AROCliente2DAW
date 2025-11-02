const input = document.getElementById("search");
const results = document.getElementById("results");
const info = document.getElementById("pokemon-info");


let pokemons = [];

async function cargarPokemons() {
  const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
  const datos = await respuesta.json();
  pokemons = datos.results;
}

cargarPokemons();

input.addEventListener("input", () => {
  const texto = input.value.toLowerCase();
  results.innerHTML = "";

  if (texto.length < 2) {
    return;
  }


  const coincidencias = pokemons.filter(p => p.name.startsWith(texto));


  coincidencias.slice(0, 10).forEach(p => {
    const li = document.createElement("li");
    li.textContent = p.name;
    li.addEventListener("click", () => mostrarInfoPokemon(p.name));
    results.appendChild(li);
  });
});


async function mostrarInfoPokemon(nombre) {
  results.innerHTML = "";
  input.value = nombre;

  const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

  if (!respuesta.ok) {
    info.innerHTML = "<p>No se encontró el Pokémon</p>";
    info.classList.remove("hidden");
    return;
  }

  const pokemon = await respuesta.json();


  info.innerHTML = `
    <h2>${pokemon.name.toUpperCase()}</h2>
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    <p>Altura: ${pokemon.height / 10} m</p>
    <p>Peso: ${pokemon.weight / 10} kg</p>
    <p>Tipo: ${pokemon.types[0].type.name}</p>
  `;

  info.classList.remove("hidden");
}