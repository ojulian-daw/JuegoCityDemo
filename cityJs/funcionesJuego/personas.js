export function generacionPeatones(juego){
    if (juego.peatones.length >= 4) return;

    // generar peaton y si se ha completado la mision generar las acciones
    const tipos=[
        'persona1', 'persona2', 'persona3', 'persona4', 'persona5'
    ];
    let cual=Phaser.Math.RND.pick(tipos);
    let y=juego.alto*Phaser.Math.FloatBetween(0.62, 0.71);
    let xMundo=juego.posicionMundo+juego.ancho+100;
    let peaton=juego.add.image(xMundo-juego.posicionMundo, y, cual);
    peaton.setScale(2);
    peaton.setDepth(20);
    juego.peatones.push({sprite: peaton, xMundo: xMundo});
}

export function moverPeatones(juego){
    for (let peaton of juego.peatones){
        peaton.sprite.x=peaton.xMundo-juego.posicionMundo;
    }
}

export function eliminarPeatonesLejanos(juego){
    const margen=700;
    const limiteDerecho=juego.posicionMundo+juego.ancho+margen;
    const limiteIzquierdo=juego.posicionMundo-margen;
    for (let i=juego.peatones.length-1; i>=0; i--){
        const peaton=juego.peatones[i];
        if (peaton.xMundo<limiteIzquierdo || peaton.xMundo>limiteDerecho){
            peaton.sprite.destroy();
            juego.peatones.splice(i, 1);
        }
    }
}