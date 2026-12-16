import {
    moverMundo, crearCarretera, reciclarCarretera, crearNubes, moverNubes
} from "./funcionesJuego/mundo.js";
import {
    generarEscenario, crearElementoMundo, buscarElemento, comprobarGeneracion, eliminarElementosLejanos
} from "./funcionesJuego/escenario.js";
import {
    controlarMovimiento, controlarMarchas, actualizarDinero, actualizarLimite, ponerMultaFun, comprobarMultaSemaforo
} from "./funcionesJuego/cosasCoche.js";
import {
    comprobarEvento, mostrarMision
} from "./funcionesJuego/eventos.js";
import {
    crearCocheCpu, moverCochesCpu, eleminarCochesCpu, comprobarChoque
} from "./funcionesJuego/cochescpu.js";
import {
    prepararObjetivo, buscarProximoElementoObjetivo, comprobarMision, comprobarObjetivoDistancia,
    comprobarObjetivoElemento, crearFlechaObjetivo, actualizarFlechaObjetivo, iniciarMision,
    comprobarInter, moverCochePersecucion
} from "./funcionesJuego/objetivos.js";
import {
    generacionPeatones, moverPeatones, eliminarPeatonesLejanos
} from "./funcionesJuego/personas.js";

export class demo extends Phaser.Scene{
    constructor(){
        super({ key: "demo" });
    }
    init(data){
        this.ensFps=data.verFps || false;
    }
    preload(){
        this.load.image('stage', 'spritesCity/stage1.png');
        // coche inicio
        this.load.image('base', 'spritesCity/coches/cityFrontal.png');
        this.load.image('cargado', 'spritesCity/coches/cityJunto.png');
        this.load.image('purple', 'spritesCity/coches/purpleCity.png');
        this.load.image('blue', 'spritesCity/coches/blueCity.png');
        this.load.image('green', 'spritesCity/coches/greenCity.png');
        this.load.image('red', 'spritesCity/coches/redCity.png');
        this.load.image('poliCity', 'spritesCity/coches/poliCity.png');
        this.load.image('oldCarCity', 'spritesCity/coches/oldCarCity.png');
        this.load.image('darkBlue', 'spritesCity/coches/darkBlueCar.png')
        // carretera
        this.load.image('calle1', 'spritesCity/calleCity1.png');
        // edificios
        this.load.image('casa1', 'spritesCity/cityCasa1.png');
        this.load.image('casa2', 'spritesCity/cityCasa2.png');
        this.load.image('casa3', 'spritesCity/cityCasa3.png');
        this.load.image('casa4', 'spritesCity/cityCasa4.png');
        this.load.image('edificio1', 'spritesCity/cityEdificio1.png');
        this.load.image('edificio2', 'spritesCity/cityEdificio2.png');
        this.load.image('edificio3', 'spritesCity/cityEdificio3.png');
        this.load.image('pizza', 'spritesCity/pizzaCity.png');
        this.load.image('hotel', 'spritesCity/cityHotel.png');
        this.load.image('station', 'spritesCity/stationCity.png');
        this.load.image('hospital', 'spritesCity/hospitalCity.png');
        this.load.image('mail', 'spritesCity/mailCity.png');
        this.load.image('bank', 'spritesCity/bankCity.png');
        this.load.image('almacen', 'spritesCity/alamacenCity.png');
        this.load.image('police', 'spritesCity/policeCity.png');
        this.load.image('museo', 'spritesCity/museoCity.png');
        
        // decoración
        this.load.image('arbol1', 'spritesCity/decoracion/arbolCity1.png');
        this.load.image('arbol2', 'spritesCity/decoracion/arbolCity2.png');
        // nubes
        this.load.image('nube1', 'spritesCity/decoracion/cityNube1.png');
        this.load.image('nube2', 'spritesCity/decoracion/cityNube2.png');
        this.load.image('nube3', 'spritesCity/decoracion/cityNube3.png');
        // semaforos
        this.load.image('semv', 'spritesCity/decoracion/semVerdeCity.png');
        this.load.image('sema', 'spritesCity/decoracion/semAmarCity.png');
        this.load.image('semr', 'spritesCity/decoracion/semRojoCity.png');

        this.load.image('flecha', 'spritesCity/flechaDemo.png');

        /*this.load.image('persona1', 'spritesCity/personas/persona1.png');
        this.load.image('persona2', 'spritesCity/personas/persona2.png');
        this.load.image('persona3', 'spritesCity/personas/persona3.png');
        this.load.image('persona4', 'spritesCity/personas/persona4.png');
        this.load.image('persona5', 'spritesCity/personas/persona5.png');*/
        // segundos edificios
        this.load.image('garaje', 'spritesCity/edificios2/garajeCity.png');
        // para las afueras de la ciudad
        this.load.image('afuera', 'spritesCity/edificios2/exit.png');
        this.load.image('redAnt', 'spritesCity/coches/redAnt.png');
        // terceros edificios
        this.load.image('shop', 'spritesCity/edificios2/confesionario.png');
    }
    create(){
        this.ancho=this.scale.width;
        this.alto=this.scale.height;
        this.fondoJuego=this.add.image(500, 250, 'stage');
        this.fondoJuego.setDisplaySize(1000, 500);
        this.posicionMundo=0;
        // coche del jugador
        this.vehiculo=VEHICULOS.camioneta;
        // coches disponibles (se añaden mas adelate)
        this.vehiculosDispo=["Camioneta", "Camioneta cargada", "Purple car", "Blue car", "Green car", "Red car"];

        this.elementosMundo=[];
        this.edificioCercano=null; // edificio para interactuar
        this.eventoSemaforoActivo=false;
        this.nubes=[];
        this.carreteras=[];
        // cosas para la mision
        this.misionActual=null;
        this.objetivoActual=null;
        this.numeroGeneracioElemento=0;
        // flecha
        this.flechaObjetivo=null;

        // coches normales de los cpu
        this.tiposCochesCpu=['green', 'purple', 'red', 'blue', 'poliCity', 'oldCarCity'];
        this.cochesCpu=[];
        this.limiteCoches=3;

        this.nivelEvento=0;
        this.poderRepostar=false;
        // mostrar datos
        this.textoMarcha=this.add.text(22, 22, "Marcha: " + this.vehiculo.marchaActual, {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        });
        this.textoMarcha.setScrollFactor(0);
        this.velocidadMostrada=null;
        this.textoVel=this.add.text(22, 58, "Vel.: 0", {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        });
        this.distanciaRecorrida=0;
        this.textoKm=this.add.text(22, 94, "Km: 0.00", {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        });
        // límite de velocidad
        this.limiteActual=80; // los cpu van entre el 80% del límite y el 100%,
        // pero hay proabilidad de que vayan un 120%
        this.textoLimite=this.add.text(102, 22, "Vel Max.: " + this.limiteActual, {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        });
        // dinero
        this.dinero=50;
        this.dineroBanco=100;
        this.textoDinero=this.add.text(102, 58, "Dinero: " + this.dinero, {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        });
        // teclas
        this.cursors=this.input.keyboard.createCursorKeys();
        // teclas marcha
        this.teclasMarchas=this.input.keyboard.addKeys({
            subir: Phaser.Input.Keyboard.KeyCodes.M,
            bajar: Phaser.Input.Keyboard.KeyCodes.N
        });
        // tecla de la mision
        this.teclaMision=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
        this.mostrarMensajeMision=(id)=>mostrarMision(this, id);
        // tecla de conducir automáticamente
        // si pulsa V el coche conducira solo llegando a la velocidad máxima de la marcha,
        // se parara cuando pulse marcha atrás, frene o vuelva a pulsar V
        this.teclaAuto=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.V);
        this.banderAuto=false;
        this.poderConducir=true;

        // multas, combustible, etc
        this.ponerMulta=false;
        this.comprobarCombustible=false;
        this.tiempoCombustible=0;
        // cosas para hacer mas adelante
        this.masEdificios=false;
        this.poderCambiarCoche=false;
        this.segundosEdificios=false;
        this.tercerosEdificios=false;
        this.quartosEdificios=false;
        // booleana para cargar las texturas extra 2
        this.creado2=false;
        // en las persecuciones
        this.persecucion=0;
        // el objetivo activo de persecución se actualiza junto con el resto del mundo
        this.cochePersecucion=null;

        // para evitar abrir mas de un menú en los escenarios
        this.poderVer=true;
        // poder chocar
        this.poderChocar=false;

        // crear tecla para interactuar con los edificios
        this.teclaC=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.C);
        // tecla pausa
        this.teclaP=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);

        crearNubes(this);
        crearCarretera(this, 'calle1');
        generarEscenario(this);
        // textura del coche del jugador
        this.camionBase=this.add.image(this.ancho/2, this.alto*0.75, 'base');
        this.camionBase.setDepth(100);
        mostrarMision(this, "inicioCamion");

        // llamar a crear coches de los cpu
        this.tiempoGeneracionCpu=0;
        this.tiempoMulta=0;
        this.textoCombustible;
        
        // crear peatones
        /*this.peatonesAccion=false;
        this.peatones=[];
        this.tiempoGeneracionPeatones=0;*/
        
        // para evitar generar y elimnar en el update
        // hacerlo 10 veces por segundo en lugar de 60 veces
        this.time.addEvent({ // generar y eliminar edificios y eliminar coches
            delay: 100,
            loop: true,
            callback: ()=>{
                if (this.vehiculo.velocidad!==0){
                    comprobarGeneracion(this);
                    eliminarElementosLejanos(this);
                }
                eleminarCochesCpu(this);
                // cambiar km recorridos 10 veces por segundo
                this.textoKm.text="Km: " + this.distanciaRecorrida.toFixed(2);
                if (this.fpsText){ // mostrar texto de los fps si se ha activado
                    const fps=Math.floor(this.game.loop.actualFps);
                    this.fpsText.setText('FPS: ' + fps);
                }
            }
        });
        this.time.addEvent({ // crear coches cpu una vez por segundo
            delay: 850,
            loop: true,
            callback: ()=>{
                crearCocheCpu(this);
            }
        });
        if (this.ensFps){
            this.fpsText=this.add.text(this.ancho-90, 40, 'FPS: 0', {
                fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
                fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
            });
        }
    }
    update(time, delta){
        controlarMovimiento(this);
        controlarMarchas(this);
        moverMundo(this);
        if (this.vehiculo.velocidad!==0){
            comprobarMultaSemaforo(this);
            // hacer función de choque
            //if (this.poderChocar) comprobarChoque(this, this.vehiculo.velocidad);

            //if (this.peatones.length>0) moverPeatones(this);
            //if (this.peatones.length > 0) eliminarPeatonesLejanos(this);
        }
        if (this.vehiculo.velocidad===0){
            comprobarInter(this);
        }
        
        const velocidad=Math.round(this.vehiculo.velocidad);
        if (velocidad!==this.velocidadMostrada){
            this.velocidadMostrada = velocidad;
            this.textoVel.text = "Vel.: " + velocidad;
        } if (this.vehiculo.velocidad>0){
            this.distanciaRecorrida+=this.vehiculo.velocidad*(delta/3600000);
        }
        comprobarEvento(this);
        // misiones
        moverCochePersecucion(this); // en las persecuiónes
        comprobarMision(this);
        actualizarFlechaObjetivo(this);
        // multas cada 5 segundos
        if (this.ponerMulta){
            if (velocidad>this.limiteActual){
                this.tiempoMulta+=delta;
                if (this.tiempoMulta>=5000){
                    this.tiempoMulta=0;
                    ponerMultaFun(this, "multaMensaje");
                }
            } else this.tiempoMulta=0;
        }
        // gasto de combustible
        if (this.comprobarCombustible){
            if (velocidad!==0){
                this.tiempoCombustible+=delta;
                if (this.tiempoCombustible>=1000){
                    this.tiempoCombustible=0;
                    this.vehiculo.gastoCombustible(this);
                }
            }
        }
        // peatones
        /*this.tiempoGeneracionPeatones+=delta;
        if (this.tiempoGeneracionPeatones>=2600 && this.peatones.length<4){
            this.tiempoGeneracionPeatones=0;
            generacionPeatones(this);
        }*/

        moverCochesCpu(this);
        // pausar
        if(Phaser.Input.Keyboard.JustDown(this.teclaP)){
            this.scene.pause();
            this.scene.launch("pausa");
        }
        if (Phaser.Input.Keyboard.JustDown(this.teclaAuto)) this.banderAuto=true;
    }
}
export class pausa extends Phaser.Scene{
    constructor(){
        super({ key: "pausa" });
    }
    create(){
        this.add.text(1000/2, 500/2, "Pause.", {
            fontFamily: "sans-serif", fontSize: "36px", color: "#FFD700",
            fontStyle: "bold", stroke: "#000000", strokeThickness: 4
        }).setOrigin(0.5).setInteractive({useHandCursor:true});
        this.input.keyboard.on("keydown-P", ()=>{
            this.scene.stop();
            this.scene.resume("demo");
        });
        this.add.text(1000/2, 500/2+60, "Puedes volver al juego pulsando la tecla P", {
            fontFamily: "sans-serif", fontSize: "16px", color: "#fff",
            backgroundColor: "#000"
        }).setOrigin(0.5);
    }
}