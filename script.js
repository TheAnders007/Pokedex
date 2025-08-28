const pokeContainer = document.querySelector("#pokeContainer");
const pokemonCount = 151;
const colors = {
    fire: '#da6060ff',
    grass: '#7fe986ff',
    electric: '#f5d94bff',
    water: '#5fcafcff',
    ground: '#df8933ff',
    rock: '#91915dff',
    fairy: '#ec90bbff',
    poison: '#90559cff',
    bug: '#c8f166ff',
    dragon: '#97b3e6',
    psychic: '#f1b8d3ff',
    flying: '#F5F5F5',
    fighting: '#d1a573ff',
    normal: '#F5F5F5',
    ice: '#90e0ffff',
    ghost: '#672dc4ff',
}
const mainTypes = Object.keys(colors);

const fetchPokemons = async () => {
    for(let i = 1; i <= pokemonCount; i++) {
        await getPokemon(i);
    }
}

const getPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const resp = await fetch(url);
    const data = await resp.json();
    console.log(data);
    createPokemonCard(data);
}   

const createPokemonCard = (pokemon) => {
   const card = document.createElement('div')
   card.classList.add('pokemon');

   const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);

   const pokeTypes = pokemon.types.map(type => type.type.name);
   

   let type = mainTypes.find(type => pokeTypes[0].indexOf(type) > -1);
   const color = colors[type];
   if (pokeTypes.length > 1){
     type = pokeTypes[0][0].toUpperCase() + pokeTypes[0].slice(1) + ' / ' + pokeTypes[1][0].toUpperCase() + pokeTypes[1].slice(1);
   }
    else {
     type = pokeTypes[0][0].toUpperCase() + pokeTypes[0].slice(1);
    }
 

   card.style.backgroundColor = color;

   const pokemonInnerHTML = `
    <div class="imgContainer">
         <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${pokemon.name}">
    </div>
    <div class="info">
         <span class="number">#${pokemon.id}</span>
         <h3 class="name">${name}</h3>
         <small class="type">Type: ${type}</small>
    </div>
    `  
   card.innerHTML = pokemonInnerHTML;
   pokeContainer.appendChild(card);
 }

fetchPokemons();