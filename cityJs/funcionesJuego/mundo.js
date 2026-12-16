// funciones de generar mundo, carreteras y nubes

// carreteras
export function moverMundo(juego){
    const velocidadMundo=juego.vehiculo.velocidad*0.06;
    juego.posicionMundo+=velocidadMundo;

    for (let elemento of juego.elementosMundo){
        elemento.sprite.x=elemento.xMundo-juego.posicionMundo;
    }
    for (let carretera of juego.carreteras){
        carretera.x-=velocidadMundo;
    }
    reciclarCarretera(juego);
}
export function crearCarretera(juego, lugar){
    const anchoCalle=juego.textures.get(lugar).getSourceImage().width;
    const cantidad=Math.ceil(juego.ancho / anchoCalle)+2;
    const y=juego.alto*0.82;

    for (let i=0; i<cantidad; i++){
        const calle=juego.add.image(i* anchoCalle+anchoCalle/2, y, lugar);
        calle.setDepth(10);
        juego.carreteras.push(calle);
    }
}
export function reciclarCarretera(juego){
    for (let carretera of juego.carreteras){
        if (carretera.x+carretera.width/2<0){
            let maxX=-Infinity;
            let anchoDelUltimo=0;
            for (let otra of juego.carreteras){
                if (otra.x>maxX){
                    maxX=otra.x;
                    anchoDelUltimo=otra.width;
                }
            }
            carretera.x=maxX+anchoDelUltimo/2+carretera.width/2 ;
        }
    }
}
// nubes
export function crearNubes(juego){
    const tiposNubes=['nube1', 'nube2', 'nube3'];
    for (let i=0; i<4; i++){
        const tipo=Phaser.Utils.Array.GetRandom(tiposNubes);
        const nube=juego.add.image(
            Phaser.Math.Between(0, juego.ancho), Phaser.Math.Between(50, juego.alto*0.35), tipo
        );
        nube.setDepth(1);
        nube.velocidad=Phaser.Math.FloatBetween(0.1, 0.4);
        juego.nubes.push(nube);
    }
}
export function moverNubes(juego){
    // si sale por la izquierda aparece por la derecha
    for (let nube of juego.nubes){
        nube.x-=nube.velocidad;
        if (nube.x < -nube.width){
            nube.x=juego.ancho+nube.width;
            nube.y=Phaser.Math.Between(50, juego.alto*0.35);
        }
    }
}