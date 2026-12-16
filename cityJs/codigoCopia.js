/* Código anterior antes de hacer el código del juego seprado por archivos y funciones */

class demo extends Phaser.Scene{
    constructor(){
        super({ key: "demo" });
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

        this.load.image('flecha', 'spritesCity/flechaDemo.png')
    }
    create(){
        // para acabar: acabar lo de las misiones: mirar de acabar la mision cuando llegas a la station
        // mirar: cuando se prepara la mision y hay una station generada marca esa y no debería sino que debería marcar la siguiente
        // que aparezcan coches cpu delante
        // separar las funciones del código en distintos archivos js

        // plantear poner un numero maximo de elementos para que el
        // juego no vaya generando a lo loco cuando el jugador este quieto
        this.ancho=this.scale.width;
        this.alto=this.scale.height;
        let fondoJuego=this.add.image(500, 250, 'stage');
        fondoJuego.setDisplaySize(1000, 500);
        this.posicionMundo=0;
        // coche del jugador
        this.vehiculo=VEHICULOS.camioneta;

        this.elementosMundo=[];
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
        this.textoDinero=this.add.text(102, 58, "Dinero: " + this.dinero, {
            fontSize: '12px', fontFamily: 'Arial', color: '#fff', backgroundColor: '#111',
            fontStyle: 'bold', stroke: '#000', strokeThickness: 1, padding: 6
        })
        // teclas
        this.cursors=this.input.keyboard.createCursorKeys();
        // teclas marcha
        this.teclasMarchas=this.input.keyboard.addKeys({
            subir: Phaser.Input.Keyboard.KeyCodes.M,
            bajar: Phaser.Input.Keyboard.KeyCodes.N
        });
        // tecla de la mision
        this.teclaMision=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);

        this.crearNubes();
        this.crearCarretera();
        this.generarEscenario();

        // textura del coche del jugador
        this.camionBase=this.add.image(this.ancho/2, this.alto*0.75, 'base');
        this.camionBase.setDepth(100);
        this.mostrarMision("inicioCamion");

        // llamar a crear coches de los cpu
        this.tiempoGeneracionCpu=0;
    }
    update(time, delta){
        this.controlarMovimiento();
        this.controlarMarchas();
        this.moverMundo();
        if (this.vehiculo.velocidad!==0){
            this.comprobarGeneracion();
            this.eliminarElementosLejanos();
        }
        this.moverNubes();
        const velocidad=Math.round(this.vehiculo.velocidad);
        if (velocidad!==this.velocidadMostrada){
            this.velocidadMostrada = velocidad;
            this.textoVel.text = "Vel.: " + velocidad;
        } if (this.vehiculo.velocidad>0){
            this.distanciaRecorrida+=this.vehiculo.velocidad*(delta/3600000);
        }
        this.comprobarEvento();
        this.textoKm.text="Km: " + this.distanciaRecorrida.toFixed(2);
        // misiones
        this.comprobarMision();
        this.actualizarFlechaObjetivo();

        // coches cpu
        this.tiempoGeneracionCpu+=delta;
        if (this.tiempoGeneracionCpu>=1000){
            this.tiempoGeneracionCpu=0;
            this.crearCocheCpu();
        }

        this.moverCochesCpu();
        this.eleminarCochesCpu();
    }
    controlarMovimiento(){
        if (this.cursors.right.isDown){
            this.vehiculo.acelerar();
        } else if (this.cursors.left.isDown){
            this.vehiculo.atras();
        } else if (this.cursors.down.isDown){
            this.vehiculo.frenar();
        } else{
            this.vehiculo.actualizarSinAcelerador();
        }
    }
    moverMundo(){
        const velocidadMundo=this.vehiculo.velocidad*0.06;
        this.posicionMundo+=velocidadMundo;
        for (let elemento of this.elementosMundo){
            elemento.sprite.x=elemento.xMundo-this.posicionMundo;
        }
        for (let carretera of this.carreteras){
            carretera.x-=velocidadMundo;
        }
        this.reciclarCarretera();
    }
    crearCarretera(){
        const anchoCalle=this.textures.get('calle1').getSourceImage().width;
        const cantidad=Math.ceil(this.ancho / anchoCalle)+2;
        const y=this.alto*0.82;

        for (let i=0; i<cantidad; i++){
            const calle=this.add.image(i* anchoCalle+anchoCalle/2, y, 'calle1');
            calle.setDepth(10);
            this.carreteras.push(calle);
        }
    }
    reciclarCarretera(){
        for (let carretera of this.carreteras){
            if (carretera.x+carretera.width/2<0){
                let maxX=-Infinity;
                let anchoDelUltimo=0;
                for (let otra of this.carreteras){
                    if (otra.x>maxX){
                        maxX=otra.x;
                        anchoDelUltimo=otra.width;
                    }
                }
                carretera.x=maxX+anchoDelUltimo/2+carretera.width/2 ;
            }
        }
    }
    crearNubes(){
        const tiposNubes=['nube1', 'nube2', 'nube3'];
        for (let i=0; i<4; i++){
            const tipo=Phaser.Utils.Array.GetRandom(tiposNubes);
            const nube=this.add.image(
                Phaser.Math.Between(0, this.ancho), Phaser.Math.Between(50, this.alto*0.35), tipo
            );
            nube.setDepth(1);
            nube.velocidad=Phaser.Math.FloatBetween(0.1, 0.4);
            this.nubes.push(nube);
        }
    }
    moverNubes(){
        // si sale por la izquierda aparece por la derecha
        for (let nube of this.nubes){
            nube.x-=nube.velocidad;
            if (nube.x < -nube.width){
                nube.x=this.ancho+nube.width;
                nube.y=Phaser.Math.Between(50, this.alto*0.35);
            }
        }
    }
    generarEscenario(){
        const distanciaInicio=-500;
        const distanciaFinal=this.ancho+1000;
        let posicion=distanciaInicio;

        while(posicion < distanciaFinal){
            // distancia aleatoria entre elementos
            posicion+=Phaser.Math.Between(140, 380);
            this.crearElementoMundo(posicion);
        }
    }
    crearElementoMundo(xMundo){
        const tipos=[
            { tipo: 'casa1', peso: 20},
            { tipo: 'casa2', peso: 20 },
            { tipo: 'casa3', peso: 11 },
            { tipo: 'casa4', peso: 9 },
            { tipo: 'hotel', peso: 10 },
            { tipo: 'edificio1', peso: 21 },
            { tipo: 'edificio2', peso: 22 },
            { tipo: 'edificio3', peso: 22 },
            { tipo: 'pizza', peso: 6 },
            { tipo: 'arbol1', peso: 15 },
            { tipo: 'arbol2', peso: 14 },
            { tipo: 'semv', peso: 4 },
            { tipo: 'station', peso: 60},
            { tipo: 'hospital', peso: 5 },
            { tipo: 'mail', peso: 4 },
            { tipo: 'bank', peso: 3 },
            { tipo: 'almacen', peso: 2},
            { tipo: 'police', peso: 3},
            { tipo: 'museo', peso: 3}
        ];
        const pesoTotal=tipos.reduce((total, elemento)=>{
            return total + elemento.peso;
        }, 0);
        let aleatorio=Phaser.Math.FloatBetween(0, pesoTotal);
        let tipoElegido=this.buscarElemento(tipos, aleatorio)

        let escala=1;
        if (tipoElegido==='casa1' || tipoElegido==='casa2' || tipoElegido==='hotel') escala=1.2;
        else if (tipoElegido==='edificio1' || tipoElegido==='pizza') escala=1.26;
        else if (tipoElegido==='station' || tipoElegido==='mail') escala=1.3;
        else if (tipoElegido==='edificio2' || tipoElegido==='edificio3' || tipoElegido==='police') escala=1.44;
        else if (tipoElegido==='casa3' || tipoElegido==='casa4' || tipoElegido==='almacen') escala=1.5;
        else if (tipoElegido==='museo') escala=1.6;
        else if (tipoElegido==='semv'){
            // acabar evento semáforo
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
        const y=this.alto*0.58;
        const sprite=this.add.image(xMundo-this.posicionMundo, y, tipoElegido);
        sprite.setScale(escala);
        sprite.setDepth(20);
        // contador de elementos
        this.numeroGeneracioElemento++;
        this.elementosMundo.push({sprite: sprite, xMundo: xMundo, tipo: tipoElegido, generado: this.numeroGeneracioElemento, generadoDelante: xMundo > this.posicionMundo});
    }
    buscarElemento(tipos, aleatorio){
        for (let elemento of tipos){
            aleatorio -= elemento.peso;
            if (aleatorio<=0) return elemento.tipo;
        }
        return 'casa1';
    }
    comprobarGeneracion(){
        const margen=700;
        const limiteDerecho=this.posicionMundo+this.ancho+margen;
        const limiteIzquierdo=this.posicionMundo-margen;
        let elementosMax=0;

        // buscar elemento mas a la derecha
        let maxX=-Infinity;
        for (let elemento of this.elementosMundo){
            if (elemento.xMundo>maxX) maxX=elemento.xMundo;
        }
        while(maxX<limiteDerecho && elementosMax<30){
            maxX+=Phaser.Math.Between(180, 400);
            this.crearElementoMundo(maxX);
            elementosMax++;
        }
        // buscar elemento mas a la izquierda
        let minX=Infinity;
        for (let elemento of this.elementosMundo){
            if (elemento.xMundo<minX) minX=elemento.xMundo;
        }
        while(minX>limiteIzquierdo && elementosMax<30){
            minX-=Phaser.Math.Between(180, 400);
            this.crearElementoMundo(minX);
            elementosMax++;
        }
    }
    // eliminar elementos lejanos
    eliminarElementosLejanos(){
        const margen=700;
        const limiteDerecho=this.posicionMundo+this.ancho+margen;
        const limiteIzquierdo=this.posicionMundo-margen;
        for(let i=this.elementosMundo.length-1; i>=0; i--){
            const elemento=this.elementosMundo[i];
            if (elemento.xMundo<limiteIzquierdo || elemento.xMundo>limiteDerecho){
                if (this.objetivoActual && this.objetivoActual.tipo==="elemento" && this.objetivoActual.elementoObjetivo===elemento){
                    this.objetivoActual.elementoObjetivo=null;
                }
                elemento.sprite.destroy();
                this.elementosMundo.splice(i, 1);
            }
        }
    }
    controlarMarchas(){
        if (Phaser.Input.Keyboard.JustDown(this.teclasMarchas.subir)) {
            this.vehiculo.subirMarcha();
            this.textoMarcha.text="Marcha: " + this.vehiculo.marchaActual;
        }
        else if (Phaser.Input.Keyboard.JustDown(this.teclasMarchas.bajar)) {
            this.vehiculo.bajarMarcha();
            this.textoMarcha.text="Marcha: " + this.vehiculo.marchaActual;
        }
    }
    comprobarEvento(){
        // hacer eventos
        // tambien eventos aleatorios en km
        // generar semilla cada vez que se reinicia el juego para mayor variedad de eventos
        if (this.nivelEvento===0){
            if (this.distanciaRecorrida>=0.01){
                this.nivelEvento++;
                this.vehiculo=VEHICULOS.camionetaCargada;
                this.camionBase.setTexture('cargado');
                this.textoMarcha.text="Marcha: " + this.vehiculo.marchaActual;
                this.mostrarMision("camionCargado");
                // mision temporal
                this.crearFlechaObjetivo();
                this.iniciarMision({
                    objetivos: [
                        {tipo: "elemento", elemento: "station"}
                    ]
                });
                this.dinero+=20;
                this.actualizarDinero();
                this.actualizarLimite(90);
            }
        }
    }
    mostrarMision(id){
        const mision=MENSAJES[id];
        if (!mision) {
            console.error("Misión no encontrada:", id);
            return;
        }
        this.scene.pause();
        this.scene.launch("mensajes", {
            tipo: "mision",
            datos: mision
        });
    }
    actualizarDinero(){
        this.textoDinero.text="Dinero: " + this.dinero;
    }
    actualizarLimite(num){
        this.limiteActual=num;
        this.textoLimite.text="Vel Max.: " + this.limiteActual;
    }
    crearCocheCpu(){
        if (this.cochesCpu.length<this.limiteCoches){
            const tipo=Phaser.Utils.Array.GetRandom(this.tiposCochesCpu);
            const xMundo=this.posicionMundo-200;
            const coche=this.add.image(xMundo-this.posicionMundo, this.camionBase.y, tipo);
            coche.setDepth(99);
            const velocidad=this.limiteActual*(0.8+Math.random()*0.2);
            this.cochesCpu.push({sprite: coche, xMundo: xMundo, velocidad: velocidad});
        }
    }
    moverCochesCpu(){
        for (let coche of this.cochesCpu){
            coche.xMundo+=coche.velocidad*0.06;
            coche.sprite.x=coche.xMundo-this.posicionMundo;
        }
    }
    eleminarCochesCpu(){
        const margen=300;
        const limiteDerecho=this.posicionMundo+this.ancho+margen;
        const limiteIzquierdo=this.posicionMundo-margen;

        for (let i=this.cochesCpu.length-1; i>=0; i--){
            const coche=this.cochesCpu[i];
            if (coche.xMundo<limiteIzquierdo || coche.xMundo>limiteDerecho){
                coche.sprite.destroy();
                this.cochesCpu.splice(i,1);
            }
        }
    }
    prepararObjetivo(objetivo){
        this.objetivoActual=objetivo;
        if (objetivo.tipo==="distancia"){
            objetivo.distanciaObjetivo=this.distanciaRecorrida+objetivo.distancia;  
        } else if(objetivo.tipo==="elemento"){
            objetivo.generacionInicio=this.numeroGeneracioElemento;
            objetivo.elementoObjetivo=null;
        }
    }
    buscarProximoElementoObjetivo(){
        if (!this.objetivoActual) return;
        if (this.objetivoActual.tipo!=="elemento") return;
        if (this.objetivoActual.elementoObjetivo) return;

        const tipoBuscado=this.objetivoActual.elemento;
        // rehacer bucle for para que no haya tantos continue ni returns
        for (let elemento of this.elementosMundo){
            if (elemento.tipo!==tipoBuscado) continue;
            if (elemento.generacion<=this.objetivoActual.generacionInicio) continue;
            if (!elemento.generadoDelante) continue;
            if (elemento.xMundo<=this.posicionMundo) continue;
            this.objetivoActual.elementoObjetivo=elemento;
            break;
        }
    }
    comprobarMision(){
        if (!this.objetivoActual) return;
        if (this.objetivoActual.tipo==="distancia") this.comprobarObjetivoDistancia();
        else if (this.objetivoActual.tipo==="elemento") this.comprobarObjetivoElemento();
    }
    comprobarObjetivoDistancia(){
        if (this.distanciaRecorrida>=this.objetivoActual.distanciaObjetivo){
            // se ha completado la mision
            console.log("Objetivo de distancia alcanzado");
        }
    }
    comprobarObjetivoElemento(){
        const elemento=this.objetivoActual.elementoObjetivo;
        if (!elemento){
            this.buscarProximoElementoObjetivo();
            return;
        }
        const distancia=Math.abs(elemento.xMundo-this.posicionMundo);
        if (distancia<=10 && this.teclaMision.isDown){
            console.log("Se ha llegado al destino.");
            this.objetivoActual=null;
            if (this.flechaObjetivo) this.flechaObjetivo.setVisible(false);
        }
    }
    crearFlechaObjetivo(){
        if (!this.flechaObjetivo){
            this.flechaObjetivo=this.add.image(0, 0, 'flecha');
            this.flechaObjetivo.setDepth(101);
        }
    }
    actualizarFlechaObjetivo(){
        if (!this.flechaObjetivo) return;
        if (!this.objetivoActual || this.objetivoActual.tipo!=="elemento" || !this.objetivoActual.elementoObjetivo){
            this.flechaObjetivo.setVisible(false);
            return;
        }
        const elemento=this.objetivoActual.elementoObjetivo;
        this.flechaObjetivo.setVisible(true);
        this.flechaObjetivo.x=elemento.sprite.x;
        this.flechaObjetivo.y=elemento.sprite.y-80;
    }
    iniciarMision(mision){
        this.misionActual = {
            objetivos: mision.objetivos.map(objetivo => ({
                ...objetivo
            }))
        };
        this.objetivoActual=null;

        if (this.misionActual.objetivos.length===0) return;
        this.prepararObjetivo(this.misionActual.objetivos[0]);
    }
}