class Aluno {
    #senha
    #nome
    constructor(nome, senha){
        this.#nome;
        this.#senha = senha
    }
    get senha(){
        return this.#senha;
    }
    get nome(){
        return this.#nome;
    } 
    set nome(valor){
        return this.#nome = valor;
    }
    set senha(novaSenha){
        return this.#senha = novaSenha;
    }


}

const aluno1 = new Aluno("Reginaldo", 1234)
console.log(aluno1)

aluno1.nome = "Labaredas";


// Classe filha (Herança)

class pessoa extends Aluno{
    #matricula
    #notas
    constructor(matricula, notas, nome, senha){
        this.#matricula = matricula;
        this.#notas = notas;
        super(nome, senha) // Herda do construtor pai, nome e senha
    }
}