// eventos
import { crearFlechaObjetivo, iniciarMision } from "./objetivos.js";
import { actualizarDinero, actualizarLimite } from "./cosasCoche.js";

const MISIONES={
    // Cada misión declara sus objetivos y el siguiente paso sin duplicar la lógica común.
    entregarCarga: {
        id: "entregarCarga",
        objetivos: [{tipo: "elemento", elemento: "station"}],
        mensajeCompletada: "misionCamionCompletada",
        siguiente: null, dinero: 20, limite: null
    },
    conducirDistancia: {
        id: "conducirDistancia",
        objetivos: [{tipo: "distancia", distancia: 1.23}],
        mensajeCompletada: "misionDistanciaCompletada",
        siguiente: null, dinero: null, limite: null
    },
    irMuseo: {
        id: "irMuseo",
        objetivos: [{tipo: "elemento", elemento: "museo"}],
        mensajeCompletada: "misionMuseoCompletada",
        siguiente: null, dinero: 50, limite: 120
    },
    conducir500: {
        id: "conducir500",
        objetivos: [{tipo: "distancia", distancia: 0.5}],
        mensajeCompletada: "conducir500",
        siguiente: null, dinero: null, limite: null
    },
    irHotel: {
        id: "irHotel",
        objetivos: [{tipo: "elemento", elemento: "hotel"}],
        mensajeCompletada: "irHotel",
        siguiente: null, dinero: null, limite: null
    },
    arbol1: {
        id: "arbol1",
        objetivos: [{tipo: "elemento", elemento: "arbol1"}],
        mensajeCompletada: "arbol1",
        siguiente: null, dinero: null, limite: null
    },
    irMuseo2: {
        id: "museo2",
        objetivos: [{tipo: "elemento", elemento: "museo"}],
        mensajeCompletada: "irMuseo2",
        siguiente: null, dinero: 35, limite: null
    },
    casa1: {
        id: "casa1",
        objetivos: [{tipo: "elemento", elemento: "casa2"}],
        mensajeCompletada: "casa1",
        siguiente: null, dinero: null, limite: 80
    },
    conducir2:{
        id: "conducir2",
        objetivos: [{tipo: "distancia", distancia: 1.8}],
        mensajeCompletada: "conducir2",
        siguiente: null, dinero: null, limite: 110
    },
    buscar1:{
        id: "buscar1",
        objetivos:[{tipo: "elemento", elemento: "arbol1"}],
        mensajeCompletada: "buscar1",
        siguiente: null, dinero: 20, limite: null
    },
    irPolice:{
        id: "irPolice",
        objetivos:[{tipo: "elemento", elemento: "police"}],
        mensajeCompletada: "irPolice",
        siguiente: null, dinero: null, limite: 160
    },
    caza1:{
        id: "caza1",
        objetivos:[{tipo: "caza", elemento: "cocheR"}],
        mensajeCompletada: "caza1",
        siguiente: null, dinero: 300, limite: 120
    },
    cambiar:{
        id: "cambiar",
        objetivos:[{tipo:"elemento", elemento: "afuera"}],
        mensajeCompletada: "cambiar",
        siguiente: null, dinero: 10, limite: 130
    },
    salon1:{
        id: "salon1",
        objetivos: [{tipo: "elemento", elemento: "salon"}],
        mensajeCompletada: "salon1",
        siguiente: null, dinero: -10, limite: 120
    },
    conducir3:{
        id: "conducir3",
        objetivos: [{tipo: "distancia", distancia: 1.8}],
        mensajeCompletada: "conducir3",
        siguiente: null, dinero: 10, limite: null
    },
    salon2:{
        id: "salon2",
        objetivos: [{tipo: "elemento", elemento: "salon"}],
        mensajeCompletada: "salon2",
        siguiente: null, dinero: 30, limite: 180
    },
    carrera1: {
        id: "carrera1",
        objetivos: [{tipo: "caza", elemento: "jefe"}],
        mensajeCompletada: "carrera1",
        siguiente: null, dinero: 400, limite: 140
    },
    hospital1: {
        id: "hospital1",
        objetivos: [{tipo: "elemento", elemento: "hospital"}],
        mensajeCompletada: "aporC2",
        siguiente: null, dinero: 100, limite: 110
    },
    correo1: {
        id: "correo1",
        objetivos: [{tipo: "elemento", elemento: "mail"}],
        mensajeCompletada: "correo1",
        siguiente: null, dinero: -10, limite: 150
    },
    edificio1: {
        id: "edificio1",
        objetivos: [{tipo: "elemento", elemento: "edificio1"}],
        mensajeCompletada: "aporC2",
        siguiente: null, dinero: 120, limite: 100
    },
    carrera2: {
        id: "carrera2",
        objetivos: [{tipo: "caza", elemento: "runRun"}],
        mensajeCompletada: "carrera1",
        siguiente: null, dinero: 50, limite: 130
    },
    // mas misiones según semilla
    conducir4: {
        id: "conducir4",
        objetivos: [{tipo: "distancia", distancia: 1.4}],
        mensajeCompletada: "conducir4",
        siguiente: null, dinero: 5, limite: null
    },
    carrera3: {
        id: "carrera3",
        objetivos: [{tipo: "caza", elemento: "cocheRapido"}],
        mensajeCompletada: "carrera1",
        siguiente: null, dinero: 30, limite: 140
    },
    salon3: {
        id: "salon3",
        objetivos: [{tipo: "elemento", elemento: "salon"}],
        mensajeCompletada: "salon3",
        siguiente: null, dinero: 20, limite: 90
    },
    irMuseo3: {
        id: "irMuseo3",
        objetivos: [{tipo: "elemento", elemento: "museo"}],
        mensajeCompletada: "irMuseo3",
        siguiente: null, dinero: 10, limite: 120
    },
    edificio2: {
        id: "edificios2",
        objetivos: [{tipo: "elemento", elemento: "edificio1"}],
        mensajeCompletada: "edificio2",
        siguiente: null, dinero: 20, limite: 80
    },
    conducir5: {
        id: "conducir5",
        objetivos: [{tipo: "distancia", distancia: 2.8}],
        mensajeCompletada: "conducir4",
        siguiente: null, dinero: 50, limite: 200
    }

};
const min=1;
const max=1000;
const semilla=Math.floor(Math.random()*(max-min+1))+min;
console.log("Semilla: " + semilla);
// Se definen las relaciones de misión después de la declaración para evitar referencias circulares.
MISIONES.entregarCarga.siguiente=MISIONES.conducirDistancia;
MISIONES.conducirDistancia.siguiente=MISIONES.irMuseo;
// misiones segun semilla
if (semilla>499){
    MISIONES.irMuseo.siguiente=MISIONES.irHotel;
} else {
    MISIONES.irMuseo.siguiente=MISIONES.conducir500;
}
MISIONES.irHotel.siguiente=MISIONES.arbol1;
MISIONES.conducir500.siguiente=MISIONES.arbol1;
MISIONES.arbol1.siguiente=MISIONES.irMuseo2;
MISIONES.irMuseo2.siguiente=MISIONES.casa1;
if (semilla>100 || semilla<850) {
    MISIONES.casa1.siguiente=MISIONES.conducir2;
    MISIONES.conducir2.siguiente=MISIONES.irPolice;
} else {
    MISIONES.casa1.siguiente=MISIONES.buscar1;
    MISIONES.buscar1.siguiente=MISIONES.irPolice;
}
MISIONES.irPolice.siguiente=MISIONES.caza1;
MISIONES.caza1.siguiente=MISIONES.cambiar;
MISIONES.cambiar.siguiente=MISIONES.salon1;
MISIONES.salon1.siguiente=MISIONES.conducir3;
MISIONES.conducir3.siguiente=MISIONES.salon2;
MISIONES.salon2.siguiente=MISIONES.carrera1;
if (semilla>210) MISIONES.carrera1.siguiente=MISIONES.hospital1;
else MISIONES.carrera1.siguiente=MISIONES.correo1;
MISIONES.hospital1.siguiente=MISIONES.carrera2;
MISIONES.correo1.siguiente=MISIONES.edificio1;
MISIONES.edificio1.siguiente=MISIONES.carrera2;
if (semilla>600) MISIONES.carrera2.siguiente=MISIONES.conducir4;
else MISIONES.carrera2.siguiente=MISIONES.salon3;
MISIONES.conducir4.siguiente=MISIONES.carrera3;
MISIONES.salon3.siguiente=MISIONES.carrera3;
if (semilla<400 || semilla>850) MISIONES.carrera3.siguiente=MISIONES.irMuseo3;
else MISIONES.carrera3.siguiente=MISIONES.conducir5;
MISIONES.irMuseo3.siguiente=MISIONES.edificio2;
MISIONES.conducir5.siguiente=MISIONES.edificio2;


export function comprobarEvento(juego){
    // hacer eventos
    // tambien eventos aleatorios en km
    // generar semilla cada vez que se reinicia el juego para mayor variedad de eventos
    if (juego.nivelEvento===0){
        if (juego.distanciaRecorrida>=0.13){
            juego.nivelEvento++;
            juego.vehiculo=VEHICULOS.camionetaCargada;
            juego.camionBase.setTexture('cargado');
            juego.textoMarcha.text="Marcha: " + juego.vehiculo.marchaActual;
            crearFlechaObjetivo(juego);
            iniciarMision(juego, MISIONES.entregarCarga);
            juego.dinero+=20;
            mostrarMision(juego, "camionCargado");
            actualizarDinero(juego);
            actualizarLimite(juego, 90);
        }
    } else if (juego.nivelEvento===1){
        if (juego.distanciaRecorrida>2.05){
            juego.nivelEvento++;
            mostrarMision(juego, "segundoEvento");
            juego.dinero+=35;
            actualizarDinero(juego);
        }
    }
}
export function mostrarMision(juego, id){
    const mision=MENSAJES[id];
    // aquí después de la mision del arbol1 activar evento de multas
    if (id==="arbol1") {
        // llamar función para activar el evento del límite de velocidad
        juego.ponerMulta=true;
    } else if (id==="casa1"){
        juego.comprobarCombustible=true;
        juego.textoCombustible=juego.add.text(102, 94, "C.: " + juego.vehiculo.combustible, {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        });
        juego.segundosEdificios=true;
        juego.poderRepostar=true;
    }
    if (!mision) {
        console.error("Misión no encontrada:", id);
        return;
    }
    juego.scene.pause();
    juego.scene.launch("mensajes", {
        tipo: "mision",
        datos: mision
    });
}