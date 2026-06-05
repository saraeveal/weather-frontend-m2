// Espera a que el HTML esté cargado antes de ejecutar cualquier lógica
document.addEventListener("DOMContentLoaded", () => {
  // Este objeto guarda toda la información principal de cada ciudad.
  // Se usa tanto para dibujar las cards del index como para llenar el detalle.
  const ciudades = {
    paleta: {
      nombre: "Pueblo Paleta",
      temp: 24,
      estado: "Soleado",
      icono: "☀️",
      humedad: 55,
      viento: 10,
      tendencia: "soleado"
    },
    verde: {
      nombre: "Ciudad Verde",
      temp: 22,
      estado: "Fresco con brisa",
      icono: "🌬️",
      humedad: 60,
      viento: 14,
      tendencia: "ventoso"
    },
    plateada: {
      nombre: "Ciudad Plateada",
      temp: 19,
      estado: "Parcialmente nublado",
      icono: "⛅",
      humedad: 48,
      viento: 12,
      tendencia: "nublado"
    },
    celeste: {
      nombre: "Ciudad Celeste",
      temp: 23,
      estado: "Húmedo y despejado",
      icono: "💧",
      humedad: 70,
      viento: 9,
      tendencia: "humedo"
    },
    carmin: {
      nombre: "Ciudad Carmín",
      temp: 27,
      estado: "Soleado costero",
      icono: "🌞",
      humedad: 68,
      viento: 18,
      tendencia: "soleado"
    },
    lavanda: {
      nombre: "Pueblo Lavanda",
      temp: 18,
      estado: "Neblina ligera",
      icono: "🌫️",
      humedad: 74,
      viento: 7,
      tendencia: "neblina"
    },
    azulona: {
      nombre: "Ciudad Azulona",
      temp: 21,
      estado: "Templado nublado",
      icono: "☁️",
      humedad: 58,
      viento: 11,
      tendencia: "nublado"
    },
    fucsia: {
      nombre: "Ciudad Fucsia",
      temp: 26,
      estado: "Cálido húmedo",
      icono: "🌦️",
      humedad: 76,
      viento: 13,
      tendencia: "lluvia"
    },
    azafran: {
      nombre: "Ciudad Azafrán",
      temp: 25,
      estado: "Soleado urbano",
      icono: "🌤️",
      humedad: 50,
      viento: 15,
      tendencia: "variable"
    },
    canela: {
      nombre: "Isla Canela",
      temp: 29,
      estado: "Caluroso volcánico",
      icono: "🌋",
      humedad: 45,
      viento: 20,
      tendencia: "calor"
    }
  };

  // Cada tendencia tiene varios climas posibles.
  // Cada clima incluye:
  // - estado: texto que se mostrará
  // - icono: emoji que representa ese estado
  // - variacion: cuánto puede cambiar la temperatura
  const perfilesPronostico = {
    soleado: [
      { estado: "Soleado", icono: "☀️", variacion: [1, 2, 3] },
      { estado: "Despejado", icono: "🌞", variacion: [0, 1, 2] },
      { estado: "Poco nuboso", icono: "🌤️", variacion: [-1, 0, 1] }
    ],
    ventoso: [
      { estado: "Fresco con brisa", icono: "🍃", variacion: [-1, 0, 1] },
      { estado: "Ventoso", icono: "🌬️", variacion: [-2, -1, 0] },
      { estado: "Nubes y viento", icono: "☁️", variacion: [-3, -2, -1] }
    ],
    nublado: [
      { estado: "Parcialmente nublado", icono: "⛅", variacion: [-2, -1, 0] },
      { estado: "Nublado", icono: "☁️", variacion: [-3, -2, -1] },
      { estado: "Cubierto", icono: "🌥️", variacion: [-1, 0, 1] }
    ],
    humedo: [
      { estado: "Húmedo y despejado", icono: "💧", variacion: [-1, 0, 1] },
      { estado: "Nublado húmedo", icono: "🌫️", variacion: [-1, 0, 1] },
      { estado: "Bruma ligera", icono: "⛅", variacion: [-1, 0] }
    ],
    neblina: [
      { estado: "Neblina ligera", icono: "🌫️", variacion: [-2, -1, 0] },
      { estado: "Bruma", icono: "🌁", variacion: [-2, -1, 0] },
      { estado: "Mañana gris", icono: "☁️", variacion: [-2, -1] }
    ],
    lluvia: [
      { estado: "Lluvia ligera", icono: "🌦️", variacion: [-2, -1, 0, 1] },
      { estado: "Chubascos", icono: "🌧️", variacion: [-2, -1, 0] },
      { estado: "Cielo inestable", icono: "☔", variacion: [-1, 0, 1] }
    ],
    variable: [
      { estado: "Soleado", icono: "☀️", variacion: [-2, -1, 0, 1, 2] },
      { estado: "Parcialmente nublado", icono: "⛅", variacion: [-2, -1, 0, 1] },
      { estado: "Ventoso", icono: "🌬️", variacion: [-1, 0, 1] },
      { estado: "Nublado", icono: "☁️", variacion: [-2, -1, 0] }
    ],
    calor: [
      { estado: "Caluroso", icono: "🌋", variacion: [0, 1, 2, 3] },
      { estado: "Muy cálido", icono: "☀️", variacion: [1, 2, 3] },
      { estado: "Soleado extremo", icono: "🔥", variacion: [3, 4, 5] }
    ]
  };

  // esta variable recibe un array y devuelve un elemento aleatorio de ese array.
  const elegirAleatorio = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Busca el contenedor donde van las cards del home/index
  const cardsContainer = document.getElementById("cards-container");
  // Si existe, significa que estamos en index.html
  if (cardsContainer) {
    let html = "";
    // Recorre cada ciudad del objeto "ciudades"
    for (const [id, ciudad] of Object.entries(ciudades)) {
      // Crea el HTML de una card por cada ciudad
      html += `
        <article class="col-12 col-sm-6 col-lg-4 col-xl-3">
          <div class="card h-100 shadow-sm ciudad-card">
            <div class="card-body text-center d-flex flex-column">
              <div class="display-4 mb-2">${ciudad.icono}</div>
              <h2 class="h5 card-title">${ciudad.nombre}</h2>
              <p class="fs-4 fw-bold mb-1">${ciudad.temp}°C</p>
              <p class="text-muted mb-3">${ciudad.estado}</p>
              <a href="detalle.html?ciudad=${id}" class="btn btn-outline-info mt-auto">Ver detalle</a>
            </div>
          </div>
        </article>
      `;
    }
    // Inserta todas las cards en el contenedor del index
    cardsContainer.innerHTML = html;
  }


  // Busca el título del archivo detalle.
  // Si no existe, significa que no estamos en detalle.html, así que se detiene.
  const tituloCiudad = document.getElementById("titulo-ciudad");
  if (!tituloCiudad) return;

  // Lee el parámetro de la URL, por ejemplo: detalle.html?ciudad=plateada
  const params = new URLSearchParams(window.location.search);
  const ciudadId = params.get("ciudad");

  // Busca la ciudad elegida; si no hay parámetro o no existe, usa Pueblo Paleta
  const ciudad = ciudades[ciudadId] || ciudades.paleta;

  // Toma el perfil de clima según la tendencia de esa ciudad
  const perfil = perfilesPronostico[ciudad.tendencia] || perfilesPronostico.variable;

  // Busca todos los elementos del detalle donde se escribirá la info
  const iconoCiudad = document.getElementById("icono-ciudad");
  const temperaturaCiudad = document.getElementById("temperatura-ciudad");
  const estadoCiudad = document.getElementById("estado-ciudad");
  const nombreCiudad = document.getElementById("nombre-ciudad");
  const humedadCiudad = document.getElementById("humedad-ciudad");
  const vientoCiudad = document.getElementById("viento-ciudad");
  const estadoDetalle = document.getElementById("estado-detalle");
  const pronosticoSemanal = document.getElementById("pronostico-semanal");

  // Verifica que todos los elementos existan antes de escribir contenido
  if (
    iconoCiudad &&
    temperaturaCiudad &&
    estadoCiudad &&
    nombreCiudad &&
    humedadCiudad &&
    vientoCiudad &&
    estadoDetalle &&
    pronosticoSemanal
  ) {
    // Rellena la información principal de la ciudad seleccionada
    tituloCiudad.textContent = `Detalle del clima en ${ciudad.nombre}`;
    iconoCiudad.textContent = ciudad.icono;
    temperaturaCiudad.textContent = `${ciudad.temp}°C`;
    estadoCiudad.textContent = ciudad.estado;
    nombreCiudad.textContent = ciudad.nombre;
    humedadCiudad.textContent = `${ciudad.humedad}%`;
    vientoCiudad.textContent = `${ciudad.viento} km/h`;
    estadoDetalle.textContent = ciudad.estado;

    // Lista de días para el pronóstico
    const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

    // En esta variable guardamos un pronóstico nuevo para cada día
    // 1. Elige un estado completo del perfil.
    // 2. Elige una variación de temperatura de ese estado.
    // 3. Devuelve el objeto final con temp, estado e icono.
    const pronostico = dias.map(() => {
      const climaDia = elegirAleatorio(perfil);
      const variacionTemperatura = elegirAleatorio(climaDia.variacion);
      return {
        temp: ciudad.temp + variacionTemperatura,
        estado: climaDia.estado,
        icono: climaDia.icono
      };
    });

    // Construye el HTML de las cards del pronóstico semanal
    let html = "";
    dias.forEach((dia, i) => {
      html += `
        <article class="col-6 col-md-4 col-lg-3">
          <div class="card text-center h-100 shadow-sm">
            <div class="card-body">
              <h3 class="h6">${dia}</h3>
              <p class="display-6">${pronostico[i].icono}</p>
              <p class="mb-1">${pronostico[i].temp}°C</p>
              <small>${pronostico[i].estado}</small>
            </div>
          </div>
        </article>
      `;
    });

    // Inserta el pronóstico semanal en la página
    pronosticoSemanal.innerHTML = html;
  }
});