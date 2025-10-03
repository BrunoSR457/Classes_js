function Veiculo(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
}

function Carro(marca, modelo, portas) {
    Veiculo.call(this, marca, modelo); 
    this.portas = portas;
}

function Moto(marca, modelo, cilindradas) {
    Veiculo.call(this, marca, modelo); 
    this.cilindradas = cilindradas;
}

const carro1 = new Carro("Toyota", "Corolla", 4);
const carro2 = new Carro("Honda", "Civic", 4);
const moto1 = new Moto("Yamaha", "MT-07", "689cc");

console.log(carro1);
console.log(carro2);
console.log(moto1);
