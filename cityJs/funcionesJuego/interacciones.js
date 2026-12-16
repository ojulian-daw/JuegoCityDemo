import { actualizarDinero } from "./cosasCoche.js";
import { crearCarretera } from "./mundo.js";

export function repostar(juego){
    // mirar por que no se puede repostar el combustible
    // hacer mas grande la scale del garaje
    // repostar combustible
    if (juego.dinero<=20 && juego.poderRepostar && juego.vehiculo.combustible>juego.vehiculo.combustibleMax/2){
        juego.vehiculo.combustible=juego.vehiculo.combustibleMax;
        juego.dinero-=20;
        console.log("Has repostado el combustible.");
    } else {
        console.log("No puedes repostar el combustible.");
    }
}
export function cambiarCoche(juego){
    // ACABAR FUNCIÓN
    if (!juego.poderVer) return;
    // mostrar menu para cambiar de coche
    juego.poderConducir=false;
    juego.poderVer=false;
    console.log("Interaccion en el garaje");
    juego.fondo=juego.add.rectangle(juego.ancho/2, juego.alto/2, juego.ancho, juego.alto, 0x000000, 0.65).setDepth(30);
    const estiloBase={
        fontSize: '20px', fontFamily: 'Arial', color: '#fff',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
    };
    const estilosBoton=(color)=>({ ...estiloBase, backgroundColor: color });

    let textoCo=juego.add.text(
        juego.ancho/2-70, 110, "Cambiar coche", estilosBoton('#111')
    ).setOrigin(0.5).setDepth(31);
    // botones de los coches
    // acabar de optimizar el forEach
    let listaCo=[];
    let x=160;
    let y=205;
    let i=0;
    juego.vehiculosDispo.forEach(e => {
        let btnCoche=juego.add.text(
            x, y, e, estilosBoton('#099020')
        ).setOrigin(0.5).setDepth(31).setInteractive({useHandCursor:true}).on('pointerdown', ()=>{
            aplicar(juego, e);
        });
        i++;
        if (i>=4){
            i=0;
            x=160;
            y+=70;
        } else x+=160;
        listaCo.push(btnCoche);
    });

    // botón de salir
    let btnSalir=juego.add.text(juego.ancho/2+70, 110, "Salir", estilosBoton('#aa251e'))
    .setOrigin(0.5).setDepth(31).setInteractive({useHandCursor:true}).on('pointerdown', ()=>{
        juego.poderVer=true;
        juego.fondo.destroy();
        textoCo.destroy();
        btnSalir.destroy();
        listaCo.forEach(btnCoche => btnCoche.destroy());
        juego.poderConducir=true;
    });
}
// función de cambiar coche
function aplicar(juego, nombreCoche){
    const vehiculo=Object.values(VEHICULOS).find(coche => coche.nombre===nombreCoche);
    if (!vehiculo){
        console.error("Vehículo no encontrado:", nombreCoche);
        return;
    }

    juego.vehiculo=vehiculo;
    juego.camionBase.setTexture(vehiculo.sprite);
    juego.textoMarcha.text="Marcha: " + vehiculo.marchaActual;
    if (juego.textoCombustible){
        juego.textoCombustible.text="C.: " + vehiculo.combustible;
    }
}
export function accioBanco(juego){
    if (!juego.poderVer) return;
    // mostrar menu para depositar o retirar dinero
    // cambiar el numero setDepcth para adaptarlo bien al juego, usar un numero de los elementos que hay en el juego
    // hacer que el jugador no conduzca mientras esta en este menú
    juego.poderConducir=false;
    juego.poderVer=false;
    juego.fondo=juego.add.rectangle(juego.ancho/2, juego.alto/2, juego.ancho, juego.alto, 0x000000, 0.65).setDepth(30);
    const estiloBase={
        fontSize: '20px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
    };
    const estilosBoton=(color)=>({
        ...estiloBase, backgroundColor: color
    });

    let textoDepo=juego.add.text(
        juego.ancho/2, juego.alto/2-50, "Depositar dinero", estilosBoton('#099020')
    ).setOrigin(0.5).setDepth(31);

    let textoRetirar=juego.add.text(
        juego.ancho/2, juego.alto/2, "Retirar dinero", estilosBoton('#099020')
    ).setOrigin(0.5).setDepth(31);

    let textoCancelar=juego.add.text(
        juego.ancho/2, juego.alto/2+50, "Cancelar", estilosBoton('#aa251e')
    ).setOrigin(0.5).setDepth(31);

    textoDepo.setInteractive({useHandCursor:true});
    textoRetirar.setInteractive({useHandCursor:true});
    textoCancelar.setInteractive({useHandCursor:true});

    let mostrarDineros=juego.add.text(
        juego.ancho/2, juego.alto/2-120,
        "Tu dinero: " + juego.dinero + "\nDinero en el banco: " + juego.dineroBanco, estilosBoton('#111')
    ).setOrigin(0.5).setDepth(31);

    let textoMensaje=juego.add.text(
        juego.ancho/2, juego.alto/2-180, "Seleccione la acción deseada", estilosBoton('#111')
    ).setOrigin(0.5).setDepth(31);

    // acciones botones
    textoDepo.on('pointerdown', () => {
        console.log("Depositar dinero");
        if (juego.dinero>=50){
            textoMensaje.text="Depositado con éxito.";
            juego.dinero-=50;
            juego.dineroBanco+=50;
            actualizarDinero(juego);
            mostrarDineros.text="Tu dinero: " + juego.dinero + "\nDinero en el banco: " + juego.dineroBanco;
        } else {
            textoMensaje.text="No puedes depositar. Necesitas al menos 50.";
        }
    });

    textoRetirar.on('pointerdown', () => {
        console.log("Retirar dinero");
        if (juego.dineroBanco>=100){
            textoMensaje.text="Retirado con éxito";
            juego.dineroBanco-=100;
            juego.dinero+=100;
            actualizarDinero(juego);
            mostrarDineros.text="Tu dinero: " + juego.dinero + "\nDinero en el banco: " + juego.dineroBanco;
        } else {
            textoMensaje.text="No puedes retirar dinero. Necesitas al menos 100 en el banco";
        }
    });

    textoCancelar.on('pointerdown', () => {
        juego.poderVer=true;
        juego.fondo.destroy();
        textoDepo.destroy();
        textoRetirar.destroy();
        textoCancelar.destroy();
        mostrarDineros.destroy();
        textoMensaje.destroy();
        juego.poderConducir=true;
    });
}
// ir a las afueras
export function accioFuera(juego) {
    // función optimizada con IA
    juego.poderConducir=false;
    // función que cambia el escenario y la calle
    const cambiarEscenario=() => {
        const esStage=juego.fondoJuego.texture.key === 'stage';
        const nuevoFondo=esStage ? 'stage2' : 'stage';
        const nuevaCalle=esStage ? 'calle2' : 'calle1';
        
        juego.fondoJuego.setTexture(nuevoFondo);

        juego.carreteras.forEach(c => c.destroy());
        juego.carreteras=[];
        crearCarretera(juego, nuevaCalle);
        
        if (nuevoFondo==='stage2') { // poner el redAnt
            juego.tiposCochesCpu.push('redAnt');
            juego.tiposCochesCpu.push('lux1');
        }
        else if (nuevoFondo==='stage') { // comprobar que haya el redAnt y si está quitarlo
            const i=juego.tiposCochesCpu.indexOf('redAnt');
            if (i>-1) juego.tiposCochesCpu.splice(i, 1);
        }
        juego.poderConducir=true;
    };
    // Si los recursos ya están cargados, cambiamos directamente
    if (juego.creado2) cambiarEscenario();
        
    else {
        // Evitamos cargar los recursos más de una vez
        juego.creado2=true;
        juego.load.image('stage2', 'spritesCity/stage2.png');
        juego.load.image('calle2', 'spritesCity/calleCity2.png');
        juego.load.image('salon', 'spritesCity/edificios2/saloon.png');
        
        juego.load.image('lux1', 'spritesCity/coches/lux1.png');
        juego.load.once('complete', () => {
            console.log("Carga de recursos completada.");
            cambiarEscenario();
        });
        juego.load.start();
    }
}