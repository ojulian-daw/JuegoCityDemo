const MENSAJES={
    inicioCamion: {
        titulo: "Hola",
        paginas: ["Bienvenido a la ciudad. Ahora conduce para ir a buscar la carga al punto de recogida. ->", "Para conducir utiliza las flechas.\nPara cambiar de marcha, pulsa N y M."]
    },
    camionCargado: {
        titulo: "Primera misión",
        paginas: [
            "Ahora tienes una carga nueva.", "Deberás llevar la carga a su destino.", "Has recibido un pago del dinero por adelantado: 20.", "Cuando llegues al objetivo marcado con una pulsa X.\nVerás el objetivo señalado con una flecha verde."
        ]
    },
    misionCamionCompletada: {
        titulo: "Misión completada",
        paginas: ["La carga ha llegado a la estación.", "Has recibido la segunda parte del pago: 20.", "Conduce un rato para esperar el próximo encargo."]
    },
    misionDistanciaCompletada: {
        titulo: "Misión completada",
        paginas: ["Tienes un nuevo encargo, esta vez para llevar un objeto al museo."]
    },
    misionMuseoCompletada: {
        titulo: "Misión completada",
        paginas: ["El encargo del museo se ha completado.", "Pago: 50.", "Gracias por tu ayuda."]
    },
    conducir500: {
        titulo: "Misión secundaria completada",
        paginas: ["Has completado la misión de conducir 500 m."]
    },
    irHotel: {
        titulo: "Misión secundaria completada",
        paginas: ["Has llegado al hotel."]
    },
    arbol1: {
        titulo: "¡Atención!",
        paginas: ["Ahora empezaran a multar a los que se pasen del límite de velocidad.", "Ve de vuelta al museo."]
    },
    // mensaje de multa
    multaMensaje: {
        titulo: "¡Multa!",
        paginas: ["Multa de 20 por pasar la velocidad permitada."]
    },
    segundoEvento: {
        titulo: "Mensaje",
        paginas: ["Has recibido un pago de 35."]
    },
    demanda:{
        titulo: "Multa!",
        paginas: ["Multa por atropello de 50."]
    },
    // multa semáforo
    multaSemaforo:{
        titulo: "¡Multa!",
        paginas: ["Multa de 20 por saltarse un semáforo en rojo."]
    },
    irMuseo2: {
        titulo: "Ve a mi casa.",
        paginas: ["El dueño del museo te pide que le lleves a casa por seguridad.", "Pago adelantado 35."]
    },
    casa1: {
        titulo: "¡Atención!",
        paginas: ["Se ha cambiado el límite de velocidad.", "De 120 a 80.", "Has completado el segundo tutorial.", "Cuidado con el combustible.\nVigila que no se te acabe", "Ahora puedes cambiar de vehiculo."]
    },
    conducir2: {
        titulo: "Info.",
        paginas: ["Se ha cambiado el límite de velocidad. De 80 a 110.", "Ve a la próxima comisaría de policia."]
    },
    buscar1: {
        titulo: "Info.",
        paginas: ["Ve a la próxima comisaría de policia."]
    },
    irPolice: {
        titulo: "Misión",
        paginas: ["Ve a la búsqueda del criminal."]
    },
    caza1: {
        titulo: "¡Conseguido!",
        paginas: ["Has atrapado al objetivo.", "Ve a las afueras de la ciudad."]
    },
    cambiar: {
        titulo: "Info.",
        paginas: ["Has llegado a las afueras."]
    },
    salon1: {
        titulo: "Info.",
        paginas: ["Has pagado por pasar por el salon.", "Te toca conducir 1km por la zona"]
    },
    conducir3: {
        titulo: "Completado",
        paginas: ["Has conducido 1km y te han devuelto el dinero.", "Vuelve al salon."]
    },
    salon2: {
        titulo: "Carrera",
        paginas: ["Gana la carrera", "Preparados", "¡Adelante!"]
    },
    carrera1: {
        titulo: "Conseguido",
        paginas: ["Has ganado la carrera", "Has conseguido nuevos coches.\nVe a verlos en el garaje."]
    },
    aporC2: {
        titulo: "Gana la próxima carrera",
        paginas: ["Debes ganar está carrera contra tu oponente."]
    },
    correo1: {
        titulo: "¡Atención!",
        paginas: ["Debes entregar este paquete.", "Date prisa."]
    },
    salon3: {
        titulo: "Info.",
        paginas: ["Ve al museo.", "Si otra vez."]
    },
    irMuseo3: {
        titulo: "Conseguido",
        paginas: [""]
    },
    conducir4: {
        titulo: "Conseguido",
        paginas: [""]
    },
    edificio2: {
        titulo: "Conseguido",
        paginas: ["Se ha acabado el juego. Por lo tanto, solo podrás conducir sin hacer más misiones o encargos."]
    }
};

class mensajes extends Phaser.Scene{
    constructor(){
        super({ key: "mensajes" });
    }
    init(datos){
        this.tipo=datos.tipo;
        this.datos=datos.datos;
        this.indice=0;
    }
    create(){
        this.ancho=this.scale.width;
        this.alto=this.scale.height;
        this.fondo=this.add.rectangle(this.ancho/2, this.alto/2, this.ancho, this.alto, 0x000000, 0.65);
        this.caja=this.add.rectangle(this.ancho/2, this.alto/2, 760, 250, 0x111111, 1);
        this.caja.setStrokeStyle(3, 0xffffff);

        this.textoTitulo=this.add.text(this.ancho/2, this.alto/2-90, "", {
            fontSize: "24px", fontFamily: "Arial", color: "#fff", fontStyle: "bold",
            align: "center", wordWrap:{ width: 680 }
        });
        this.textoTitulo.setOrigin(0.5);
        this.textoPersonaje = this.add.text(this.ancho / 2 - 330, this.alto / 2 - 45, "", {
            fontSize: "18px", fontFamily: "Arial", color: "#fff", fontStyle: "bold"
        });
        this.texto = this.add.text(this.ancho / 2 - 330, this.alto / 2 - 10, "", {
            fontSize: "18px", fontFamily: "Arial", color: "#fff",
            wordWrap: { width: 660 },lineSpacing: 8
        });
        this.textoZ = this.add.text(this.ancho / 2, this.alto / 2 + 85, "Pulsa Z para continuar.", {
            fontSize: "14px",fontFamily: "Arial", color: "#ccc", fontStyle: "italic"
        });

        this.textoZ.setOrigin(0.5);

        // tecla z
        this.teclaZ=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.mostrarActual();
    }
    update(){
        // para evitar mantener pulsado z
        if (Phaser.Input.Keyboard.JustDown(this.teclaZ)) {
            this.siguiente();
        }
    }
    mostrarActual(){
        if (this.tipo==="mision"){
            this.textoTitulo.setText(this.datos.titulo);
            this.textoPersonaje.setText("");
            this.texto.setText(this.datos.paginas[this.indice]);
        } else if (this.tipo==="dialogo"){
            // por ahora no implmentar dialogo
        }
        // indicador
        const ultimo=this.esUltimo();
        if (ultimo){
            this.textoZ.setText("Pulsa Z para cerrar.");
        } else{
            this.textoZ.setText("Pulsa Z para continuar.");
        }
    }
    esUltimo(){
        if (this.tipo==="mision") {
            return this.indice >= this.datos.paginas.length - 1;
        }
        if (this.tipo==="dialogo") {
            return this.indice >= this.datos.length - 1;
        }
        return true;
    }
    siguiente(){
        if (!this.esUltimo()){
            this.indice++;
            this.mostrarActual();
            return;
        }
        this.cerrar();
    }
    cerrar(){
        this.scene.stop();
        this.scene.resume("demo");
    }
}