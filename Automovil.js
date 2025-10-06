class Automovil {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    encender() {
        console.log(`El ${this.marca} ${this.modelo} está encendiendo`);
    }

    acelerar() {
        console.log(`El ${this.marca} ${this.modelo} está acelerando`);
    }

    frenar() {
        console.log(`El ${this.marca} ${this.modelo} está frenando`);
    }

}

const auto = new Automovil("Koenigsegg", "Jesko", 2012);
auto.encender();
auto.acelerar();
auto.frenar();