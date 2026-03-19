# Juego del Gato con IA

Una implementación moderna y visualmente impresionante del clásico juego Tres en Raya, con un oponente de IA invencible impulsado por el algoritmo Minimax. El juego está construido con HTML, CSS y JavaScript puro, presentando un hermoso fondo degradado animado e interacciones fluidas.

![alt text](image.png)
## 🎮 Características

- **IA Invencible**: El ordenador utiliza el algoritmo Minimax para realizar movimientos óptimos, ofreciendo una experiencia desafiante
- **Interfaz Hermosa**: Fondo degradado animado con efectos de partículas flotantes
- **Animaciones Suaves**: Animaciones de carga de página y efectos hover
- **Diseño Responsivo**: Interfaz limpia y centrada que funciona en varios tamaños de pantalla
- **Retroalimentación en Tiempo Real**: Mensajes claros indicando el estado del turno y resultados del juego
- **Función de Reinicio**: Reinicia fácilmente el juego en cualquier momento

## 🚀 Tecnologías Utilizadas

- HTML5
- CSS3 (con características modernas como CSS Grid, animaciones y filtros de fondo)
- JavaScript Vanilla (ES6+)
- Algoritmo Minimax para la toma de decisiones de la IA

## 📋 Requisitos Previos

¡No se requiere instalación! El juego funciona en cualquier navegador web moderno. Simplemente abre el archivo HTML en tu navegador para comenzar a jugar.

## 🔧 Instalación y Configuración

1. Clona el repositorio:
```bash
git clone https://github.com/tuusuario/tres-en-raya-minimax.git
```

2. Navega al directorio del proyecto:
```bash
cd tres-en-raya-minimax
```

3. Asegura la siguiente estructura de archivos:
```
tres-en-raya-minimax/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── minMax.js
└── README.md
```

4. Abre `index.html` en tu navegador web

## 🎯 Cómo Jugar

1. El juego comienza con tu turno (juegas como **O** - círculo)
2. Haz clic en cualquier casilla vacía para colocar tu marca
3. El ordenador (jugando como **X**) responderá automáticamente
4. El juego continúa hasta que alguien gane o haya empate
5. Usa el botón "Reiniciar" para comenzar una nueva partida

## 🧠 Cómo Funciona la IA

La IA del ordenador utiliza el algoritmo Minimax para evaluar todos los movimientos posibles y elegir el óptimo:

- **MAX (Ordenador - X)**: Busca maximizar su puntuación (intenta ganar)
- **MIN (Usuario - O)**: Busca minimizar la puntuación del oponente (intenta bloquear)
- El algoritmo explora recursivamente todas las jugadas posibles hasta llegar a estados terminales (victoria, derrota o empate)
- Asigna valores: +1 para victoria de MAX, -1 para victoria de MIN, 0 para empate
- Elige el movimiento que lleva al mejor resultado posible


## 📁 Estructura del Código

### HTML (`index.html`)
- Estructura principal del juego
- Contenedor del tablero
- Área de mensajes
- Botón de reinicio

### CSS (`css/style.css`)
- Estilos visuales y animaciones
- Diseño responsivo
- Efectos de fondo y partículas

### JavaScript (`js/minMax.js`)
- Lógica del juego
- Implementación del algoritmo Minimax
- Manejo de eventos
- Renderizado del tablero

## 🔍 Funciones Principales

- `renderizar()`: Actualiza la visualización del tablero
- `jugadaHumano()`: Maneja los movimientos del jugador
- `jugadaOrdenador()`: Ejecuta el movimiento de la IA
- `minmax()`: Implementación del algoritmo Minimax
- `ganador()`: Verifica si hay un ganador
- `gameOver()`: Determina si el juego ha terminado
- `reiniciar()`: Reinicia el juego

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes sugerencias para mejorar el juego o añadir nuevas características:

1. Haz un Fork del proyecto
2. Crea tu rama de características (`git checkout -b feature/NuevaCaracteristica`)
3. Haz commit de tus cambios (`git commit -m 'Añadir nueva característica'`)
4. Haz Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más información.

## 🙏 Agradecimientos

- Inspirado en el algoritmo Minimax y su aplicación en juegos de tablero
- Efectos visuales inspirados en diseños modernos de UI/UX

## 📧 Contacto

#### Email:
- ciriacoral1567@gmail.com
---
