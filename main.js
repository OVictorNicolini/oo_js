function CarrosSimples(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
}

function CarroEletrico(marca, modelo, ano, autonomia) {
    CarrosSimples.call(this, marca, modelo, ano);
    this.autonomia = autonomia; // autonomia em km
}

function CarroEsportivo(marca, modelo, ano, velocidadeMaxima) {
    CarrosSimples.call(this, marca, modelo, ano);
    this.velocidadeMaxima = velocidadeMaxima;
}

// Instâncias de objetos
const carro1 = new CarrosSimples("Toyota", "Corolla", "2020");
const carro2 = new CarrosSimples("Honda", "Civic", "2018");
const carro3 = new CarrosSimples("Ford", "Focus", "2022");
const eletrico = new CarroEletrico("Tesla", "Model 3", "2023", 500);
const esportivo = new CarroEsportivo("Ferrari", "488", "2021", 330);


console.log(carro1);
console.log(carro2);
console.log(carro3);
console.log(carro1);
console.log(carro2);
console.log(carro3);
console.log(eletrico);
console.log(esportivo);

