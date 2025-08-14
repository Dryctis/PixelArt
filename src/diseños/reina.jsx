import React, { useRef, useEffect } from 'react';

// El componente de la ciudad para ocupar toda la pantalla con edificios detallados
const Reina = ({ onBack }) => {
  const canvasRef = useRef(null);

  // Array de ventanas para controlar el parpadeo
  const windows = useRef([
    // Aumentamos el tiempo de "nextChange" para que las ventanas tarden más en cambiar de estado
    { x: 2, y: 52, w: 4, h: 3, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 9, y: 54, w: 4, h: 3, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 15, y: 50, w: 3, h: 5, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 27, y: 57, w: 3, h: 2, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 35, y: 60, w: 2, h: 4, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 47, y: 47, w: 2, h: 2, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 51, y: 49, w: 3, h: 3, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 48, y: 55, w: 2, h: 3, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 62, y: 57, w: 4, h: 2, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 70, y: 60, w: 3, h: 3, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 78, y: 56, w: 4, h: 3, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 85, y: 65, w: 2, h: 2, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 97, y: 50, w: 3, h: 4, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 101, y: 58, w: 2, h: 2, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 112, y: 57, w: 3, h: 2, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 125, y: 62, w: 2, h: 3, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 137, y: 54, w: 4, h: 3, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 145, y: 57, w: 3, h: 2, alpha: 1, fading: 1, timer: 0, nextChange: Math.random() * 1500 + 500 },
    { x: 155, y: 56, w: 2, h: 2, alpha: 1, fading: -1, timer: 0, nextChange: Math.random() * 1500 + 500 }
  ]);

  // Array de focos para controlar el parpadeo
  const lights = useRef([
    { x: 49, y: 42, w: 1, h: 1, on: true, timer: 0, nextChange: Math.random() * 300 + 100 },
    { x: 99, y: 45, w: 1, h: 1, on: true, timer: 0, nextChange: Math.random() * 300 + 100 },
    { x: 75, y: 52, w: 1, h: 1, on: true, timer: 0, nextChange: Math.random() * 300 + 100 },
    // Nuevas luces en la antena telefónica
    { x: 23, y: 17, w: 1, h: 1, on: true, timer: 0, nextChange: Math.random() * 800 + 400 },
    { x: 27, y: 17, w: 1, h: 1, on: true, timer: 0, nextChange: Math.random() * 800 + 400 },
  ]);

  useEffect(() => {
    const mainCanvas = canvasRef.current;
    const mainCtx = mainCanvas.getContext('2d');

    // Resolución baja para el efecto de pixel art
    const pixelWidth = 160;
    const pixelHeight = 90;
    const scale = Math.max(window.innerWidth / pixelWidth, window.innerHeight / pixelHeight);

    // Ajustamos el tamaño del canvas para que ocupe la pantalla completa manteniendo la relación de aspecto
    mainCanvas.width = pixelWidth * scale;
    mainCanvas.height = pixelHeight * scale;

    const bufferCanvas = document.createElement('canvas');
    bufferCanvas.width = pixelWidth;
    bufferCanvas.height = pixelHeight;
    const bufferCtx = bufferCanvas.getContext('2d');

    mainCtx.imageSmoothingEnabled = false;
    bufferCtx.imageSmoothingEnabled = false;

    // Paleta de colores actualizada y refinada
    const colors = {
      skyGradientTop: '#131238',
      skyGradientBottom: '#3F356B',
      moon: '#F7E7C4',
      moonShadow: '#C4B79A',
      stars: '#FFFFFF',
      backgroundBuildings: '#1F1E3A',
      buildings: '#181734',
      buildingLight: '#2A2946',
      buildingTexture: '#1A1838',
      road: '#2D2F4B',
      roadLines: '#4E537E',
      railing: '#2B2A4A',
      windowLight: '#FFDD70',
      antennaLight: '#FF3333', // Color para las luces de las antenas
      fogColor: 'rgba(255, 255, 255, 0.1)' // Color de la niebla
    };

    // Estrellas con un valor de opacidad (alpha) y una dirección de desvanecimiento
    const stars = [
        { x: 25, y: 15, size: 2, alpha: 0, fadeDirection: 1, fadeSpeed: 0.005 },
        { x: 45, y: 25, size: 1, alpha: 0.5, fadeDirection: -1, fadeSpeed: 0.005 },
        { x: 120, y: 18, size: 1, alpha: 0.2, fadeDirection: 1, fadeSpeed: 0.005 },
        { x: 145, y: 30, size: 2, alpha: 0.8, fadeDirection: -1, fadeSpeed: 0.005 },
        { x: 75, y: 10, size: 1, alpha: 0.1, fadeDirection: 1, fadeSpeed: 0.005 },
        { x: 10, y: 35, size: 2, alpha: 0.9, fadeDirection: -1, fadeSpeed: 0.005 },
        { x: 90, y: 5, size: 1, alpha: 0.4, fadeDirection: 1, fadeSpeed: 0.005 },
        { x: 55, y: 40, size: 1, alpha: 0.6, fadeDirection: -1, fadeSpeed: 0.005 },
        { x: 130, y: 45, size: 1, alpha: 0.7, fadeDirection: 1, fadeSpeed: 0.005 },
        { x: 30, y: 5, size: 1, alpha: 0.3, fadeDirection: -1, fadeSpeed: 0.005 },
    ];

    // Bucle principal de animación
    let frameCount = 0;
    const animate = () => {
      frameCount++;
      // Limpiamos el canvas secundario
      bufferCtx.clearRect(0, 0, pixelWidth, pixelHeight);

      // Dibujamos el cielo con un gradiente
      const skyGradient = bufferCtx.createLinearGradient(0, 0, 0, pixelHeight);
      skyGradient.addColorStop(0, colors.skyGradientTop);
      skyGradient.addColorStop(1, colors.skyGradientBottom);
      bufferCtx.fillStyle = skyGradient;
      bufferCtx.fillRect(0, 0, pixelWidth, pixelHeight);

      // Creamos un gradiente vertical para el atardecer que se difumine suavemente
      const sunsetGradient = bufferCtx.createLinearGradient(0, 35, 0, 65);
      sunsetGradient.addColorStop(0, 'rgba(255, 123, 84, 0)');
      sunsetGradient.addColorStop(0.5, 'rgba(255, 123, 84, 0.2)');
      sunsetGradient.addColorStop(1, 'rgba(255, 123, 84, 0)');
      bufferCtx.fillStyle = sunsetGradient;
      bufferCtx.fillRect(0, 0, pixelWidth, pixelHeight);

      // Dibujamos la luna con textura y efecto neón
      const moonX = 110;
      const moonY = 8;
      const moonRadius = 4;
      const moonCenter = { x: moonX + moonRadius, y: moonY + moonRadius };

      // Aplicamos el efecto de neón
      bufferCtx.shadowColor = colors.moon;
      bufferCtx.shadowBlur = 10; // Un valor de 10 crea un resplandor más suave y grande

      bufferCtx.fillStyle = colors.moon;
      bufferCtx.beginPath();
      bufferCtx.arc(moonCenter.x, moonCenter.y, moonRadius, 0, 2 * Math.PI);
      bufferCtx.fill();

      // Reiniciamos la sombra para que no afecte a los cráteres ni a otros elementos
      bufferCtx.shadowColor = 'transparent';
      bufferCtx.shadowBlur = 0;

      // Añadimos "cráteres" de pixel art para la textura
      bufferCtx.fillStyle = colors.moonShadow;
      bufferCtx.fillRect(moonCenter.x - 2, moonCenter.y - 1, 1, 1);
      bufferCtx.fillRect(moonCenter.x + 1, moonCenter.y, 1, 1);
      bufferCtx.fillRect(moonCenter.x - 1, moonCenter.y + 2, 1, 1);

      // Dibujamos las estrellas con efecto de desvanecimiento
      stars.forEach(star => {
        star.alpha += star.fadeDirection * star.fadeSpeed;

        if (star.alpha >= 1) {
          star.fadeDirection = -1;
          star.alpha = 1;
        } else if (star.alpha <= 0) {
          star.fadeDirection = 1;
          star.alpha = 0;
        }

        bufferCtx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        bufferCtx.fillRect(star.x, star.y, star.size, star.size);
      });

      // --- CAPA DE EDIFICIOS EN SILUETA ---
      bufferCtx.fillStyle = colors.backgroundBuildings;
      bufferCtx.fillRect(10, 45, 15, 20);
      bufferCtx.fillRect(35, 48, 10, 15);
      bufferCtx.fillRect(50, 40, 20, 25);
      bufferCtx.fillRect(75, 45, 15, 20);
      bufferCtx.fillRect(95, 42, 12, 23);
      bufferCtx.fillRect(115, 47, 15, 18);
      bufferCtx.fillRect(140, 43, 10, 22);
      bufferCtx.fillRect(5, 50, 8, 15);
      bufferCtx.fillRect(20, 42, 12, 23);
      bufferCtx.fillRect(40, 52, 10, 13);
      bufferCtx.fillRect(65, 48, 8, 17);
      bufferCtx.fillRect(85, 40, 10, 25);
      bufferCtx.fillRect(105, 50, 10, 15);
      bufferCtx.fillRect(125, 43, 12, 22);
      bufferCtx.fillRect(150, 48, 10, 17);

      // DIBUJO DE LA TORRE TELEFÓNICA
      bufferCtx.fillStyle = colors.backgroundBuildings;
      bufferCtx.fillRect(23, 40, 5, 2);
      bufferCtx.fillRect(24, 38, 3, 2);
      bufferCtx.fillRect(25, 20, 1, 18);
      bufferCtx.fillRect(26, 20, 1, 18);
      bufferCtx.fillRect(24, 20, 1, 18);
      bufferCtx.fillRect(23, 23, 5, 1);
      bufferCtx.fillRect(22, 26, 7, 1);
      bufferCtx.fillRect(23, 29, 5, 1);
      bufferCtx.fillRect(25, 18, 1, 2);
      bufferCtx.fillRect(24, 18, 3, 1);
      bufferCtx.fillRect(23, 17, 5, 1);

      // --- DIBUJO DE LOS EDIFICIOS DELANTEROS ---
      // Edificio 1
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(0, 50, 20, 25);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(2, 55, 2, 1);
      bufferCtx.fillRect(5, 60, 2, 1);
      // Edificio 2
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(25, 55, 15, 20);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(27, 60, 2, 1);
      bufferCtx.fillRect(30, 65, 2, 1);
      // Edificio 3
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(45, 45, 10, 30);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(47, 50, 1, 2);
      bufferCtx.fillRect(49, 55, 1, 2);
      // Edificio 4
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(60, 55, 30, 20);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(62, 60, 3, 1);
      bufferCtx.fillRect(65, 65, 3, 1);
      // Edificio 5
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(95, 48, 10, 27);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(97, 53, 1, 1);
      bufferCtx.fillRect(100, 58, 1, 1);
      // Edificio 6
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(110, 55, 20, 20);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(112, 60, 2, 2);
      bufferCtx.fillRect(115, 65, 2, 2);
      // Edificio 7
      bufferCtx.fillStyle = colors.buildings;
      bufferCtx.fillRect(135, 52, 25, 23);
      bufferCtx.fillStyle = colors.buildingTexture;
      bufferCtx.fillRect(137, 57, 3, 2);
      bufferCtx.fillRect(140, 62, 3, 2);

      // DIBUJO DE REFLEJOS DE LUZ EN LOS BORDES DE LOS EDIFICIOS DELANTEROS
      bufferCtx.fillStyle = colors.buildingLight;
      bufferCtx.fillRect(0, 50, 20, 1);
      bufferCtx.fillRect(25, 55, 15, 1);
      bufferCtx.fillRect(45, 45, 10, 1);
      bufferCtx.fillRect(60, 55, 30, 1);
      bufferCtx.fillRect(95, 48, 10, 1);
      bufferCtx.fillRect(110, 55, 20, 1);
      bufferCtx.fillRect(135, 52, 25, 1);

      // Ventanas con efecto de difuminado y ahora también con efecto neón
      windows.current.forEach(win => {
        // Lógica de difuminado
        win.alpha += win.fading * 0.01; // Velocidad del difuminado

        // Mantenemos la opacidad en los límites (0 a 1)
        if (win.alpha > 1) {
          win.alpha = 1;
        } else if (win.alpha < 0) {
          win.alpha = 0;
        }

        // Código para el efecto neón:
        // 1. Configuramos la sombra para crear el resplandor
        bufferCtx.shadowColor = colors.windowLight;
        bufferCtx.shadowBlur = 4; // El valor de 4 crea un resplandor visible y suave

        // 2. Dibujamos la ventana con su color y opacidad
        bufferCtx.fillStyle = `rgba(255, 221, 112, ${win.alpha})`;
        bufferCtx.fillRect(win.x, win.y, win.w, win.h);

        // 3. Reiniciamos la sombra para que no afecte a otros elementos
        bufferCtx.shadowColor = 'transparent';
        bufferCtx.shadowBlur = 0;

        // Lógica para cambiar la dirección del difuminado
        win.timer++;
        if (win.timer > win.nextChange) {
          win.fading *= -1; // Invertimos la dirección (se apaga o se enciende)
          win.timer = 0;
          win.nextChange = Math.random() * 1500 + 500; // Nuevo tiempo de espera aleatorio y más largo
        }
      });

      // --- CAPA DE ANTENAS ---
      bufferCtx.fillStyle = colors.railing;
      bufferCtx.fillRect(49, 42, 1, 3);
      bufferCtx.fillRect(48, 41, 3, 1);
      bufferCtx.fillRect(99, 45, 1, 3);
      bufferCtx.fillRect(98, 44, 3, 1);
      bufferCtx.fillRect(75, 52, 1, 3);
      bufferCtx.fillRect(74, 51, 3, 1);

      // Lógica para el parpadeo de los focos rojos, ahora con un tiempo de espera más largo
      lights.current.forEach(light => {
          light.timer++;
          if (light.timer > light.nextChange) {
              light.on = !light.on;
              light.timer = 0;
              // Nuevo tiempo de espera aleatorio y más largo para un parpadeo más lento
              light.nextChange = Math.random() * 800 + 400;
          }
          if (light.on) {
              bufferCtx.fillStyle = colors.antennaLight;
              bufferCtx.fillRect(light.x, light.y, light.w, light.h);
          }
      });

      // --- DIBUJO DEL PUENTE/CARRETERA ---
      bufferCtx.fillStyle = colors.road;
      bufferCtx.beginPath();
      bufferCtx.moveTo(0, pixelHeight);
      bufferCtx.lineTo(pixelWidth, pixelHeight);
      bufferCtx.lineTo(pixelWidth, 75);
      bufferCtx.lineTo(0, 75);
      bufferCtx.closePath();
      bufferCtx.fill();

      // Dibujamos las líneas de la carretera
      bufferCtx.fillStyle = colors.roadLines;
      for (let i = 0; i < pixelWidth; i += 10) {
        bufferCtx.fillRect(i, pixelHeight - 5, 5, 1);
      }

      // Dibujamos las barandillas del puente
      bufferCtx.fillStyle = colors.railing;
      const railingHeight = 5;
      bufferCtx.fillRect(0, 70, pixelWidth, 1);
      bufferCtx.fillRect(0, pixelHeight - railingHeight, pixelWidth, 1);

      // Dibujamos postes en la barandilla
      for(let i = 0; i < pixelWidth; i += 8) {
        bufferCtx.fillRect(i, 65, 1, railingHeight + 5);
      }

      // Dibujamos un poste de luz simple
      bufferCtx.fillStyle = colors.railing;
      bufferCtx.fillRect(125, 70, 2, 20);
      bufferCtx.fillRect(125, 68, 5, 2);

      // Efecto de niebla/bruma en el fondo
      const fogGradient = bufferCtx.createLinearGradient(0, pixelHeight, 0, 45);
      fogGradient.addColorStop(0, colors.skyGradientBottom);
      fogGradient.addColorStop(1, 'rgba(63, 53, 107, 0)');
      bufferCtx.fillStyle = fogGradient;
      bufferCtx.fillRect(0, 45, pixelWidth, pixelHeight - 45);

      // Escalar y dibujar en el canvas principal
      mainCtx.drawImage(bufferCanvas, 0, 0, mainCanvas.width, mainCanvas.height);

      requestAnimationFrame(animate);
    };

    // Iniciar la animación
    const animationFrameId = requestAnimationFrame(animate);

    // Función de limpieza
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="min-h-screen w-full bg-zinc-900 flex flex-col items-center justify-center font-['Press_Start_2P'] p-4">
      <canvas ref={canvasRef} className="image-rendering:pixelated w-full h-full absolute top-0 left-0"></canvas>
      <button
          onClick={onBack}
          className="relative mt-auto mb-10 px-4 py-2 rounded-xl bg-yellow-400 text-black border-4 border-yellow-500 transition-transform hover:scale-105"
        >
          Volver a Inicio
      </button>
    </div>
  );
};

export default Reina;
