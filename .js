let atletas = [
  {
    nome: "Cesar Abascal",
    idade: 14, 
    peso: 48,
    altura: 1.74,
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    idade: 17,
    peso: 62,
    altura: 1.89,
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    idade: 23,
    peso: 75,
    altura: 1.91,
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    idade: 31,
    peso: 89,
    altura: 1.96,
    notas: [10, 10, 10, 9, 9.5]
  }
];


class Atleta {
constructor(nome, idade, peso, altura, notas) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.altura = altura;
    this.notas = notas;
  };
calculaCategoria() {
  if (this.idade >= 9 && this.idade<=11){
  return "Infantil";}
else if (this.idade >= 12 && this.idade<=13) {
  return "Juvenil";}
else if (this.idade >= 14 && this.idade<= 15) {
    return "Intermediário";}
else if (this.idade >= 16 && this.idade<=30) {
  return "Adulto";}
  else if (this.idade >= 31) {
    return "Sem categoria";}
  }    
    calculaIMC() {
      return this.peso / (this.altura* this.altura);
    }
    calcularMediaValida() {
  
    let notasOrdenadas = [...this.notas].sort((a, b) => a - b);

    let notasValidas = notasOrdenadas.slice(1, 4);

    let soma = notasValidas.reduce((acc, nota) => acc + nota, 0);

    return soma / notasValidas.length;

  }
    obtemNomeAtleta() {
      return this.nome;
    } 
    obtemIdadeAtleta() {
      return this.idade;
    } 
    obtemPesoAtleta() { 
      return this.peso;
    } 
    obtemNotaAtleta() {
      return this.notas;
    }
    obtemCategoriaAtleta() { 
      return this.calculaCategoria();
    }
    obtemIMC() {
      return this.calculaIMC();
    }
    obtemMediaValida() {
      return this.calcularMediaValida();
    }

  }
  let listaAtletas = atletas.map(atleta =>
  new Atleta(
    atleta.nome,
    atleta.idade,
    atleta.peso,
    atleta.altura,
    atleta.notas
  )
)
listaAtletas.forEach(atleta => {
console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Categoria: ${atleta.obtemCategoriaAtleta()}`);
console.log(`IMC:${atleta.obtemIMC()}`);
console.log(`Média:${atleta.obtemMediaValida()}`);
});