// elementos del mundo
export function generarEscenario(juego){
    const distanciaInicio=-500;
    const distanciaFinal=juego.ancho+1000;
    let posicion=distanciaInicio;

    while(posicion < distanciaFinal){
        // distancia aleatoria entre elementos
        posicion+=Phaser.Math.Between(140, 380);
        crearElementoMundo(juego, posicion);
    }
}
export function crearElementoMundo(juego, xMundo){
    const tipos=[
        { tipo: 'casa1', peso: 18},
        { tipo: 'casa2', peso: 17 },
        { tipo: 'casa3', peso: 19 },
        { tipo: 'casa4', peso: 8 },
        { tipo: 'hotel', peso: 10 },
        { tipo: 'edificio1', peso: 17 },
        { tipo: 'edificio2', peso: 16 },
        { tipo: 'edificio3', peso: 14 },
        { tipo: 'pizza', peso: 6, accion: 'comer' },
        { tipo: 'arbol1', peso: 15 },
        { tipo: 'arbol2', peso: 14 },
        { tipo: 'semv', peso: 4 },
        { tipo: 'station', peso: 6, accion: "repostar"},
        { tipo: 'hospital', peso: 7 },
        { tipo: 'mail', peso: 6, accion: "cartero" },
        { tipo: 'bank', peso: 8, accion: "bancoAcc" },
        { tipo: 'almacen', peso: 2},
        { tipo: 'police', peso: 4},
        { tipo: 'museo', peso: 8}
        // segundos edificios
    ];
    if (juego.segundosEdificios) {
        tipos.push({ tipo: 'garaje', peso: 10, accion: "cambiar"});
    } if (juego.tercerosEdificios){
        tipos.push({tipo: 'afuera', peso: 8, accion: "afuera"});
    } if (juego.fondoJuego.texture.key==='stage2'){
        tipos.push({tipo: 'salon', peso: 9});
        const quitar=['museo', 'police', 'hospital', 'edificio1', 'casa2', 'casa4'];
        const tiposFiltrados=tipos.filter(e=>!quitar.includes(e.tipo));
        tipos.length=0;
        tipos.push(...tiposFiltrados);
    }

    if (juego.quartosEdificios){
        tipos.push({tipo: 'shop', peso: 5, accion: "compra"});
    }

    const pesoTotal=tipos.reduce((total, elemento)=>{
        return total + elemento.peso;
    }, 0);
    let aleatorio=Phaser.Math.FloatBetween(0, pesoTotal);
    let tipoElegido=buscarElemento(tipos, aleatorio)

    let escala=1;
    if (tipoElegido==='casa1' || tipoElegido==='casa2' || tipoElegido==='hotel') escala=1.2;
    else if (tipoElegido==='edificio1' || tipoElegido==='pizza' || tipoElegido==='garaje') escala=1.26;
    else if (tipoElegido==='station' || tipoElegido==='mail' || tipoElegido==='shop') escala=1.3;
    else if (tipoElegido==='edificio2' || tipoElegido==='edificio3' || tipoElegido==='police' || tipoElegido==='afuera') escala=1.44;
    else if (tipoElegido==='casa3' || tipoElegido==='casa4' || tipoElegido==='almacen') escala=1.5;
    else if (tipoElegido==='museo') escala=1.6;
    else if (tipoElegido==='semv'){
        // si ya hay un semáforo activo, no generar otro
        if (juego.eventoSemaforoActivo) return;
        juego.eventoSemaforoActivo=true;
        escala=1.1;
        const color=Phaser.Math.Between(1, 3);
        switch (color){
            case 1: 
                tipoElegido="semr";
                break;
            case 2:
                tipoElegido="sema";
                break;
            default:
                break;
        }
    }
    const y=juego.alto*0.58;
    const sprite=juego.add.image(xMundo-juego.posicionMundo, y, tipoElegido);
    sprite.setScale(escala);
    sprite.setDepth(20);
    // contador de elementos
    juego.numeroGeneracioElemento++;
    const elemento={
        sprite: sprite, xMundo: xMundo, tipo: tipoElegido,
        generacion: juego.numeroGeneracioElemento, generadoDelante: xMundo > juego.posicionMundo,
        esSemaforo: tipoElegido==='semv' || tipoElegido==='sema' || tipoElegido==='semr',
        semaforoComprobado: false, accion: null
    };
    // edificios que tienen accion al interactuar
    if (tipoElegido==='station') elemento.accion="repostar";
    else if (tipoElegido==='garaje') elemento.accion="cambiar";
    else if (tipoElegido==='bank') elemento.accion="bancoAcc";
    else if (tipoElegido==='afuera') elemento.accion="accioFuera";
    else if (tipoElegido==="shop") elemento.accion="compra";
    else if (tipoElegido==='mail') elemento.accion="cartero";
    else if (tipoElegido==='pizza') elemento.accion="comer";

    juego.elementosMundo.push(elemento);
    if (elemento.esSemaforo) programarCambioSemaforo(juego, elemento);
}
function programarCambioSemaforo(juego, elemento){
    if (!elemento.sprite.active || !juego.elementosMundo.includes(elemento)) return;
    let siguiente, duracion;

    if (elemento.tipo==='semv') {
        siguiente='sema';
        duracion=Phaser.Math.Between(4000, 8000);
    } else if (elemento.tipo==='sema') {
        siguiente='semr';
        duracion=Phaser.Math.Between(1000, 3000);
    } else {
        siguiente='semv';
        duracion=Phaser.Math.Between(4000, 8000);
    }

    juego.time.delayedCall(duracion, ()=>{
        if (!elemento.sprite.active || !juego.elementosMundo.includes(elemento)) return;
        elemento.tipo=siguiente;
        elemento.sprite.setTexture(siguiente);
        programarCambioSemaforo(juego, elemento);
    });
}
export function buscarElemento(tipos, aleatorio){
    for (let elemento of tipos){
        aleatorio -= elemento.peso;
        if (aleatorio<=0) return elemento.tipo;
    }
    return 'casa1';
}
export function comprobarGeneracion(juego){
    const margen=700;
    const limiteDerecho=juego.posicionMundo+juego.ancho+margen;
    const limiteIzquierdo=juego.posicionMundo-margen;
    let elementosMax=0;

    // buscar elemento mas a la derecha
    let maxX=-Infinity;
    for (let elemento of juego.elementosMundo){
        if (elemento.xMundo>maxX) maxX=elemento.xMundo;
    }
    while(maxX<limiteDerecho && elementosMax<30){
        maxX+=Phaser.Math.Between(180, 400);
        crearElementoMundo(juego, maxX);
        elementosMax++;
    }
    // buscar elemento mas a la izquierda
    let minX=Infinity;
    for (let elemento of juego.elementosMundo){
        if (elemento.xMundo<minX) minX=elemento.xMundo;
    }
    while(minX>limiteIzquierdo && elementosMax<30){
        minX-=Phaser.Math.Between(180, 400);
        crearElementoMundo(juego, minX);
        elementosMax++;
    }
}
// eliminar elementos lejanos
export function eliminarElementosLejanos(juego){
    const margen=700;
    const limiteDerecho=juego.posicionMundo+juego.ancho+margen;
    const limiteIzquierdo=juego.posicionMundo-margen;
    for(let i=juego.elementosMundo.length-1; i>=0; i--){
        const elemento=juego.elementosMundo[i];
        if (elemento.xMundo<limiteIzquierdo || elemento.xMundo>limiteDerecho){
            if (juego.objetivoActual && juego.objetivoActual.tipo==="elemento" && juego.objetivoActual.elementoObjetivo===elemento){
                juego.objetivoActual.elementoObjetivo=null;
            }
            elemento.sprite.destroy();
            juego.elementosMundo.splice(i, 1);
        }
    }
    juego.eventoSemaforoActivo=juego.elementosMundo.some(elemento=>elemento.esSemaforo);
}