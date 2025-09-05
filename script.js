document.addEventListener("DOMContentLoaded", function () {
  const garden = document.querySelector(".garden");
  const flowerBed = document.querySelector(".flower-bed");

  // Create flowers with different colors
  for (let i = 0; i < 25; i++) {
    createFlower(flowerBed);
  }

  // Create many butterflies
  for (let i = 0; i < 25; i++) {
    createButterfly(garden);
  }

  // Add wind effect to trees and flowers
  addWindEffect();

  function createFlower(container) {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.classList.add("wind-effect");

    // Random flower position
    const leftPos = Math.random() * 100;
    const bottomPos = Math.random() * 15;
    flower.style.left = `${leftPos}%`;
    flower.style.bottom = `${bottomPos}%`;

    // Flower dimensions
    const flowerSize = 40 + Math.random() * 45;

    // Create flower head
    const head = document.createElement("div");
    head.className = "flower-head";
    head.style.width = `${flowerSize}px`;
    head.style.height = `${flowerSize}px`;
    head.style.bottom = `0`;
    head.style.left = "50%";
    head.style.transform = "translateX(-50%)";

    // Create colorful flower
    const colors = [
      "#ff4081",
      "#e91e63",
      "#9c27b0",
      "#673ab7",
      "#3f51b5",
      "#2196f3",
      "#03a9f4",
      "#00bcd4",
      "#009688",
      "#4caf50",
      "#8bc34a",
      "#cddc39",
      "#ffeb3b",
      "#ffc107",
      "#ff9800",
      "#ff5722",
      "#795548",
      "#9e9e9e",
      "#607d8b",
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];

    createBeautifulFlower(head, flowerSize, color);

    // Add sparkle effect to some flowers
    if (Math.random() > 0.7) {
      const sparkleCount = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.style.width = `${5 + Math.random() * 5}px`;
        sparkle.style.height = sparkle.style.width;
        sparkle.style.top = `${Math.random() * -15}px`;
        sparkle.style.left = `${20 + Math.random() * 60}%`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        head.appendChild(sparkle);
      }
    }

    flower.appendChild(head);
    container.appendChild(flower);
  }

  function createBeautifulFlower(head, size, color) {
    // Create flower center with gradient
    const center = document.createElement("div");
    center.className = "flower-center";
    center.style.width = `${size / 3}px`;
    center.style.height = `${size / 3}px`;
    center.style.top = "50%";
    center.style.left = "50%";
    center.style.transform = "translate(-50%, -50%)";
    center.style.background = `radial-gradient(circle, ${shadeColor(
      color,
      30
    )}, ${shadeColor(color, -30)})`;
    center.style.boxShadow = `0 0 15px ${shadeColor(color, -20)}`;
    head.appendChild(center);

    // Create multiple layers of petals for a fuller flower
    const layers = 3;
    for (let l = layers; l > 0; l--) {
      const layerSize = size * (l / layers);
      const petalCount = 8 + l * 2;
      const petalSize = layerSize / 2.5;

      for (let i = 0; i < petalCount; i++) {
        const angle = i * (360 / petalCount) * (Math.PI / 180);
        const offset = (layers - l) * 8;
        const x = Math.cos(angle) * (layerSize / 2.8 - offset);
        const y = Math.sin(angle) * (layerSize / 2.8 - offset);

        const petal = document.createElement("div");
        petal.className = "flower-petal";
        petal.style.width = `${petalSize}px`;
        petal.style.height = `${petalSize}px`;
        petal.style.top = `calc(50% + ${y}px)`;
        petal.style.left = `calc(50% + ${x}px)`;
        petal.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;

        // Create gradient effect for petals
        petal.style.background = `radial-gradient(circle, ${shadeColor(
          color,
          20
        )} 30%, ${shadeColor(color, -10)} 70%)`;

        petal.style.borderRadius = "50% 50% 50% 0";
        petal.style.zIndex = `${l}`;
        petal.style.animationDelay = `${i * 0.1 + l * 0.2}s`;
        petal.style.boxShadow = `0 3px 12px rgba(0, 0, 0, 0.2), inset 0 0 10px ${shadeColor(
          color,
          30
        )}`;
        head.appendChild(petal);
      }
    }

    // Add inner small petals for more detail
    const innerPetalCount = 6;
    for (let i = 0; i < innerPetalCount; i++) {
      const angle = i * (360 / innerPetalCount) * (Math.PI / 180);
      const x = Math.cos(angle) * (size / 6);
      const y = Math.sin(angle) * (size / 6);

      const petal = document.createElement("div");
      petal.className = "flower-petal";
      petal.style.width = `${size / 5}px`;
      petal.style.height = `${size / 5}px`;
      petal.style.top = `calc(50% + ${y}px)`;
      petal.style.left = `calc(50% + ${x}px)`;
      petal.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;
      petal.style.backgroundColor = shadeColor(color, 40);
      petal.style.borderRadius = "50%";
      petal.style.zIndex = "4";
      petal.style.animationDelay = `${i * 0.15}s`;
      petal.style.boxShadow = `0 2px 8px rgba(0, 0, 0, 0.2)`;
      head.appendChild(petal);
    }
  }

  function addWindEffect() {
    // Add wind effect to trees
    const trees = document.querySelectorAll(".tree");
    trees.forEach((tree) => {
      tree.classList.add("wind-effect");
    });

    // Add wind effect to clouds
    const clouds = document.querySelectorAll(".cloud");
    clouds.forEach((cloud) => {
      cloud.style.animation = `windEffect ${
        15 + Math.random() * 10
      }s infinite ease-in-out`;
      cloud.style.animationDelay = `${Math.random() * 5}s`;
    });
  }

  function shadeColor(color, percent) {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = parseInt((R * (100 + percent)) / 100);
    G = parseInt((G * (100 + percent)) / 100);
    B = parseInt((B * (100 + percent)) / 100);

    R = R < 255 ? R : 255;
    G = G < 255 ? G : 255;
    B = B < 255 ? B : 255;

    R = R < 0 ? 0 : R;
    G = G < 0 ? 0 : G;
    B = B < 0 ? 0 : B;

    const RR = R.toString(16).padStart(2, "0");
    const GG = G.toString(16).padStart(2, "0");
    const BB = B.toString(16).padStart(2, "0");

    return "#" + RR + GG + BB;
  }

  function createButterfly(container) {
    const butterflyContainer = document.createElement("div");
    butterflyContainer.classList.add("butterfly-container");

    // Random starting position
    const startX = Math.random() * window.innerWidth;
    const startY = 100 + Math.random() * (window.innerHeight - 200);

    butterflyContainer.style.left = `${startX}px`;
    butterflyContainer.style.top = `${startY}px`;

    const butterflyType = Math.floor(Math.random() * 5);
    butterflyContainer.innerHTML = generateButterflySVG(butterflyType);

    container.appendChild(butterflyContainer);
    animateButterfly(butterflyContainer);
  }

  function generateButterflySVG(type) {
    const butterflies = [
      `<svg class="butterfly" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="monarchGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FF9800" />
                  <stop offset="50%" stop-color="#FF5722" />
                  <stop offset="100%" stop-color="#E65100" />
                </linearGradient>
                <linearGradient id="monarchGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#E65100" />
                  <stop offset="50%" stop-color="#FF5722" />
                  <stop offset="100%" stop-color="#FF9800" />
                </linearGradient>
              </defs>
              <g class="wing-group">
                <!-- Left wing -->
                <path d="M30,30 Q15,15 15,50 Q20,65 35,70 Q45,65 45,40 Q40,30 30,30" fill="url(#monarchGradient1)" stroke="#000" stroke-width="0.5"/>
                <path d="M25,40 Q20,35 18,50 Q22,58 28,62 Q32,60 35,58" fill="none" stroke="#000" stroke-width="0.5"/>
                <circle cx="32" cy="45" r="2" fill="white" stroke="#000" stroke-width="0.3"/>
                <circle cx="32" cy="45" r="1" fill="black"/>
                
                <!-- Right wing -->
                <path d="M70,30 Q85,15 85,50 Q80,65 65,70 Q55,65 55,40 Q60,30 70,30" fill="url(#monarchGradient2)" stroke="#000" stroke-width="0.5"/>
                <path d="M75,40 Q80,35 82,50 Q78,58 72,62 Q68,60 65,58" fill="none" stroke="#000" stroke-width="0.5"/>
                <circle cx="68" cy="45" r="2" fill="white" stroke="#000" stroke-width="0.3"/>
                <circle cx="68" cy="45" r="1" fill="black"/>
                
                <!-- Body -->
                <ellipse cx="50" cy="55" rx="5" ry="8" fill="#333" stroke="#000" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="2" fill="#222"/>
                
                <!-- Antennae -->
                <path d="M48,40 Q45,30 42,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <path d="M52,40 Q55,30 58,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <circle cx="42" cy="25" r="1.5" fill="#333"/>
                <circle cx="58" cy="25" r="1.5" fill="#333"/>
              </g>
            </svg>`,

      // Blue Morpho - extremely realistic
      `<svg class="butterfly" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="blueGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#0D47A1" />
                  <stop offset="50%" stop-color="#1565C0" />
                  <stop offset="100%" stop-color="#42A5F5" />
                </linearGradient>
                <linearGradient id="blueGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#42A5F5" />
                  <stop offset="50%" stop-color="#1565C0" />
                  <stop offset="100%" stop-color="#0D47A1" />
                </linearGradient>
              </defs>
              <g class="wing-group">
                <!-- Left wing -->
                <path d="M30,30 Q15,15 15,50 Q20,65 35,70 Q45,65 45,40 Q40,30 30,30" fill="url(#blueGradient1)" stroke="#000" stroke-width="0.3" stroke-opacity="0.5"/>
                
                <!-- Right wing -->
                <path d="M70,30 Q85,15 85,50 Q80,65 65,70 Q55,65 55,40 Q60,30 70,30" fill="url(#blueGradient2)" stroke="#000" stroke-width="0.3" stroke-opacity="0.5"/>
                
                <!-- Body -->
                <ellipse cx="50" cy="55" rx="5" ry="8" fill="#1A237E" stroke="#000" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="2" fill="#111"/>
                
                <!-- Antennae -->
                <path d="M48,40 Q45,30 42,25" stroke="#1A237E" stroke-width="0.7" fill="none"/>
                <path d="M52,40 Q55,30 58,25" stroke="#1A237E" stroke-width="0.7" fill="none"/>
                <circle cx="42" cy="25" r="1.5" fill="#1A237E"/>
                <circle cx="58" cy="25" r="1.5" fill="#1A237E"/>
                
                <!-- White spots -->
                <circle cx="32" cy="45" r="2" fill="white" opacity="0.7"/>
                <circle cx="68" cy="45" r="2" fill="white" opacity="0.7"/>
              </g>
            </svg>`,

      // Tiger Swallowtail - extremely realistic
      `<svg class="butterfly" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="yellowGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FFEB3B" />
                  <stop offset="50%" stop-color="#FFC107" />
                  <stop offset="100%" stop-color="#FF9800" />
                </linearGradient>
                <linearGradient id="yellowGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FF9800" />
                  <stop offset="50%" stop-color="#FFC107" />
                  <stop offset="100%" stop-color="#FFEB3B" />
                </linearGradient>
              </defs>
              <g class="wing-group">
                <!-- Left wing with tail -->
                <path d="M30,30 Q15,15 15,50 Q18,65 30,70 Q40,65 45,50 Q40,30 30,30 Z" fill="url(#yellowGradient1)" stroke="#000" stroke-width="0.5"/>
                <path d="M25,60 Q20,70 15,75" stroke="#7B1FA2" stroke-width="1.5" fill="none"/>
                
                <!-- Right wing with tail -->
                <path d="M70,30 Q85,15 85,50 Q82,65 70,70 Q60,65 55,50 Q60,30 70,30 Z" fill="url(#yellowGradient2)" stroke="#000" stroke-width="0.5"/>
                <path d="M75,60 Q80,70 85,75" stroke="#7B1FA2" stroke-width="1.5" fill="none"/>
                
                <!-- Black stripes -->
                <path d="M30,35 Q25,40 30,45 Q35,50 30,55 Q25,60 30,65" stroke="#000" stroke-width="1" fill="none"/>
                <path d="M70,35 Q75,40 70,45 Q65,50 70,55 Q75,60 70,65" stroke="#000" stroke-width="1" fill="none"/>
                
                <!-- Body -->
                <ellipse cx="50" cy="55" rx="5" ry="8" fill="#333" stroke="#000" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="2" fill="#222"/>
                
                <!-- Antennae -->
                <path d="M48,40 Q45,30 42,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <path d="M52,40 Q55,30 58,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <circle cx="42" cy="25" r="1.5" fill="#333"/>
                <circle cx="58" cy="25" r="1.5" fill="#333"/>
              </g>
            </svg>`,

      // Painted Lady - extremely realistic
      `<svg class="butterfly" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="orangeGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FF5722" />
                  <stop offset="50%" stop-color="#FF9800" />
                  <stop offset="100%" stop-color="#FFC107" />
                </linearGradient>
                <linearGradient id="orangeGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FFC107" />
                  <stop offset="50%" stop-color="#FF9800" />
                  <stop offset="100%" stop-color="#FF5722" />
                </linearGradient>
              </defs>
              <g class="wing-group">
                <!-- Left wing -->
                <path d="M30,30 Q15,15 15,50 Q20,65 35,70 Q45,65 45,40 Q40,30 30,30" fill="url(#orangeGradient1)" stroke="#000" stroke-width="0.5"/>
                
                <!-- Right wing -->
                <path d="M70,30 Q85,15 85,50 Q80,65 65,70 Q55,65 55,40 Q60,30 70,30" fill="url(#orangeGradient2)" stroke="#000" stroke-width="0.5"/>
                
                <!-- White spots -->
                <circle cx="35" cy="40" r="3" fill="white"/>
                <circle cx="65" cy="40" r="3" fill="white"/>
                <circle cx="40" cy="50" r="2" fill="white"/>
                <circle cx="60" cy="50" r="2" fill="white"/>
                
                <!-- Body -->
                <ellipse cx="50" cy="55" rx="5" ry="8" fill="#333" stroke="#000" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="2" fill="#222"/>
                
                <!-- Antennae -->
                <path d="M48,40 Q45,30 42,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <path d="M52,40 Q55,30 58,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <circle cx="42" cy="25" r="1.5" fill="#333"/>
                <circle cx="58" cy="25" r="1.5" fill="#333"/>
              </g>
            </svg>`,

      // Black Swallowtail - extremely realistic
      `<svg class="butterfly" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="blackGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#212121" />
                  <stop offset="50%" stop-color="#424242" />
                  <stop offset="100%" stop-color="#616161" />
                </linearGradient>
                <linearGradient id="blackGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#616161" />
                  <stop offset="50%" stop-color="#424242" />
                  <stop offset="100%" stop-color="#212121" />
                </linearGradient>
              </defs>
              <g class="wing-group">
                <!-- Left wing with tail -->
                <path d="M30,30 Q15,15 15,50 Q18,65 30,70 Q40,65 45,50 Q40,30 30,30 Z" fill="url(#blackGradient1)" stroke="#000" stroke-width="0.5"/>
                <path d="M25,60 Q20,70 15,75" stroke="#FFEB3B" stroke-width="1.5" fill="none"/>
                
                <!-- Right wing with tail -->
                <path d="M70,30 Q85,15 85,50 Q82,65 70,70 Q60,65 55,50 Q60,30 70,30 Z" fill="url(#blackGradient2)" stroke="#000" stroke-width="0.5"/>
                <path d="M75,60 Q80,70 85,75" stroke="#FFEB3B" stroke-width="1.5" fill="none"/>
                
                <!-- Blue details -->
                <circle cx="35" cy="45" r="2" fill="#3F51B5"/>
                <circle cx="65" cy="45" r="2" fill="#3F51B5"/>
                
                <!-- Yellow spots -->
                <circle cx="40" cy="55" r="1.5" fill="#FFEB3B"/>
                <circle cx="60" cy="55" r="1.5" fill="#FFEB3B"/>
                
                <!-- Body -->
                <ellipse cx="50" cy="55" rx="5" ry="8" fill="#333" stroke="#000" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="2" fill="#222"/>
                
                <!-- Antennae -->
                <path d="M48,40 Q45,30 42,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <path d="M52,40 Q55,30 58,25" stroke="#333" stroke-width="0.7" fill="none"/>
                <circle cx="42" cy="25" r="1.5" fill="#333"/>
                <circle cx="58" cy="25" r="1.5" fill="#333"/>
              </g>
            </svg>`,
    ];

    return butterflies[type];
  }

  function animateButterfly(butterfly) {
    // Random flight duration
    const duration = 4 + Math.random() * 8;

    // Create a more natural, erratic flight path
    const keyframes = [
      {
        transform: `translate(0, 0) rotate(0deg)`,
        easing: "ease-in-out",
      },
      {
        transform: `translate(${30 + Math.random() * 80}px, ${
          -20 - Math.random() * 60
        }px) rotate(${5 + Math.random() * 15}deg)`,
        easing: "ease-in",
      },
      {
        transform: `translate(${60 + Math.random() * 120}px, ${
          Math.random() * 40
        }px) rotate(${-10 - Math.random() * 20}deg)`,
        easing: "ease-out",
      },
      {
        transform: `translate(${90 + Math.random() * 180}px, ${
          -40 - Math.random() * 80
        }px) rotate(${15 + Math.random() * 25}deg)`,
        easing: "ease-in",
      },
      {
        transform: `translate(${120 + Math.random() * 240}px, ${
          Math.random() * 60
        }px) rotate(${-20 - Math.random() * 30}deg)`,
        easing: "ease-out",
      },
    ];

    // Apply the animation
    const animation = butterfly.animate(keyframes, {
      duration: duration * 1000,
      iterations: Infinity,
      direction: "alternate",
    });

    // Random wing speed for each butterfly
    const wingGroup = butterfly.querySelector(".wing-group");
    const wingSpeed = 0.1 + Math.random() * 0.15;
    wingGroup.style.animation = `flapWings ${wingSpeed}s infinite ease-in-out`;

    // Add subtle bobbing flight motion
    butterfly.style.animation = `butterflyFlight ${
      1 + Math.random() * 2
    }s infinite ease-in-out`;

    // Add subtle glow effect to some butterflies
    if (Math.random() > 0.7) {
      butterfly.style.animation = `butterflyFlight ${
        1 + Math.random() * 2
      }s infinite ease-in-out, gentleGlow 3s infinite ease-in-out`;
    }

    // Make some butterflies occasionally change direction
    if (Math.random() > 0.7) {
      setInterval(() => {
        animation.reverse();
      }, 5000 + Math.random() * 10000);
    }
  }
});
