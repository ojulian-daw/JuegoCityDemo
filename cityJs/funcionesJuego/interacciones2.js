import { actualizarDinero } from "./cosasCoche.js";

// compra de coches
export function compraCoche(juego){
    // crear la interacción con el confesionario
    if (!juego.poderVer) return;
    juego.poderConducir=false;
    juego.poderVer=false;
    console.log("Interacción con la tienda.");

    juego.fondo=juego.add.rectangle(juego.ancho/2, juego.alto/2, juego.ancho, juego.alto, 0x000000, 0.65).setDepth(30);
    const estiloBase={
        fontSize: '20px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
    };
    const estilosBoton=(color)=>({
        ...estiloBase, backgroundColor: color
    });

    let btnSalir=juego.add.text(juego.ancho/2, juego.alto/2+50, "Cancelar", estilosBoton('#aa251e')
    ).setOrigin(0.5).setDepth(31);

    btnSalir.setInteractive({useHandCursor:true});
    btnSalir.on('pointerdown', ()=>{
        juego.poderVer=true;
        juego.poderConducir=true;
        juego.fondo.destroy();
        btnSalir.destroy();
    });

}
// interacción pizzeria
export function accioPizza(juego){
    console.log("Interacción pizza");
}
// interacción correo
export function accioMail(juego){
    console.log("Interacción correo.");
}