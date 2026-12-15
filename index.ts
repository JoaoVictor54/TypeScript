







async function pesquisar():Promise<void>{

    try {
        
        let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
        if (!response.ok){
            throw new Error("Pokemon não encontrado!!");
        }       
        let data = await response.json();

        let pokemons: Array<{name:string}> = data.results;
        pokemons.forEach(element => console.log(element.name));




    
    } catch (error) {
        console.log(error);
    }

console.log("asdasdasd");
console.log("dsdsdsa");
console.log("asdasdasd");
console.log("dsdsdsa");
console.log("asdasdasd");
console.log("dsdsdsa");
console.log("asdasdasd");
console.log("dsdsdsa");
console.log("asdasdasd");
console.log("dsdsdsa");
}

pesquisar();