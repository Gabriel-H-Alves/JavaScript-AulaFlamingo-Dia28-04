class animal {
    constructor (nome, dataNascimento, raca){
        this.nomeAnimal = nome
        this.dataNascimentoAnimal = dataNascimento
        this.racaAnimal = raca
    }
    exibirDadosAnimal(tipoAnimal){
        console.log(`O  ${tipoAnimal}, tem o nome de ${this.nomeAnimal} nasceu ${this.dataNascimentoAnimal} e é da raça ${this.racaAnimal}. `)
    }
}
const gato = new animal("Beto", "22/06/2006", "Persa")
const cachorro = new animal("Neco", "10/01/2018", "Indefinido")
const passaro = new animal("Loro", "18/12/2006", "Papagaio")
gato.exibirDadosAnimal("gato")
cachorro.exibirDadosAnimal("cachorro")
passaro.exibirDadosAnimal("passaro")