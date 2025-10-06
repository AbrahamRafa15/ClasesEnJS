class Estudiante {
    constructor(nombre, edad, escuela){
        this.nombre = nombre;
        this.edad = edad;
        this.escuela = escuela;
    }

    estudiar(){
        console.log(`${this.nombre} está estudiando`);
    }

    cumplirAños(){
        this.edad += 1;
        console.log(`Feliz cumpleaños ${this.nombre}, ahora tienes ${this.edad} años`);
    }

    graduarse() {
        console.log(`${this.nombre} se ha graduado de ${this.escuela}`);
    }
}

const estudiante = new Estudiante("Diego", 22, "ITAM");
estudiante.estudiar();
estudiante.cumplirAños();
estudiante.graduarse();