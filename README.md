# ClasesEnJS

## ¿Qué son las clases?

Una clase es una abstracción de un objeto que queremos representar de la realidad. Pueden ser casi cualquier cosa, siempre y cuando esté bien definida. En JavaScript, son funciones especiales, que se basan en prototipos de simulan la POO de otros lenguajes.

## Instancia de clase

Primero, debe crearse una clase, la cual utiliza la palabra reservada `class`. Posteriormente, se puede instanciar una clase con la siguiente sintaxis:
```JavaScript
class Clase{}

const miClase = new Clase();
```
Vemos que es similar a muchos lenguajes de programación, con la palabra `new`. En caso de que tenga parámetros, es necesario implementar un constructor para que la clase obtenga esos parámetros.

Otra forma de definir clases es por la expresión de clases, que puede ser nombradas o anónimas, tal como se muestra en los ejemplos:
```JavaScript
// Anónima
let Rectangulo = class {
    constructor(alto, ancho){
        this.alto = alto;
        this.ancho = ancho;
    }
}

console.log(Rectangulo.name);
// output: "Rectangulo"

// Nombrada
let Rectangulo = class Rectangulo2 {
    constructor(alto, ancho) {
        this.alto = alto;
        this.ancho = ancho;
    }
}

console.log(Rectangulo.name);
// output: "Rectangulo2"
```

## Métodos

Los métodos son acciones que puede realizar una clase con sus parámetros o con la lógica que se le haya asignado.

### Constructor

Ya se mencionó uno de los más importantes, el constructor, el cual es un método que se encarga de "construir" la clase, es decir, asignar los parámetros que se le haya dado y de que en la instancia de clase, se puedan utilizar todas las propiedades de la clase.

### Métodos estáticos

Son métodos que se pueden llamar sin necesidad de instanciar una clase y no se pueden utilizar si se instanció la clase. Simplemente con hacer referencia a la clase, los métodos se pueden acceder.

### Construcción de métodos y funciones

Se pueden poner los métodos y funciones de dos diferentes formas, corta y larga:
```JavaScript
//Corta
class Avion {
    volar() {
        return "Estoy volando"
    }
}

//Larga
class Avion {
    volar = function() {
        return "Estoy volando";
    }
}
```
### This

La palabra reservada `This` se utiliza para hacer referencia al objeto que instanció la clase, por lo que se puede acceder a sus atributos.

## Herencia

Para utilizar herencia, podemos utilizar la palabra reservada `extends` con la que le indicamos a una clase que es "hija" de otra clase que tiene sus métodos y sus atributos. Un ejemplo podría ser que la clase padre es "Vehículo", la cual tiene como métodos encender, apagarse y avanzar; clases hijas podrían ser Automóviles, Aviones, Barcos, etc.

Otra palabra importante en este contexto es `super`, la cual nos permite llamar funciones de la clase padre. En nuestro ejemplo, podríamos llamar desde el Automóvil el método de encender del Vehículo. 

## Referencias
ManzDev. (s.f.). _Clases en Javascript._ https://lenguajejs.com/javascript/oop/clases/ 
MDN. (s.f.). _Classes._ https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Classes
