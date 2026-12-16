import { actualizarDinero, actualizarLimite } from "./cosasCoche.js";
import { repostar, cambiarCoche, accioBanco, accioFuera } from "./interacciones.js";
import { compraCoche, accioMail, accioPizza } from "./interacciones2.js";

// Añadir una entrada permite crear persecuciones nuevas con distintos coches,
// velocidades y distancia inicial hasta el objetivo (en píxeles del mundo).
const PERSECUCIONES={
    cocheR: { sprite: "darkBlue", velocidad: 90, distancia: 450 },
    cocheRapido: { sprite: "red", velocidad: 105, distancia: 350 },
    cocheLento: { sprite: "green", velocidad: 65, distancia: 600 },
    jefe: {sprite: "redAnt", velocidad: 120, distancia: 450},
    runRun: {sprite: "darkBlue", velocidad: 125, distancia: 800}
};

export function prepararObjetivo(juego, objetivo){
    juego.objetivoActual=objetivo;

    if (objetivo.tipo==="distancia"){
        objetivo.distanciaObjetivo=juego.distanciaRecorrida+objetivo.distancia;  
    }
    else if(objetivo.tipo==="elemento"){
        objetivo.generacionInicio=juego.numeroGeneracioElemento;
        objetivo.elementoObjetivo=null;
        buscarProximoElementoObjetivo(juego);
    } else if (objetivo.tipo==="caza"){
        crearCaza(objetivo.elemento, juego);
    }
}
export function buscarProximoElementoObjetivo(juego){
    if (!juego.objetivoActual) return;
    if (juego.objetivoActual.tipo!=="elemento") return;
    if (juego.objetivoActual.elementoObjetivo) return;

    const tipoBuscado=juego.objetivoActual.elemento;
    const generacionInicio=juego.objetivoActual.generacionInicio;
    for (const elemento of juego.elementosMundo){
        if (elemento.tipo === tipoBuscado && elemento.generacion>generacionInicio &&
            elemento.generadoDelante && elemento.xMundo>juego.posicionMundo
        ){
            juego.objetivoActual.elementoObjetivo=elemento;
            break;
        }
    }
}
export function comprobarMision(juego){
    if (!juego.objetivoActual) return;
    if (juego.objetivoActual.tipo==="distancia") comprobarObjetivoDistancia(juego);
    else if (juego.objetivoActual.tipo==="elemento") comprobarObjetivoElemento(juego);
    else if (juego.objetivoActual.tipo==="caza") comprobarObjetivoCaza(juego);
}
export function comprobarObjetivoDistancia(juego){
    if (juego.distanciaRecorrida>=juego.objetivoActual.distanciaObjetivo){
        completarObjetivo(juego, juego.objetivoActual, juego.misionActual.dinero, juego.misionActual.limite);
    }
}
export function comprobarObjetivoElemento(juego){
    const elemento=juego.objetivoActual.elementoObjetivo;
    if (!elemento){
        // El objetivo queda pendiente hasta que el generador cree uno nuevo delante.
        buscarProximoElementoObjetivo(juego);
        return;
    }
    const posicionJugador=juego.posicionMundo + juego.camionBase.x;
    const margen=50;
    // X solo funciona dentro de la zona del centro del objetivo, con 20 px por lado.
    const estaEnZonaObjetivo=posicionJugador >= elemento.xMundo-margen && posicionJugador <= elemento.xMundo+margen;
    const objetivoEstaDelante=elemento.xMundo >= posicionJugador-margen;
    const avanzaHaciaDelante=juego.vehiculo.velocidad >= 0;

    if (estaEnZonaObjetivo && objetivoEstaDelante && avanzaHaciaDelante
        && Phaser.Input.Keyboard.JustDown(juego.teclaMision)){
        completarObjetivo(juego, juego.objetivoActual, juego.misionActual.dinero, juego.misionActual.limite);
    }
}
// primera función persecución
export function comprobarObjetivoCaza(juego){
    const coche=juego.cochePersecucion;
    if (!coche || juego.vehiculo.velocidad<=0) return;

    const posicionJugador=juego.posicionMundo+juego.camionBase.x;
    const distanciaCaptura=Math.max(juego.camionBase.width, coche.sprite.width)/2;
    if (posicionJugador>=coche.xMundo-distanciaCaptura){
        // Al alcanzar el coche se completa la misión y se retira el objetivo de la escena.
        completarObjetivo(juego, juego.objetivoActual, juego.misionActual.dinero, juego.misionActual.limite);
    }
}
// segunda función persecución
export function moverCochePersecucion(juego){
    const coche=juego.cochePersecucion;
    if (!coche) return;

    // La persecución comparte la escala de movimiento en mundo de los coches CPU.
    coche.xMundo+=coche.velocidad*0.06;
    coche.sprite.x=coche.xMundo-juego.posicionMundo;
}
// tercera función persecución
export function limpiarCochePersecucion(juego){
    if (!juego.cochePersecucion) return;
    juego.cochePersecucion.sprite.destroy();
    juego.cochePersecucion=null;
}
// funcion de completar objetivo
export function completarObjetivo(juego, objetivoCompletado, dinero, limite){
    if (dinero) {
        juego.dinero += dinero;
        actualizarDinero(juego);
    }
    if (objetivoCompletado.tipo==="elemento") {
        // Se elimina el objetivo completado para evitar referencias a elementos que podrían desaparecer.
        objetivoCompletado.elementoObjetivo=null;
    } else if (objetivoCompletado.tipo==="caza"){
        if (juego.persecucion===1){
            juego.dinero+=200;
            juego.vehiculosDispo.push("Police car");
            juego.tercerosEdificios=true;
        } else if (juego.persecucion===2){ // segunda carrera
            // poner coche exploración, carga de recursos
            juego.load.image('expCar', 'spritesCity/coches/expCar.png');
            juego.load.image('lux2', 'spritesCity/coches/lux2.png')
            juego.load.once('complete', () => {
                console.log("Carga de recursos completada.");
                juego.tiposCochesCpu.push('expCar');
                // poner confesionario
                juego.quartosEdificios=true;
            });
            juego.load.start();
            juego.vehiculosDispo.push("Dark blue car");
            juego.vehiculosDispo.push("Old car");
        } else if (juego.persecucion===3){ // tercera carrera
            juego.vehiculosDispo.push("Rojo antiguo");
        }
        actualizarDinero(juego);
        limpiarCochePersecucion(juego);
    }
    if (limite){
        actualizarLimite(juego, limite);
    }
    const misionCompletada=juego.misionActual;
    const indice=misionCompletada.objetivos.indexOf(objetivoCompletado);
    const siguiente=indice+1;
    juego.objetivoActual=null;
    if (juego.flechaObjetivo) juego.flechaObjetivo.setVisible(false);

    if (siguiente>=misionCompletada.objetivos.length) {
        // Se limpia el estado anterior antes de preparar la siguiente misión.
        juego.misionActual=null;

        // Al terminar la misión de cambio de zona, se activa la transición del escenario.
        if (misionCompletada.id==="cambiar") {
            juego.limiteCoches=4;
            accioFuera(juego);
        } 
        if (misionCompletada.mensajeCompletada && juego.mostrarMensajeMision){
            juego.mostrarMensajeMision(misionCompletada.mensajeCompletada);
        }
        if (misionCompletada.siguiente) iniciarMision(juego, misionCompletada.siguiente);
        return;
    }
    prepararObjetivo(juego, misionCompletada.objetivos[siguiente]);
}
export function crearFlechaObjetivo(juego){
        if (!juego.flechaObjetivo){
            juego.flechaObjetivo=juego.add.image(0, 0, 'flecha');
            juego.flechaObjetivo.setDepth(101);
        }
    }
export function actualizarFlechaObjetivo(juego){
    if (!juego.flechaObjetivo) return;
    if (!juego.objetivoActual || juego.objetivoActual.tipo!=="elemento" || !juego.objetivoActual.elementoObjetivo){
        juego.flechaObjetivo.setVisible(false);
        return;
    }
    const elemento=juego.objetivoActual.elementoObjetivo;
    juego.flechaObjetivo.setVisible(true);
    juego.flechaObjetivo.x=elemento.sprite.x;
    juego.flechaObjetivo.y=elemento.sprite.y-80;
}
            
export function iniciarMision(juego, mision){
    juego.misionActual = {
        id: mision.id,
        mensajeCompletada: mision.mensajeCompletada,
        siguiente: mision.siguiente,
        dinero: mision.dinero,
        limite: mision.limite,
        objetivos: mision.objetivos.map(objetivo => ({
            ...objetivo
        }))
    };
    juego.objetivoActual=null;

    if (juego.misionActual.objetivos.length===0) return;
    prepararObjetivo(juego, juego.misionActual.objetivos[0]);
}
export function comprobarInter(juego){
    // rehacer la función para evitar el continue
    const posicionJugador=juego.posicionMundo+juego.camionBase.x;
    let edificioMasCercano=null;
    let dMin=Infinity;

    for (const e of juego.elementosMundo){
        if (!e.accion) continue;
        const distancia=Math.abs(posicionJugador-e.xMundo);
        if (distancia<20 && distancia<dMin){
            dMin=distancia;
            edificioMasCercano=e;
        }
    }
    juego.edificioCercano=edificioMasCercano;

    if (edificioMasCercano && Phaser.Input.Keyboard.JustDown(juego.teclaC)){
        interactuarEdi(juego, edificioMasCercano);
    }
}
export function interactuarEdi(juego, edificio){
    // aquí se añaden la interactuación de los edificios
    switch (edificio.tipo){
        case "station":
            repostar(juego);
            break;
        case "garaje":
            cambiarCoche(juego);
            break;
        case "bank":
            accioBanco(juego);
            break;
        case "afuera":
            accioFuera(juego);
            break;
        case "shop":
            compraCoche(juego);
            break;
        case "pizza":
            accioPizza(juego);
            break;
        case "mail":
            accioMail(juego);
            break;
        default:
            break;
    }
}
// crear coche persecución
function crearCaza(c, juego){
    juego.persecucion++;
    const configuracion=PERSECUCIONES[c];
    if (!configuracion){
        console.error("Persecución no configurada:", c);
        return;
    }

    limpiarCochePersecucion(juego);
    const distanciaJugador=juego.posicionMundo+juego.camionBase.x;
    const xMundo=distanciaJugador+configuracion.distancia;
    const sprite=juego.add.image(xMundo-juego.posicionMundo, juego.camionBase.y, configuracion.sprite);
    sprite.setDepth(99);

    // Se conserva la configuración en el objetivo para poder inspeccionar y ajustar cada persecución.
    juego.cochePersecucion={
        sprite,
        xMundo,
        velocidad: configuracion.velocidad,
        elemento: c
    };
}