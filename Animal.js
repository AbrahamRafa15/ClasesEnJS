class Animal {
    constructor(nombre, edad, tipo) {
        this.nombre = nombre;
        this.edad = edad;
        this.tipo = tipo;
    }

    brincar() {
        console.log(`${this.nombre} está brincando`);
    }

    comer() {
        console.log(`${this.nombre} está comiendo`);
    }

    caminar() {
        console.log(`${this.nombre} está caminando`);
    }
}

const perro = new Animal("Watson", 6, "Perro");
perro.brincar();
perro.comer();
perro.caminar();