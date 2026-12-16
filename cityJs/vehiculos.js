class Vehiculo{
    constructor(config){
        // datos báscios
        this.nombre=config.nombre;
        this.sprite=config.sprite;
        // datos coches
        this.marchas=config.marchas;
        this.velocidadPorMarcha=config.velocidadPorMarcha;
        this.aceleracion=config.aceleracion;
        this.frenado=config.frenado;
        this.velocidadMaximaAtras=config.velocidadMaximaAtras;

        // estado actual
        this.marchaActual=1;
        this.velocidad=0;
        // combustible
        this.combustible=config.combustible;
        this.combustibleMax=config.combustibleMax;
    }
    get velocidadMaxima(){
        return this.velocidadPorMarcha[this.marchaActual-1];
    }
    subirMarcha(){
        if (this.marchaActual<this.marchas) this.marchaActual++;
    }
    bajarMarcha(){
        if (this.marchaActual>1) this.marchaActual--;
    }
    acelerar(){
        this.velocidad+=this.aceleracion;
        if (this.velocidad>this.velocidadMaxima) this.velocidad=this.velocidadMaxima;
    }
    atras(){
        this.velocidad-=this.aceleracion;
        if (this.velocidad<-this.velocidadMaximaAtras){
            this.velocidad = -this.velocidadMaximaAtras;
        }
    }
    frenar(){
        this.velocidad -= this.frenado;
        if (this.velocidad<0) this.velocidad=0;
    }
    actualizarSinAcelerador(){
        if (this.velocidad>0){
            this.velocidad -= this.frenado;
            if(this.velocidad<0) this.velocidad=0;
        }
    }
    // funciónes del combustible
    gastoCombustible(juego){
        if (this.combustible>0){
            this.combustible--;
            juego.textoCombustible.text="C.: " + this.combustible;
        }
        if (this.combustible<=0){
            this.llenarCombustible();
        }
    }
    llenarCombustible(){
        this.combustible=this.combustibleMax;
    }
}

// coches del juego
// Aceleración: 0.1 tarda mas, 2 tarda menos
const VEHICULOS={
    camioneta: new Vehiculo({
        nombre: 'Camioneta',
        sprite: 'base',
        marchas: 5,
        velocidadPorMarcha: [
            20, 60, 80, 100, 125
        ],
        aceleracion: 1, frenado: 2.4, velocidadMaximaAtras: 22,
        combustible: 100, combustibleMax: 100
    }),
    camionetaCargada: new Vehiculo({
        nombre: 'Camioneta cargada',
        sprite: 'cargado',
        marchas: 5,
        velocidadPorMarcha: [
            30, 70, 90, 110, 135
        ],
        aceleracion: 0.8, frenado: 2.6, velocidadMaximaAtras: 40,
        combustible: 120, combustibleMax: 120
    }),
    purple: new Vehiculo({
        nombre: 'Purple car', sprite: 'purple', marchas: 6,
        velocidadPorMarcha: [20, 60, 80, 100, 120, 160],
        aceleracion: 0.7, frenado: 2.2, velocidadMaximaAtras: 30,
        combustible: 105, combustibleMax: 105 
    }),
    blue: new Vehiculo({
        nombre: 'Blue car', sprite: 'blue', marchas: 6,
        velocidadPorMarcha: [20, 60, 80, 100, 120, 160],
        aceleracion: 0.6, frenado: 2, velocidadMaximaAtras: 35,
        combustible: 105, combustibleMax: 105
    }),
    green: new Vehiculo({
        nombre: 'Green car', sprite: 'green', marchas: 6,
        velocidadPorMarcha: [20, 60, 80, 100, 120, 160],
        aceleracion: 0.8, frenado: 2.4, velocidadMaximaAtras: 20,
        combustible: 105, combustibleMax: 105 
    }),
    red: new Vehiculo({
        nombre: 'Red car', sprite: 'red', marchas: 6,
        velocidadPorMarcha: [20, 60, 80, 100, 120, 160],
        aceleracion: 0.7, frenado: 2.3, velocidadMaximaAtras: 25,
        combustible: 105, combustibleMax: 105 
    }),
    poliCity: new Vehiculo({
        nombre: 'Police car', sprite: 'poliCity', marchas: 6,
        velocidadPorMarcha: [20, 60, 80, 120, 150, 180],
        aceleracion: 1, frenado: 2.6, velocidadMaximaAtras: 50,
        combustible: 135, combustibleMax: 135 
    }),
    oldCarCity: new Vehiculo({
        nombre: 'Old car', sprite: 'oldCarCity', marchas: 5,
        velocidadPorMarcha: [20, 40, 60, 80, 105],
        aceleracion: 0.4, frenado: 1.8, velocidadMaximaAtras: 10,
        combustible: 90, combustibleMax: 90 
    }),
    darkBlue: new Vehiculo({ // coche de buena gama
        nombre: 'Dark blue car', sprite: 'darkBlue', marchas: 6,
        velocidadPorMarcha: [10, 50, 90, 130, 170, 210],
        aceleracion: 0.6, frenado: 4, velocidadMaximaAtras: 50,
        combustible: 300, combustibleMax: 300
    }),
    redAnt: new Vehiculo({
        nombre: 'Rojo antiguo', sprite: 'redAnt', marchas: 5,
        velocidadPorMarcha: [5, 25, 50, 90, 140],
        aceleracion: 0.2, frenado: 2, velocidadMaximaAtras: 20,
        combustible: 108, combustibleMax: 108
    }),
    lux1: new Vehiculo({
        nombre: 'Lujo', sprite: 'lux1', marchas: 6,
        velocidadPorMarcha: [30, 60, 90, 120, 180, 220],
        aceleracion: 1.4, frenado: 4, velocidadMaximaAtras: 80,
        combustible: 240, combustibleMax: 240
    }),
    expCar: new Vehiculo({
        nombre: 'Explorador', sprite: 'expCar', marchas: 6,
        velocidadPorMarcha: [20, 50, 80, 110, 140, 170],
        aceleracion: 1.2, frenado: 2.02, velocidadMaximaAtras: 50,
        combustible: 180, combustibleMax: 180
    }),
    expCar2: new Vehiculo({
        nombre: 'Explorador 2', sprite: 'expCar2', marchas: 6,
        velocidadPorMarcha: [30, 60, 90, 120, 150, 180],
        aceleracion: 1, frenado: 2., velocidadMaximaAtras: 30,
        combustible: 210, combustibleMax: 210
    }),
    lux2: new Vehiculo({
        nombre: 'Lujo 2', sprite: 'lux2', marchas: 7,
        velocidadPorMarcha: [30, 60, 90, 120, 180, 220, 270],
        aceleracion: 0.9, frenado: 5, velocidadMaximaAtras: 50,
        combustible: 250, combustibleMax: 250
    }),
    blackAnt: new Vehiculo({
        nombre: 'Negro antiguo', sprite: 'blackAnt', marchas: 5,
        velocidadPorMarcha: [10, 30, 45, 100, 140],
        aceleracion: 0.3, frenado: 2.5, velocidadMaximaAtras: 15,
        combustible: 115, combustibleMax: 115
    }),
    brownCar: new Vehiculo({
        nombre: 'Brown car', sprite: 'brownCar', marchas: 6,
        velocidadPorMarcha: [40, 70, 90, 120, 160],
        aceleracion: 0.5, frenado: 1.9, velocidadMaximaAtras: 88,
        combustible: 175, combustibleMax: 175
    }),
    rareCar: new Vehiculo({
        nombre: 'Rare car', sprite: 'rareCar', marchas: 6,
        velocidadPorMarcha: [10, 20, 30, 40, 80, 160],
        aceleracion: 0.1, frenado: 3, velocidadMaximaAtras: 200,
        combustible: 140, combustibleMax: 140
    }),
    tankCar: new Vehiculo({
        nombre: 'Tanque', sprite: 'tankCar', marchas: 3,
        velocidadPorMarcha: [30, 90, 110],
        aceleracion: 0.3, frenado: 1, velocidadMaximaAtras: 110,
        combustible: 500, combustibleMax: 500
    }),
    tankCar2: new Vehiculo({
        nombre: 'Tanque 2', sprite: 'tankCar2', marchas: 4,
        velocidadPorMarcha: [30, 90, 110, 170],
        aceleracion: 0.5, frenado: 1.3, velocidadMaximaAtras: 150,
        combustible: 700, combustibleMax: 700
    }),
    tankCar3: new Vehiculo({
        nombre: 'Tanque 3', sprite: 'tankCar', marchas: 3,
        velocidadPorMarcha: [30, 90, 140],
        aceleracion: 2, frenado: 1.4, velocidadMaximaAtras: 115,
        combustible: 999, combustibleMax: 999
    })
};