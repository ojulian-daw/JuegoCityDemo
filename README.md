# juegoCity:

- Explicación del juego:
Este es un minijuego web creado con JavaScript y Phaser 3.
Se trata de un juego de conducción por la ciudad en 2D con vista lateral.

- Elementos y funciones del juego:
Puedes conducir, cambiar de marcha, frenar, entre otras acciones.
Hay multas por exceso de velocidad (al alcanzar cierto objetivo del juego) y por saltarse semáforos en rojo.
Hay coches de fondo, edificios, casas y otros elementos del entorno, además de nubes.
Hay pequeñas persecuciones contra coches controlados por la CPU.
Puedes interactuar con ciertos elementos o lugares para avanzar en el juego.

==================

- Explicación del código:
En el HTML se crea el contenedor donde estará el canvas del juego y donde se cargan los archivos JavaScript.
En el archivo mainCity se crea el menú de inicio y la configuración principal del juego.

En juegoCity se encuentra la escena principal del juego y se llaman algunas de las funciones importadas desde otros archivos.
Se comprueba si deben mostrarse los FPS en pantalla. En el método preload se cargan las imágenes que se utilizarán en el juego.
En el método create se crean las configuraciones y los elementos principales del juego (como el ancho, el alto, la posición del mundo, sus elementos, la misión actual, etc.).
En la esquina superior izquierda de la pantalla se muestran textos informativos para el jugador (como la velocidad actual, el dinero del juego, etc.).
A continuación, se preparan las variables booleanas del juego (o banderas), como, por ejemplo, si se pueden poner multas o si se deben cargar edificios adicionales.
También en create se crean temporizadores de eventos (como los encargados de crear los coches de la CPU o eliminar los elementos lejanos).
De esta forma, no es necesario realizar tantas comprobaciones en update, ya que estos eventos no necesitan ejecutarse tantas veces por segundo.
En el método update se comprueban los movimientos del jugador (mediante las teclas utilizadas para jugar), la velocidad del coche, el movimiento de los coches de la CPU, etc.
En la escena de pausa se detiene el juego y se permite reanudar la escena principal.

En el archivo mensajes se guarda la información de los mensajes que pueden aparecer en el juego.
También se crea la clase encargada de mostrar los mensajes y permitir al jugador avanzar por el texto.

En el archivo de vehiculos se crea la clase Coche, que representa el vehículo utilizado por el jugador.
También se guarda la información de los vehículos disponibles en el juego.

En funcionesJuego se gestionan las distintas funciones del juego.

==================

Controles:
Conducir hacia delante: flecha derecha.
Frenar: flecha abajo.
Conducir marcha atras: flecha izquierda.
Conducir autómaticamente: tecla V.
Pasar página de diálogo: tecla Z.
Interactuar con objetivo de la mision: X.
Interactuar con determinados edificios: C.
Pausar el juego o renuadar: P.

Tecnologías utilizadas:
HTML5, CSS3, JavaScript, Phaser 3.

Estado del proyecto:
Proyecto experimental desarrollado con fines de aprendizaje y práctica.
No se trata de un videojuego terminado.

==================

Importante: autoría y derechos de uso

Código fuente:
El proyecto ha sido desarrollado principalmente por su autor.
Ha habido ayuda/apoyo de herramientas de inteligencia artificial durante
algunas fases de programación y resolución de problemas (como, por ejemplo, el desarrollo del sistema de persecuciones).

El código ha sido revisado, adaptado y modificado durante el proceso de desarrollo.

Recursos gráficos (assets e imágenes):
Todos los recursos gráficos originales utilizados en el proyecto han sido creados por su autor.

Se permite consultar y utilizar el código fuente y los recursos gráficos exclusivamente con fines educativos, de aprendizaje o pruebas personales, siempre que no exista una finalidad comercial.

No se autoriza su reproducción, redistribución, publicación o reutilización con fines comerciales ni su incorporación a otros proyectos sin el consentimiento previo de su autor.
