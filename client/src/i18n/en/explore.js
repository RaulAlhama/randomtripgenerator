// The explore flow: deck, route view, walk mode, restaurants, and the label
// tables they read (place types, weather, transport).
export default {
  // constants/poi.js
  'Museo': 'Museum',
  'Monumento': 'Monument',
  'Parque': 'Park',
  'Histórico': 'Historic site',
  'Mirador': 'Viewpoint',
  'Restaurante': 'Restaurant',
  'Iglesia': 'Church',
  'Castillo': 'Castle',
  'Plaza': 'Square',
  'Palacio': 'Palace',
  'Mercado': 'Market',
  'Jardín': 'Garden',
  'Teatro': 'Theater',
  'Ayuntamiento': 'Town hall',
  'Punto de interés': 'Point of interest',

  // constants/weather.js
  'Despejado': 'Clear',
  'Mayormente despejado': 'Mostly clear',
  'Parcialmente nublado': 'Partly cloudy',
  'Nublado': 'Cloudy',
  'Niebla': 'Fog',
  'Niebla helada': 'Freezing fog',
  'Llovizna ligera': 'Light drizzle',
  'Llovizna': 'Drizzle',
  'Llovizna intensa': 'Heavy drizzle',
  'Lluvia ligera': 'Light rain',
  'Lluvia': 'Rain',
  'Lluvia intensa': 'Heavy rain',
  'Nieve ligera': 'Light snow',
  'Nieve': 'Snow',
  'Nieve intensa': 'Heavy snow',
  'Chubascos ligeros': 'Light showers',
  'Chubascos': 'Showers',
  'Chubascos fuertes': 'Heavy showers',
  'Tormenta': 'Thunderstorm',
  'Tormenta con granizo': 'Thunderstorm with hail',
  'Tormenta fuerte con granizo': 'Severe thunderstorm with hail',
  'Desconocido': 'Unknown',

  // constants/transport.js
  'Coche': 'Driving',
  'A pie': 'Walking',
  'Bici': 'Cycling',

  // context/TripContext.jsx
  'Preparando tu ruta...': 'Getting your route ready...',
  'Buscando lugares interesantes cerca...': 'Looking for interesting places nearby...',
  'Consultando fotos y detalles de cada sitio...': 'Getting photos and details for each place...',
  'Diseñando la mejor ruta para ti...': 'Working out the best route for you...',
  'Últimos retoques...': 'Finishing touches...',
  'Tu navegador no nos deja ver tu ubicación. Busca una ciudad para ver sus sitios.':
    "Your browser won't let us see your location. Search for a city to see its places.",
  'No tenemos permiso para ver tu ubicación. Actívalo en los ajustes del navegador o busca una ciudad.':
    "We don't have permission to see your location. Turn it on in your browser settings or search for a city.",
  'No hemos podido situarte. Vuelve a intentarlo o busca una ciudad.':
    "We couldn't find where you are. Try again or search for a city.",
  'Busca y selecciona una ciudad primero': 'Search for a city and pick it first',
  'Ubicando tu posición...': 'Finding where you are...',
  'No se encontraron lugares para esta ubicación': 'No places found for this location',
  'la zona': 'the area',
  'La búsqueda está tardando demasiado. Puede ser cosa de la conexión: vuelve a intentarlo.':
    'The search is taking too long. It may be your connection: try again.',
  'No hemos podido generar la ruta. Vuelve a intentarlo.': "We couldn't build the route. Try again.",
  'Selecciona al menos 2 sitios para crear la ruta': 'Pick at least 2 places to build the route',
  'Calculando la ruta en el mapa...': 'Working out the route on the map...',
  'No se pudo calcular la ruta': "The route couldn't be worked out",
  'Ruta por {city} — RandomTrip': 'Route in {city} — RandomTrip',
  'Mi ruta por {city}: {n} paradas': 'My route in {city}: {n} stops',
  'Enlace de la ruta copiado': 'Route link copied',
  'Tu enlace: {url}': 'Your link: {url}',
  'No se pudo crear el enlace': "The link couldn't be created",
  'Cargando la ruta compartida…': 'Loading the shared route…',
  'Esta ruta ya no está disponible': 'This route is no longer available',

  // components/explore/ExploreMode.jsx
  'No hemos podido consultar los restaurantes ahora mismo. Vuelve a intentarlo en un momento.':
    "We couldn't look up restaurants right now. Try again in a moment.",
  'Explora ahora': 'Explore now',
  'Cerrar': 'Close',
  'No hemos podido explorar': "We couldn't explore",
  'Buscar una ciudad': 'Search for a city',
  'Reintentar': 'Try again',
  'Volver al inicio': 'Back to home',
  'Explorando a tu alrededor': 'Exploring around you',
  'Buscando lugares cerca de ti…': 'Looking for places near you…',
  'Tu ruta por {city}': 'Your route in {city}',
  'Tu ruta': 'Your route',
  '{duration} a pie': '{duration} on foot',
  '{n} paradas': '{n} stops',
  'Empezar el paseo': 'Start the walk',
  'Ver en Maps': 'Open in Maps',
  'Cambiar sitios': 'Change places',
  'Compartir ruta': 'Share route',
  'Cerrar exploración': 'Close explore view',
  'Vista': 'View',
  'Sitios': 'Places',
  'Restaurantes': 'Restaurants',
  'Para reponer fuerzas': 'Stop for a bite',
  'Qué ver en {city}': 'What to see in {city}',
  'Cerca de ti': 'Near you',
  'Repasa los sitios · quita los que no te encajen': "Go through the places · remove any that don't fit",
  'Calculando ruta…': 'Working out the route…',
  'Crear ruta · {n} parada': 'Build route · {n} stop',
  'Crear ruta · {n} paradas': 'Build route · {n} stops',
  'Buscando restaurantes cerca…': 'Looking for restaurants nearby…',
  'No hemos encontrado restaurantes valorados aquí cerca.': "We didn't find any rated restaurants nearby.",
  'Para comer': 'Places to eat',
  'Los mejor valorados a menos de 1,5 km · guarda con el corazón':
    'The top rated within 1.5 km · tap the heart to save',

  // components/explore/DeckPlaceCard.jsx
  'Fuera de la ruta': 'Not in the route',
  'Ver menos': 'Show less',
  'Ver más': 'Show more',
  'Quitar de la ruta': 'Remove from route',
  'Volver a añadir': 'Add back',

  // components/explore/DeckRestaurantCard.jsx
  'Destacado': 'Featured',
  'Abierto ahora': 'Open now',
  'Cerrado': 'Closed',
  '({n} reseñas)': '({n} reviews)',
  'Cómo llegar': 'Directions',

  // components/explore/ExploreDeck.jsx
  'Sitio anterior': 'Previous place',
  'Siguiente sitio': 'Next place',

  // components/explore/ExploreMap.jsx
  'Estás aquí': 'You are here',

  // components/explore/RestaurantStrip.jsx
  'Dónde comer cerca': 'Where to eat nearby',
  'por valoración': 'by rating',
  'Top valorado': 'Top rated',
  'Abierto': 'Open',

  // components/explore/SaveHeart.jsx
  'Quitar de guardados': 'Remove from saved',
  'Guardar': 'Save',

  // components/explore/ActivityPromo.jsx
  'Actividades en {city}': 'Things to do in {city}',
  'Entradas y visitas guiadas en {city}': 'Tickets and guided tours in {city}',
  'Tours y tickets sin colas con {provider}': 'Skip-the-line tours and tickets with {provider}',
  'Colaboración: si reservas, RandomTrip recibe una pequeña comisión.':
    'Partner link: if you book, RandomTrip earns a small commission.',

  // components/explore/WalkMode.jsx
  'Tu navegador no comparte la ubicación. Marca las paradas a mano.':
    "Your browser isn't sharing your location. Mark the stops yourself.",
  'No podemos seguir tu posición. Marca las paradas a mano.':
    "We can't follow your position. Mark the stops yourself.",
  'Paseo completado': 'Walk completed',
  '{n} de {total} paradas': '{n} of {total} stops',
  'en {city}': 'in {city}',
  'Ruta de {walked} a pie': '{walked} on foot',
  'saltada': 'skipped',
  'saltadas': 'skipped',
  'La ruta se queda guardada en tu dispositivo.': 'The route stays saved on your device.',
  'Volver a la ruta': 'Back to the route',
  'Repetir el paseo': 'Do the walk again',
  'Buscando tu posición…': 'Finding your position…',
  'Señal imprecisa (±{m} m) · marca la parada a mano': 'Weak signal (±{m} m) · mark the stop yourself',
  'Ya casi · confirmando que has llegado': "Almost there · checking that you've arrived",
  'A {distance} · 1 min andando': '{distance} away · 1 min walk',
  'A {distance} · unos {mins} min andando': '{distance} away · about {mins} min walk',
  'Paseo en curso': 'Walk in progress',
  'Salir del paseo': 'Leave the walk',
  'Parada {n} de {total}': 'Stop {n} of {total}',
  'Has llegado a {name}': "You've arrived at {name}",
  'Llévame a esta parada': 'Take me to this stop',
  'Ya estoy aquí': "I'm here",
  'Saltar': 'Skip',
};
