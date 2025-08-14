import React, { useRef, useEffect, useState } from 'react';
import Reina from './diseños/Reina'; // Importación corregida

// El componente principal que dibuja el paisaje pixel art
const App = () => {
  // Estado para controlar la vista: 'home' o 'reina'
  const [view, setView] = useState('home');
  
  // Referencia al elemento canvas
  const canvasRef = useRef(null);

  useEffect(() => {
    // Si la vista no es 'home', no inicializamos el canvas
    if (view !== 'home') return;

    const mainCanvas = canvasRef.current;
    const mainCtx = mainCanvas.getContext('2d');
    
    // Establecemos una baja resolución virtual para el pixel art
    const pixelWidth = 80;
    const pixelHeight = 40;
    const scale = 5;

    // El canvas principal será más grande, escalando la resolución de píxeles
    mainCanvas.width = pixelWidth * scale;
    mainCanvas.height = pixelHeight * scale;

    // Creamos un canvas secundario (off-screen) para dibujar en baja resolución
    const bufferCanvas = document.createElement('canvas');
    bufferCanvas.width = pixelWidth;
    bufferCanvas.height = pixelHeight;
    const bufferCtx = bufferCanvas.getContext('2d');

    // Mantenemos la interpolación de imágenes para un efecto nítido de píxeles
    mainCtx.imageSmoothingEnabled = false;
    bufferCtx.imageSmoothingEnabled = false;

    // Colores para el paisaje
    const colors = {
      sky: '#87CEEB',
      grass: '#4CAF50',
      windmillTower: '#A9A9A9',
      windmillBlades: '#FFFFFF'
    };

    // Objeto para manejar los generadores eólicos
    const windmills = [
      { x: 60, y: 16, bladeAngle: 0, size: 1.2 }, // Generador más grande y cercano
      { x: 30, y: 20, bladeAngle: 0.5, size: 0.8 } // Generador más pequeño y lejano
    ];

    // Velocidad de rotación de las aspas
    const bladeSpeed = 0.05;

    // Función para dibujar un generador eólico en la cuadrícula de píxeles
    const drawWindmill = (windmill) => {
      const towerWidth = Math.round(1 * windmill.size);
      const towerHeight = Math.round(10 * windmill.size);
      
      bufferCtx.fillStyle = colors.windmillTower;
      bufferCtx.fillRect(windmill.x, windmill.y, towerWidth, towerHeight);

      bufferCtx.save();
      bufferCtx.translate(windmill.x + towerWidth / 2, windmill.y);
      
      windmill.bladeAngle += bladeSpeed;
      bufferCtx.rotate(windmill.bladeAngle);

      bufferCtx.fillStyle = colors.windmillBlades;
      const bladeLength = Math.round(7 * windmill.size);
      const bladeWidth = Math.round(1 * windmill.size);

      for (let i = 0; i < 3; i++) {
        bufferCtx.save();
        bufferCtx.rotate((2 * Math.PI / 3) * i);
        
        bufferCtx.fillRect(0, -bladeWidth / 2, bladeLength, bladeWidth);

        bufferCtx.restore();
      }
      
      bufferCtx.restore();
    };

    // Bucle principal de animación
    const animate = () => {
      // Limpiar el canvas secundario
      bufferCtx.clearRect(0, 0, pixelWidth, pixelHeight);
      
      // Dibujar el cielo azul en el canvas secundario
      bufferCtx.fillStyle = colors.sky;
      bufferCtx.fillRect(0, 0, pixelWidth, pixelHeight);

      // Dibujar el césped verde en el canvas secundario
      const horizon = Math.round(pixelHeight / 2);
      bufferCtx.fillStyle = colors.grass;
      bufferCtx.fillRect(0, horizon, pixelWidth, pixelHeight - horizon);

      // Dibujar los generadores eólicos en el canvas secundario
      windmills.forEach(drawWindmill);

      // Escalar y dibujar el canvas secundario en el canvas principal
      mainCtx.drawImage(bufferCanvas, 0, 0, mainCanvas.width, mainCanvas.height);

      // Solicitar el siguiente frame para el bucle de animación
      requestAnimationFrame(animate);
    };
    
    // Iniciar la animación
    const animationFrameId = requestAnimationFrame(animate);

    // Función de limpieza para detener la animación
    return () => cancelAnimationFrame(animationFrameId);
  }, [view]); // El efecto se ejecuta cuando la vista cambia

  // Renderizado condicional
  if (view === 'reina') {
    return <Reina onBack={() => setView('home')} />;
  }

  // Si la vista es 'home', mostramos el diseño principal
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col items-center justify-center font-['Press_Start_2P'] p-4">
      <div className="bg-zinc-800 p-8 rounded-2xl shadow-xl border-4 border-zinc-700 max-w-sm w-full text-center">
        {/* Contenedor del canvas con estilo de pixel art */}
        <div className="border-4 border-white shadow-inner bg-black overflow-hidden relative">
          <canvas ref={canvasRef} className="image-rendering:pixelated w-full h-auto"></canvas>
        </div>
        <button
          onClick={() => setView('reina')}
          className="mt-6 px-4 py-2 rounded-xl bg-blue-500 text-white border-4 border-blue-600 transition-transform hover:scale-105"
        >
          Siguiente diseño
        </button>
      </div>
    </div>
  );
};

export default App;
