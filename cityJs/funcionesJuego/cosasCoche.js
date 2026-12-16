// marchas, dinero
export function controlarMovimiento(juego){
    if (juego.cursors.left.isDown && juego.poderConducir){
        juego.banderAuto=false;
        juego.vehiculo.atras();
    } else if (juego.cursors.down.isDown){
        juego.banderAuto=false;
        juego.vehiculo.frenar();
    } else if ((juego.cursors.right.isDown || juego.banderAuto===true) && juego.poderConducir){
        juego.vehiculo.acelerar();
    } else{
        juego.vehiculo.actualizarSinAcelerador();
    }
}
export function controlarMarchas(juego){
    if (Phaser.Input.Keyboard.JustDown(juego.teclasMarchas.subir)) {
        juego.vehiculo.subirMarcha();
        juego.textoMarcha.text="Marcha: " + juego.vehiculo.marchaActual;
    }
    else if (Phaser.Input.Keyboard.JustDown(juego.teclasMarchas.bajar)) {
        juego.vehiculo.bajarMarcha();
        juego.textoMarcha.text="Marcha: " + juego.vehiculo.marchaActual;
    }
}
export function actualizarDinero(juego){
    juego.textoDinero.text="Dinero: " + juego.dinero;
}
export function actualizarLimite(juego, num){
    juego.limiteActual=num;
    juego.textoLimite.text="Vel Max.: " + juego.limiteActual;
}
export function ponerMultaFun(juego, mens){
    // multa de semáforo
    juego.dinero-=20;
    actualizarDinero(juego);
    juego.scene.pause();
    const mision=MENSAJES[mens];
    juego.scene.launch("mensajes", {
        tipo: "mision",
        datos: mision
    });
}
export function comprobarMultaSemaforo(juego){
    const posicionJugador=juego.posicionMundo + juego.camionBase.x;
    const margen=20;

    for (const semaforo of juego.elementosMundo){
        if (semaforo.esSemaforo && !semaforo.semaforoComprobado){
            const estaEnZona=posicionJugador>=semaforo.xMundo-margen &&
            posicionJugador<=semaforo.xMundo+margen;
            let proabilidad=95;

            if (estaEnZona){
                semaforo.semaforoComprobado=true;
                if (semaforo.tipo==='semr' && Phaser.Math.Between(1, 100)<=proabilidad){
                    ponerMultaFun(juego, "multaSemaforo");
                }
            }
        }
    }
}