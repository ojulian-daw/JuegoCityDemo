export function crearCocheCpu(juego){
    if (juego.cochesCpu.length<juego.limiteCoches){
        const tipo=Phaser.Utils.Array.GetRandom(juego.tiposCochesCpu);
        let xMundo;
        let p=Math.floor(Math.random()*3)+1;
        if (p!==3) xMundo=juego.posicionMundo-200;
        else xMundo=juego.posicionMundo+1100;
        
        const coche=juego.add.image(xMundo-juego.posicionMundo, juego.camionBase.y, tipo);
        coche.setDepth(99);

        const velocidad=juego.limiteActual*(0.8+Math.random()*0.2);
        juego.cochesCpu.push({sprite: coche, xMundo: xMundo, velocidad: velocidad});
    }
}
export function moverCochesCpu(juego){
    for (let coche of juego.cochesCpu){
        coche.xMundo+=coche.velocidad*0.06;
        coche.sprite.x=coche.xMundo-juego.posicionMundo;
    }
}
export function eleminarCochesCpu(juego){
    const margen=300;
    const limiteDerecho=juego.posicionMundo+juego.ancho+margen;
    const limiteIzquierdo=juego.posicionMundo-margen;

    for (let i=juego.cochesCpu.length-1; i>=0; i--){
        const coche=juego.cochesCpu[i];
        if (coche.xMundo<limiteIzquierdo || coche.xMundo>limiteDerecho){
            coche.sprite.destroy();
            juego.cochesCpu.splice(i,1);
        }
    }
}
export function comprobarChoque(juego, velocidad){
    // acabar de implementar correctamente la función de chocar
    // mirar si consume muchos recurosos
    // mirar si hay maneras de optmizarlas

    // arreglar la preción de chocar
    if (velocidad>50 && juego.limiteActual*0.95){
        const numEvn=Math.floor(Math.random()*10)+1;
        if (numEvn===5){
            for (const c of juego.cochesCpu){
                if (c.xMundo>juego.posicionMundo-1 && c.xMundo<juego.posicionMundo+1){
                    alert("Chocado");
                    break;
                }
            }
        }
        
    }
}