import {demo} from "./juegoCity.js";
import {pausa} from "./juegoCity.js";

class menu extends Phaser.Scene{
    constructor(){
        super({ key: 'menu' });
    }
    create(){
        this.verFps=false;
        const estilosBase={
            fontSize: "16px", fontFamily: "Arial", color: "#000",
            backgroundColor: "#fff", padding: 8,
        };
        // botón de jugar
        const btnJugar=this.add.text(100, 100, "Jugar ahora", {
            ...estilosBase
        }).setInteractive({useHandCursor:true});
        btnJugar.on("pointerdown", ()=>{
            this.scene.start('demo', {verFps: this.verFps});
        });
        // botón de ver fps
        const btnFps=this.add.text(100, 240, "Ver FPS", {
            ...estilosBase
        }).setInteractive({useHandCursor:true});
        btnFps.on("pointerdown", ()=>{
            this.verFps=!this.verFps;
        });
    }
}

const config={
    type: Phaser.AUTO,
    parent: 'contenedorCity',
    width: 1000,
    height: 500,
    pixelArt: true,
    antialias: false,
    audio: {noAudio: true},
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            fps: 60
        }
    },
    scene: [menu, demo, mensajes, pausa],
    backgroundColor: '#000'
};

let juego;
const btn=document.getElementById("startCity");
btn.addEventListener("click", ()=>{
    if (!juego) juego=new Phaser.Game(config);
    document.getElementById("contenedorMenu").style.display="none";
    document.getElementById("contenedorCity").scrollIntoView({
        behavior: "smooth", block: "center"
    });
});