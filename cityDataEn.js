// English edition of the city landing-page content in cityData.js. Each entry
// powers /en/city/<slug> ("Things to do in <city>"). Keyed by the SPANISH slug;
// coordinates and everything else not listed here come from cityData.js.
//
// This file must stay in step with cityData.js: the same slugs in the same
// order, and for each city the same number of highlights in the same order.
// It is a translation, not a rewrite: nothing here may assert more than the
// Spanish does. Change the Spanish first, then mirror it here.

const CITIES_EN = {
  madrid: {
    slug: 'madrid',
    name: 'Madrid',
    country: 'Spain',
    region: 'Community of Madrid',
    intro:
      'The capital combines the great museums of the Paseo del Arte with the bustle of its squares and the green of the Retiro. A compact historic center that is easy to cover on foot, from the Puerta del Sol to the Royal Palace.',
    highlights: [
      { name: 'Plaza Mayor', blurb: 'The monumental heart of Habsburg Madrid, ringed by arcades.' },
      { name: 'Prado Museum', blurb: 'One of the best painting collections in the world, with Velázquez and Goya.' },
      { name: 'Retiro Park', blurb: "The city's big green lung, with the Palacio de Cristal and the lake." },
      { name: 'Royal Palace', blurb: 'The largest official residence in western Europe.' },
      { name: 'Mercado de San Miguel', blurb: 'An iron-and-glass food market next to the Plaza Mayor.' },
      { name: 'Gran Vía', blurb: 'The most iconic avenue, with its early 20th-century architecture.' },
    ],
  },
  barcelona: {
    slug: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    region: 'Catalonia',
    intro:
      "Between the sea and the mountains, Barcelona is Gaudí's Modernisme, the medieval lanes of the Gothic Quarter and a waterfront open to the Mediterranean. A city to get lost in on foot, and by bike through the Eixample.",
    highlights: [
      { name: 'Sagrada Família', blurb: "Gaudí's unfinished basilica, the ultimate symbol of the city." },
      { name: 'Park Güell', blurb: 'A Modernista garden with mosaics and panoramic views of Barcelona.' },
      { name: 'Gothic Quarter', blurb: 'A medieval maze around the Cathedral and Plaça Reial.' },
      { name: 'Casa Batlló', blurb: "Gaudí's most dreamlike work, right on Passeig de Gràcia." },
      { name: 'La Barceloneta', blurb: "The fishermen's quarter and its beach, ideal at sunset." },
      { name: 'Montjuïc', blurb: 'A hill with a castle, gardens and the Magic Fountain.' },
    ],
  },
  sevilla: {
    slug: 'seville',
    name: 'Seville',
    country: 'Spain',
    region: 'Andalusia',
    intro:
      'Seville smells of orange blossom and sounds like flamenco. Its Moorish and Baroque heritage is concentrated in a historic center of orange trees, courtyards and alleys that invite an unhurried walk as evening falls.',
    highlights: [
      { name: 'Seville Cathedral and La Giralda', blurb: 'The largest Gothic cathedral in the world and its former Almohad minaret.' },
      { name: 'Royal Alcázar', blurb: 'A Mudéjar palace with gardens, still a royal residence.' },
      { name: 'Plaza de España', blurb: 'A monumental semicircle of azulejo tiles in María Luisa Park.' },
      { name: 'Barrio Santa Cruz', blurb: 'The old Jewish quarter, with narrow alleys and whitewashed courtyards.' },
      { name: 'Las Setas (Metropol Parasol)', blurb: 'A wooden lookout with views over the rooftops of the center.' },
      { name: 'Torre del Oro', blurb: 'A 13th-century defensive tower on the banks of the Guadalquivir.' },
    ],
  },
  valencia: {
    slug: 'valencia',
    name: 'Valencia',
    country: 'Spain',
    region: 'Valencian Community',
    intro:
      "Valencia joins its medieval old town with Calatrava's futuristic architecture and a former riverbed turned into a park. A Mediterranean city, flat and very bikeable, and the birthplace of paella.",
    highlights: [
      { name: 'City of Arts and Sciences', blurb: "Calatrava's futuristic complex, with an aquarium and a planetarium." },
      { name: 'Central Market', blurb: 'One of the largest markets in Europe, Art Nouveau and full of life.' },
      { name: 'La Lonja de la Seda (Silk Exchange)', blurb: 'A gem of civil Gothic architecture and a World Heritage Site.' },
      { name: 'Barrio del Carmen', blurb: 'The oldest part of the city, with narrow streets and street art.' },
      { name: 'Turia Gardens', blurb: 'A 9 km park in the old riverbed that crosses the city.' },
      { name: 'Malvarrosa Beach', blurb: 'Golden sand and a seafront promenade a short hop from the center.' },
    ],
  },
  granada: {
    slug: 'granada',
    name: 'Granada',
    country: 'Spain',
    region: 'Andalusia',
    intro:
      'At the foot of the Sierra Nevada, Granada holds the most impressive Moorish complex in Spain. Its viewpoints, its tapas bars and the white maze of the Albaicín make every walk a discovery.',
    highlights: [
      { name: 'Alhambra', blurb: 'A Nasrid palace-city, the most visited monument in Spain.' },
      { name: 'Generalife', blurb: "The sultans' pleasure gardens, next to the Alhambra." },
      { name: 'Albaicín', blurb: 'A Moorish quarter of steep streets and cármenes, houses with walled gardens and views.' },
      { name: 'Mirador de San Nicolás', blurb: 'The classic postcard view of the Alhambra with the mountains behind.' },
      { name: 'Sacromonte', blurb: "A neighborhood of caves and the cradle of Granada's flamenco." },
      { name: 'Granada Cathedral and Royal Chapel', blurb: 'Monumental Renaissance architecture and the mausoleum of the Catholic Monarchs.' },
    ],
  },
  bilbao: {
    slug: 'bilbao',
    name: 'Bilbao',
    country: 'Spain',
    region: 'Basque Country',
    intro:
      'Bilbao went from industrial city to design icon thanks to the Guggenheim. Today it mixes the long-established Casco Viejo, the regenerated estuary and a pintxos food scene that is hard to beat.',
    highlights: [
      { name: 'Guggenheim Museum Bilbao', blurb: "Gehry's titanium building, which changed the city for good." },
      { name: 'Casco Viejo', blurb: 'The original Seven Streets, full of pintxos bars.' },
      { name: 'La Ribera Market', blurb: 'A covered market on the banks of the estuary, in Art Deco style.' },
      { name: 'Vizcaya Bridge', blurb: 'The oldest transporter bridge in the world, a World Heritage Site.' },
      { name: 'Azkuna Zentroa', blurb: 'A former warehouse converted by Philippe Starck.' },
      { name: 'Estuary promenade', blurb: "The green axis that links the city's bridges and museums." },
    ],
  },
  malaga: {
    slug: 'malaga',
    name: 'Málaga',
    country: 'Spain',
    region: 'Andalusia',
    intro:
      'Birthplace of Picasso and gateway to the Costa del Sol, Málaga combines Roman and Moorish heritage with a lively pedestrian center, first-rate museums and city beaches that get sun all year round.',
    highlights: [
      { name: 'Alcazaba', blurb: 'A very well-preserved Muslim palace-fortress above the city.' },
      { name: 'Roman Theater', blurb: 'A relic of the 1st century BC at the foot of the Alcazaba.' },
      { name: 'Picasso Museum', blurb: 'A collection devoted to the Málaga-born painter in a 16th-century palace.' },
      { name: 'Gibralfaro Castle', blurb: 'A walled lookout with the best views of the bay.' },
      { name: 'Málaga Cathedral (La Manquita)', blurb: 'A Renaissance cathedral known for its unfinished tower.' },
      { name: 'Muelle Uno and La Malagueta', blurb: 'A harbor promenade and a city beach next to the center.' },
    ],
  },
  zaragoza: {
    slug: 'zaragoza',
    name: 'Zaragoza',
    country: 'Spain',
    region: 'Aragon',
    intro:
      'On the banks of the Ebro, Zaragoza has built up two thousand years of history: Roman, Muslim, Mudéjar and Baroque. Its great square, presided over by El Pilar, is one of the most imposing monumental spaces in Spain.',
    highlights: [
      { name: 'Basílica del Pilar', blurb: 'The great Baroque church on the banks of the Ebro, with frescoes by Goya.' },
      { name: 'La Seo', blurb: 'A cathedral that mixes Romanesque, Gothic, Mudéjar and Baroque.' },
      { name: 'Aljafería Palace', blurb: 'An 11th-century Moorish palace, now the seat of the Aragonese parliament.' },
      { name: 'Puente de Piedra', blurb: 'The historic bridge over the Ebro, with views of El Pilar.' },
      { name: 'Plaza del Pilar', blurb: 'One of the largest pedestrian squares in Europe.' },
      { name: 'El Tubo', blurb: 'A tangle of narrow lanes with the best choice of tapas.' },
    ],
  },
  'san-sebastian': {
    slug: 'san-sebastian',
    name: 'San Sebastián',
    country: 'Spain',
    region: 'Basque Country',
    intro:
      'Donostia is Belle Époque elegance wrapped around one of the most beautiful bays in the world. A postcard city beach, hills on either side and a Parte Vieja with the highest density of pintxos in the country.',
    highlights: [
      { name: 'La Concha Beach', blurb: "The shell-shaped bay, the city's icon." },
      { name: 'Parte Vieja (Old Town)', blurb: 'The historic quarter, with pintxos bars on every corner.' },
      { name: 'Monte Igueldo', blurb: 'A lookout with a funicular and full views of the bay.' },
      { name: 'Monte Urgull', blurb: 'A fortified hill between La Concha and the fishing harbor.' },
      { name: 'Peine del Viento (Comb of the Wind)', blurb: "Chillida's sculptures, pounded by the sea." },
      { name: 'Zurriola Beach', blurb: "The surfers' beach, more open to the Cantabrian Sea." },
    ],
  },
  cordoba: {
    slug: 'cordoba',
    name: 'Córdoba',
    country: 'Spain',
    region: 'Andalusia',
    intro:
      'A capital of three cultures, Córdoba reached its height as the center of Al-Andalus. Its maze of flower-filled courtyards around the Mosque–Cathedral is one of the most beautiful historic quarters in Europe.',
    highlights: [
      { name: 'Mosque–Cathedral of Córdoba', blurb: 'The forest of red-and-white arches, a symbol of Al-Andalus.' },
      { name: 'Jewish Quarter (La Judería)', blurb: 'A medieval quarter of narrow white lanes and hidden courtyards.' },
      { name: 'Roman Bridge', blurb: 'A bridge over the Guadalquivir, with the Calahorra Tower.' },
      { name: 'Alcázar de los Reyes Cristianos', blurb: 'A fortress with gardens and terraced pools.' },
      { name: 'Calleja de las Flores', blurb: "The corner with flowerpots and a view of the Mosque's tower." },
      { name: 'Viana Palace', blurb: 'A palace-house known for its twelve courtyards.' },
    ],
  },
  toledo: {
    slug: 'toledo',
    name: 'Toledo',
    country: 'Spain',
    region: 'Castilla-La Mancha',
    intro:
      'The city of the three cultures rises above a bend in the Tagus like an open-air museum. Christians, Jews and Muslims left a historic center of steep alleys that is a World Heritage Site.',
    highlights: [
      { name: 'Toledo Cathedral', blurb: 'The crowning work of Spanish Gothic, seat of the Primate of Spain.' },
      { name: 'Alcázar of Toledo', blurb: 'A square fortress that crowns the city.' },
      { name: 'Synagogue of El Tránsito', blurb: 'A Mudéjar gem in the Jewish quarter, now the Sephardic Museum.' },
      { name: 'Monastery of San Juan de los Reyes', blurb: 'An Isabelline monastery commissioned by the Catholic Monarchs.' },
      { name: 'Mirador del Valle', blurb: 'The classic view of Toledo wrapped in the Tagus.' },
      { name: 'San Martín Bridge', blurb: 'A fortified medieval bridge over the river.' },
    ],
  },
  'santiago-de-compostela': {
    slug: 'santiago-de-compostela',
    name: 'Santiago de Compostela',
    country: 'Spain',
    region: 'Galicia',
    intro:
      'The end point of every Camino, Santiago is stone, rain and pilgrims. Its old town of arcades and granite squares, presided over by the cathedral, is one of the most moving urban ensembles in Spain.',
    highlights: [
      { name: 'Santiago de Compostela Cathedral', blurb: 'The destination of the Camino, with the Pórtico de la Gloria and the botafumeiro censer.' },
      { name: 'Praza do Obradoiro', blurb: 'The great square that welcomes pilgrims in front of the Baroque facade.' },
      { name: 'Old Town', blurb: 'Streets of granite arcades, a World Heritage Site.' },
      { name: 'Mercado de Abastos', blurb: 'The second most visited spot, a temple to Galician produce.' },
      { name: 'Alameda Park', blurb: 'A garden with the best view of the cathedral complex.' },
      { name: 'Monastery of San Martiño Pinario', blurb: 'An imposing Benedictine complex next to the cathedral.' },
    ],
  },
  salamanca: {
    slug: 'salamanca',
    name: 'Salamanca',
    country: 'Spain',
    region: 'Castile and León',
    intro:
      'Salamanca has been golden stone and university life since the Middle Ages. Its historic center, a World Heritage Site, gathers in a few streets two cathedrals, the Plateresque facade of the University and one of the most beautiful main squares in Spain.',
    highlights: [
      { name: 'Plaza Mayor', blurb: 'An arcaded Baroque square, the meeting point for the whole city.' },
      { name: 'University of Salamanca', blurb: 'One of the oldest universities in Europe, with the frog hidden on its facade.' },
      { name: 'Old Cathedral and New Cathedral', blurb: 'Two cathedrals built right up against each other: the old one Romanesque, the new one Gothic.' },
      { name: 'Casa de las Conchas', blurb: 'A palace covered in shells carved in stone, now a public library.' },
      { name: 'Roman Bridge', blurb: 'The bridge over the Tormes, with the best view of the cathedrals.' },
      { name: 'La Clerecía', blurb: 'A former Jesuit college whose towers you can climb to see the city from above.' },
    ],
  },
  segovia: {
    slug: 'segovia',
    name: 'Segovia',
    country: 'Spain',
    region: 'Castile and León',
    intro:
      'You can cross Segovia from end to end in a morning: from the Roman aqueduct to the cathedral and from there to the Alcázar, perched above the meeting of two rivers. Its old town and the aqueduct are a World Heritage Site.',
    highlights: [
      { name: 'Aqueduct of Segovia', blurb: 'A Roman work of granite blocks fitted together without mortar, the symbol of the city.' },
      { name: 'Segovia Cathedral', blurb: 'One of the last Gothic cathedrals in Spain, known as the Lady of the Cathedrals.' },
      { name: 'Alcázar of Segovia', blurb: 'A castle on a spur of rock, once a royal residence and now a museum.' },
      { name: 'Plaza Mayor', blurb: 'The center of Segovian life, at the foot of the cathedral.' },
      { name: 'Jewish Quarter', blurb: 'The lanes of the old Jewish quarter, between the cathedral and the city wall.' },
      { name: 'Church of San Millán', blurb: 'A Romanesque church with arcaded galleries, one of many in the city.' },
    ],
  },
  cadiz: {
    slug: 'cadiz',
    name: 'Cádiz',
    country: 'Spain',
    region: 'Andalusia',
    intro:
      'Cádiz, almost entirely surrounded by sea, prides itself on being one of the oldest cities in the West. Its old town is a web of narrow streets that open onto squares, bastions and beaches.',
    highlights: [
      { name: 'Cádiz Cathedral', blurb: "Its golden dome dominates the city's skyline facing the sea." },
      { name: 'Torre Tavira', blurb: 'A former watchtower with a camera obscura and views over the rooftop terraces.' },
      { name: 'La Caleta Beach', blurb: 'The small beach between two castles, famous for its sunsets.' },
      { name: 'Central Market', blurb: "A food market with the day's catch and stalls where you can eat." },
      { name: 'Barrio de la Viña', blurb: "A fishermen's and flamenco quarter, the heart of Carnival." },
      { name: 'Parque Genovés', blurb: 'A seaside garden with trees clipped into geometric shapes.' },
    ],
  },
  caceres: {
    slug: 'caceres',
    name: 'Cáceres',
    country: 'Spain',
    region: 'Extremadura',
    intro:
      'The Ciudad Monumental of Cáceres is one of the best-preserved medieval ensembles in Europe: walls, towers and stone palace-houses that seem frozen in time. You can cover all of it on foot, climbing from the Plaza Mayor.',
    highlights: [
      { name: 'Plaza Mayor', blurb: 'The large square at the foot of the wall, watched over by the Bujaco Tower.' },
      { name: 'Arco de la Estrella', blurb: 'The main gate into the walled city, next to the Plaza Mayor.' },
      { name: 'Co-Cathedral of Santa María', blurb: 'A Gothic church in the heart of the walled precinct.' },
      { name: 'Plaza de San Jorge', blurb: 'A square presided over by the white facade of the church of San Francisco Javier.' },
      { name: 'Palacio de los Golfines de Abajo', blurb: 'A palace-house with a facade between Gothic and Plateresque.' },
      { name: 'Barrio de San Antonio', blurb: 'The old Jewish quarter, with whitewashed houses and sloping streets.' },
    ],
  },
  ronda: {
    slug: 'ronda',
    name: 'Ronda',
    country: 'Spain',
    region: 'Andalusia',
    intro:
      'Ronda looks out over a deep gorge that splits the town in two. The Puente Nuevo joins the old town to the Mercadillo quarter, and from its viewpoints you can see the whole mountain range.',
    highlights: [
      { name: 'Puente Nuevo', blurb: 'The bridge over the gorge, the best-known image of Ronda.' },
      { name: 'Ronda Bullring (Real Maestranza)', blurb: 'One of the oldest bullrings in Spain, with a museum.' },
      { name: 'Arab Baths', blurb: 'Baths from the Moorish period beside the river, among the best preserved on the peninsula.' },
      { name: 'Alameda del Tajo', blurb: 'A landscaped promenade with balconies looking over the cliff.' },
      { name: 'Casa del Rey Moro', blurb: 'Gardens and a water mine cut into the rock down to the river.' },
      { name: 'Puente Viejo', blurb: 'A small stone bridge over the Guadalevín, in the lower part of town.' },
    ],
  },
  girona: {
    slug: 'girona',
    name: 'Girona',
    country: 'Spain',
    region: 'Catalonia',
    intro:
      'Inside its walls Girona keeps a Barri Vell of stairways and cobbled streets, with the Onyar river and its colorful houses as the boundary. A small, well-kept old town, made for getting around without a car.',
    highlights: [
      { name: 'Girona Cathedral', blurb: 'It has the widest Gothic nave in the world and a monumental stairway.' },
      { name: 'Onyar River Houses', blurb: "The colorful facades overlooking the river, the city's postcard image." },
      { name: 'El Call (Jewish Quarter)', blurb: 'One of the best-preserved medieval Jewish quarters in Europe.' },
      { name: 'Passeig de la Muralla', blurb: 'A path along the top of the walls with views over the rooftops of the Barri Vell.' },
      { name: 'Arab Baths (Banys Àrabs)', blurb: 'Medieval public baths inspired by Moorish baths.' },
      { name: 'Pont de les Peixateries Velles (Eiffel Bridge)', blurb: "A red iron bridge over the Onyar, from Eiffel's workshop." },
    ],
  },
  leon: {
    slug: 'leon',
    name: 'León',
    country: 'Spain',
    region: 'Castile and León',
    intro:
      'León combines a Gothic cathedral with dazzling stained glass and a Barrio Húmedo full of tapas bars. The old town, which still keeps remains of its Roman wall, is easy to cover on foot.',
    highlights: [
      { name: 'León Cathedral', blurb: 'The Pulchra Leonina, famous for its medieval stained glass.' },
      { name: 'Basilica of San Isidoro', blurb: 'A Romanesque complex with the Royal Pantheon, the Sistine Chapel of Romanesque art.' },
      { name: 'Casa Botines', blurb: "Gaudí's neo-Gothic building right in the center." },
      { name: 'Barrio Húmedo', blurb: 'Streets of bars around the Plaza de San Martín, where a tapa comes with your drink.' },
      { name: 'Plaza Mayor', blurb: 'An arcaded square where the traditional market is still held.' },
      { name: 'San Marcos', blurb: "A former pilgrims' hospital with a long Plateresque facade beside the Bernesga river." },
    ],
  },
  burgos: {
    slug: 'burgos',
    name: 'Burgos',
    country: 'Spain',
    region: 'Castile and León',
    intro:
      'Burgos revolves around its cathedral, one of the great works of European Gothic, and the promenade along the Arlanzón river. A fixed stop on the Camino de Santiago, it has a comfortable center that is easy to walk.',
    highlights: [
      { name: 'Burgos Cathedral', blurb: 'A Gothic gem and World Heritage Site, where El Cid is buried.' },
      { name: 'Arco de Santa María', blurb: 'The old gate in the city wall that leads through to the cathedral.' },
      { name: 'Paseo del Espolón', blurb: 'A tree-lined promenade along the Arlanzón, the most popular in the city.' },
      { name: 'Plaza Mayor', blurb: 'An irregularly shaped arcaded square next to the city hall.' },
      { name: 'Mirador del Castillo', blurb: 'The cathedral and the rooftops seen from the castle hill.' },
      { name: 'Museum of Human Evolution', blurb: 'A museum devoted to the finds from the Atapuerca archaeological sites.' },
    ],
  },
  oviedo: {
    slug: 'oviedo',
    name: 'Oviedo',
    country: 'Spain',
    region: 'Asturias',
    intro:
      'Oviedo has a quiet, pedestrian old town, dotted with sculptures and presided over by a Gothic cathedral. On its outskirts are the churches of Asturian pre-Romanesque, and in the center, the cider houses of Calle Gascona.',
    highlights: [
      { name: 'Oviedo Cathedral (San Salvador)', blurb: 'A Gothic cathedral that holds the Cámara Santa.' },
      { name: 'Plaza del Fontán', blurb: 'An arcaded square next to the market of the same name.' },
      { name: 'Calle Gascona', blurb: 'The cider boulevard, with one cider house after another.' },
      { name: 'Campo de San Francisco', blurb: 'A large park right in the center, with paths and ponds.' },
      { name: 'Santa María del Naranco', blurb: 'A pre-Romanesque palace on the slope of Mount Naranco, a World Heritage Site.' },
      { name: 'La Regenta Statue', blurb: "A sculpture dedicated to Clarín's novel, in front of the cathedral." },
    ],
  },
  cuenca: {
    slug: 'cuenca',
    name: 'Cuenca',
    country: 'Spain',
    region: 'Castilla-La Mancha',
    intro:
      'Cuenca stands above a gorge between the Júcar and Huécar rivers, with houses that literally hang over the drop. Its old town, a World Heritage Site, is one continuous climb through narrow streets up to the Castillo quarter.',
    highlights: [
      { name: 'Hanging Houses (Casas Colgadas)', blurb: 'Houses above the Huécar gorge, now home to the Museum of Spanish Abstract Art.' },
      { name: 'San Pablo Bridge', blurb: 'An iron bridge with the best view of the Hanging Houses.' },
      { name: 'Cuenca Cathedral', blurb: 'One of the first Gothic cathedrals in Spain, on the Plaza Mayor.' },
      { name: 'Plaza Mayor', blurb: 'An irregular square closed off by the city hall and its arches over the street.' },
      { name: 'Barrio del Castillo', blurb: 'The highest part of the old town, with remains of the wall and viewpoints.' },
      { name: 'Mangana Tower', blurb: 'A clock tower in a square with views over the lower town.' },
    ],
  },
  avila: {
    slug: 'avila',
    name: 'Ávila',
    country: 'Spain',
    region: 'Castile and León',
    intro:
      'Ávila is ringed by a complete medieval wall, part of which you can walk along the top. Inside and outside it, the city of Saint Teresa brings together Romanesque churches, convents and viewpoints over the plain.',
    highlights: [
      { name: 'Walls of Ávila', blurb: 'A complete medieval circuit, with stretches of the wall walk open to visitors.' },
      { name: 'Ávila Cathedral', blurb: 'A fortress-cathedral whose apse forms part of the wall itself.' },
      { name: 'Basilica of San Vicente', blurb: 'A large Romanesque church next to the wall.' },
      { name: 'Los Cuatro Postes', blurb: 'The wayside shrine from which you can see the whole walled city.' },
      { name: 'Plaza del Mercado Chico', blurb: 'The main square of the old town, with the city hall.' },
      { name: 'Convent of Santa Teresa', blurb: 'Built over the house where the saint was born.' },
    ],
  },
  merida: {
    slug: 'merida',
    name: 'Mérida',
    country: 'Spain',
    region: 'Extremadura',
    intro:
      'Mérida, the ancient Augusta Emerita, preserves one of the most complete Roman archaeological ensembles in Spain, spread across the present-day city. Theater, amphitheater, temples and bridges link up in a single walk.',
    highlights: [
      { name: 'Roman Theater', blurb: 'The great theater of Augusta Emerita, the stage for the Classical Theater Festival.' },
      { name: 'Amphitheater', blurb: 'Next to the theater, where the gladiator fights were held.' },
      { name: 'Temple of Diana', blurb: 'A Roman temple right in the center, surrounded by present-day buildings.' },
      { name: 'Roman Bridge', blurb: 'One of the longest surviving Roman bridges, over the Guadiana.' },
      { name: 'National Museum of Roman Art', blurb: 'A building by Rafael Moneo with mosaics and sculptures from the Roman city.' },
      { name: 'Alcazaba', blurb: 'A Moorish fortress next to the bridge, built with Roman material.' },
    ],
  },
  'palma-de-mallorca': {
    slug: 'palma-de-mallorca',
    name: 'Palma de Mallorca',
    country: 'Spain',
    region: 'Balearic Islands',
    intro:
      'Palma looks out to sea from its Gothic cathedral, built beside the wall along the bay. Behind it opens an old town of stately courtyards, narrow streets and squares that you can walk in a morning.',
    highlights: [
      { name: 'Palma Cathedral (La Seu)', blurb: 'La Seu, a Gothic cathedral facing the sea, with alterations by Gaudí.' },
      { name: 'Royal Palace of La Almudaina', blurb: 'A former Moorish citadel turned royal palace, next to the cathedral.' },
      { name: 'Bellver Castle', blurb: 'A circular castle with views over the bay.' },
      { name: 'Plaza Mayor', blurb: 'An arcaded square in the center of the old town.' },
      { name: 'Arab Baths', blurb: 'One of the few remains of Moorish Palma, with a small garden.' },
      { name: 'Passeig del Born', blurb: 'The most elegant tree-lined promenade in the city.' },
    ],
  },
  alicante: {
    slug: 'alicante',
    name: 'Alicante',
    country: 'Spain',
    region: 'Valencian Community',
    intro:
      'Alicante is a Mediterranean city of seafront promenade and city beach, watched from above by Santa Bárbara Castle. Between the port and Mount Benacantil hides the Santa Cruz quarter, with its white houses and flowerpots.',
    highlights: [
      { name: 'Santa Bárbara Castle', blurb: 'A fortress on Mount Benacantil, with views of the whole bay.' },
      { name: 'Explanada de España', blurb: 'A palm-lined promenade with its well-known wave-patterned mosaic paving.' },
      { name: 'Barrio de Santa Cruz', blurb: 'A hillside quarter of whitewashed houses at the foot of the castle.' },
      { name: 'Postiguet Beach', blurb: 'The city beach, a few steps from the center.' },
      { name: 'Basilica of Santa María', blurb: 'A church built over the former mosque, opposite the MACA museum.' },
      { name: 'Central Market', blurb: 'An Art Nouveau food market right in the center.' },
    ],
  },
  pamplona: {
    slug: 'pamplona',
    name: 'Pamplona',
    country: 'Spain',
    region: 'Navarre',
    intro:
      'Pamplona is much more than San Fermín: an old town of narrow streets and pintxos bars that you can explore by following the route of the bull run. Its walls and citadel form one of the best-preserved fortified ensembles in Spain.',
    highlights: [
      { name: 'Plaza del Castillo', blurb: "The city's central square, ringed by historic cafés." },
      { name: 'Pamplona Cathedral', blurb: 'A cathedral with a Gothic cloister that ranks among the most outstanding in Europe.' },
      { name: 'Pamplona City Walls', blurb: 'Bastions and moats you can walk around the old town.' },
      { name: 'Citadel (Ciudadela)', blurb: 'A star-shaped fortress turned into a park.' },
      { name: 'Calle Estafeta', blurb: 'The best-known stretch of the bull run route.' },
      { name: 'City Hall', blurb: 'A Baroque facade from whose balcony the chupinazo rocket is fired.' },
    ],
  },
  valladolid: {
    slug: 'valladolid',
    name: 'Valladolid',
    country: 'Spain',
    region: 'Castile and León',
    intro:
      'Valladolid was once the seat of the royal court, and from that time it keeps palaces, churches and a main square that served as a model for others in Spain. Its pedestrian center is rounded out by the sculpture museum and the Campo Grande park.',
    highlights: [
      { name: 'Plaza Mayor', blurb: 'An arcaded square that served as a model for other main squares in Spain.' },
      { name: 'National Sculpture Museum', blurb: 'Castilian religious sculpture in the Colegio de San Gregorio, with its Isabelline facade.' },
      { name: 'Valladolid Cathedral', blurb: 'An unfinished cathedral designed by Juan de Herrera.' },
      { name: 'Church of San Pablo', blurb: 'A richly decorated Gothic facade next to San Gregorio.' },
      { name: 'Campo Grande', blurb: 'A Romantic-style park in the center, with peacocks roaming free.' },
      { name: 'Casa de Cervantes', blurb: 'The house where the writer lived, now a museum.' },
    ],
  },

  // ---- Europe. As in cityData.js, region repeats the country.
  lisboa: {
    slug: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Portugal',
    intro:
      'Lisbon looks over the Tagus from its hills, and your legs will notice: slopes, stairs and viewpoints at every step. The Baixa is flat and orderly; around it, Alfama and Chiado climb among trams and azulejo-tiled facades.',
    highlights: [
      { name: 'Praça do Comércio', blurb: 'The great square open to the Tagus, the monumental entrance to the Baixa.' },
      { name: 'Lisbon Cathedral (Sé)', blurb: 'The oldest church in the city, with the look of a fortress.' },
      { name: 'São Jorge Castle', blurb: 'Walls at the top of the hill, with views over the rooftops and the river.' },
      { name: 'Santa Justa Lift', blurb: 'An iron elevator that links the Baixa with Largo do Carmo.' },
      { name: 'Carmo Convent', blurb: 'A church left roofless since the 1755 earthquake, now an archaeological museum.' },
      { name: 'Belém Tower', blurb: 'A fortification on the Tagus, outside the center, a symbol of the city.' },
    ],
  },
  oporto: {
    slug: 'porto',
    name: 'Porto',
    country: 'Portugal',
    region: 'Portugal',
    intro:
      'Porto slopes down to the Douro, and almost everything worth seeing lies on that descent: churches clad in azulejos, São Bento station and the narrow houses of the Ribeira. Across the bridge are the wine cellars of Vila Nova de Gaia.',
    highlights: [
      { name: 'Ribeira', blurb: 'The riverfront of colorful houses, at the foot of the bridge.' },
      { name: 'Dom Luís I Bridge', blurb: 'A two-level iron bridge over the Douro; you can cross the upper deck on foot.' },
      { name: 'São Bento Station', blurb: 'A hall covered in azulejo panels with scenes from the history of Portugal.' },
      { name: 'Clérigos Tower', blurb: "The bell tower that dominates the city's skyline, with a viewing platform at the top." },
      { name: 'Porto Cathedral (Sé)', blurb: 'A fortified cathedral with a terrace overlooking the river.' },
      { name: 'Livraria Lello', blurb: 'A century-old bookstore known for its wooden staircase.' },
    ],
  },
  paris: {
    slug: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'France',
    intro:
      'Paris is too big for a single walk, but its historic center is flat and good for walking: the islands in the Seine, the Louvre and the Marais are a few minutes from one another. The river serves as a guide, with a bridge every few hundred meters.',
    highlights: [
      { name: 'Notre-Dame Cathedral', blurb: 'The cathedral on the Île de la Cité, reopened after the 2019 fire.' },
      { name: 'Louvre Museum', blurb: 'The former royal palace and its glass pyramid, one of the largest museums in the world.' },
      { name: 'Sainte-Chapelle', blurb: 'A chapel whose stained glass covers its walls almost completely.' },
      { name: 'Pont Neuf', blurb: 'The oldest bridge still standing in Paris, despite a name that means "New Bridge".' },
      { name: 'Eiffel Tower', blurb: 'The symbol of the city, west of the center, beside the Seine.' },
      { name: 'Sacré-Cœur', blurb: 'The white basilica at the top of Montmartre, with views over the city.' },
    ],
  },
  roma: {
    slug: 'rome',
    name: 'Rome',
    country: 'Italy',
    region: 'Italy',
    intro:
      "In the center of Rome the eras tread on one another: a two-thousand-year-old temple, a Baroque fountain and a Renaissance square within five minutes' walk. The streets are narrow and cobbled, and the best things turn up around a corner.",
    highlights: [
      { name: 'Colosseum', blurb: 'The largest amphitheater in the Roman world, next to the Forum.' },
      { name: 'Pantheon', blurb: 'A Roman temple with a dome open to the sky through its oculus.' },
      { name: 'Trevi Fountain', blurb: 'The monumental fountain where you throw in a coin to come back.' },
      { name: 'Piazza Navona', blurb: 'An elongated square built over an ancient stadium, with the Fountain of the Four Rivers.' },
      { name: 'Roman Forum', blurb: 'The ruins of the political and religious center of ancient Rome.' },
      { name: 'Piazza di Spagna (Spanish Steps)', blurb: 'The stairway that climbs to the church of Trinità dei Monti.' },
    ],
  },
  florencia: {
    slug: 'florence',
    name: 'Florence',
    country: 'Italy',
    region: 'Italy',
    intro:
      'The center of Florence is small and almost entirely pedestrian: from the cathedral to the Ponte Vecchio is a ten-minute walk, and in between are its main squares and palaces. Across the Arno, the climb to Piazzale Michelangelo gives the full view of the city.',
    highlights: [
      { name: 'Florence Cathedral (Duomo)', blurb: "The Duomo and Brunelleschi's dome, visible from all over the city." },
      { name: 'Ponte Vecchio', blurb: "A medieval bridge over the Arno with jewelers' shops on both sides." },
      { name: 'Piazza della Signoria', blurb: 'The square of the Palazzo Vecchio, with open-air sculptures.' },
      { name: 'Uffizi Gallery', blurb: 'One of the great painting collections of the world, with Botticelli and Leonardo.' },
      { name: 'Basilica of Santa Croce', blurb: 'A Franciscan church where Michelangelo and Galileo are buried.' },
      { name: 'Piazzale Michelangelo', blurb: 'A viewpoint across the river, with the classic panorama of Florence.' },
    ],
  },
  venecia: {
    slug: 'venice',
    name: 'Venice',
    country: 'Italy',
    region: 'Italy',
    intro:
      "There are no cars in Venice: you walk or you take a boat. Rialto and St. Mark's are a quarter of an hour apart on foot through alleys and over small bridges, and getting lost on the way is part of the visit. Away from that axis the city gets much quieter.",
    highlights: [
      { name: "St. Mark's Square", blurb: "The city's great square, between the basilica and the bell tower." },
      { name: "St. Mark's Basilica", blurb: 'A church of domes and golden mosaics, Byzantine in inspiration.' },
      { name: "Doge's Palace", blurb: 'Seat of government of the former republic, facing the lagoon.' },
      { name: 'Rialto Bridge', blurb: 'The oldest of the bridges that cross the Grand Canal.' },
      { name: 'Bridge of Sighs', blurb: 'An enclosed passage that linked the palace with the prison.' },
      { name: 'Santa Maria della Salute', blurb: 'A church with a large dome at the entrance to the Grand Canal.' },
    ],
  },
  londres: {
    slug: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'United Kingdom',
    intro:
      "London is huge, but Westminster is easy to cover on foot: from Trafalgar Square to Parliament is ten minutes, and Buckingham Palace is on the other side of St James's Park. The Thames and its bridges complete the walk.",
    highlights: [
      { name: 'Palace of Westminster and Big Ben', blurb: 'The British Parliament and its clock tower, beside the Thames.' },
      { name: 'Westminster Abbey', blurb: 'The coronation church and burial place of kings and writers.' },
      { name: 'Trafalgar Square', blurb: "The square with Nelson's Column, in front of the National Gallery." },
      { name: 'Buckingham Palace', blurb: 'Official residence of the monarchy, with the Changing of the Guard.' },
      { name: 'Tower Bridge', blurb: 'The two-towered drawbridge, east of the center.' },
      { name: 'British Museum', blurb: "One of the world's great history museums, with free admission." },
    ],
  },
  amsterdam: {
    slug: 'amsterdam',
    name: 'Amsterdam',
    country: 'Netherlands',
    region: 'Netherlands',
    intro:
      'Amsterdam is flat and compact, made for getting around on foot or by bike. The center is rings of canals lined with narrow houses with leaning facades, and Dam Square sits in the middle of it all. It pays to look both ways before crossing a bike lane.',
    highlights: [
      { name: 'Dam Square', blurb: 'The central square, with the Royal Palace and the Nieuwe Kerk (New Church).' },
      { name: 'Anne Frank House', blurb: 'The canal house where the Frank family hid, now a museum.' },
      { name: 'Rijksmuseum', blurb: 'The great national museum, with Rembrandt and Vermeer.' },
      { name: 'Begijnhof', blurb: 'A quiet courtyard of old houses hidden right in the center.' },
      { name: 'Flower Market (Bloemenmarkt)', blurb: 'Flower and bulb stalls on barges on the Singel canal.' },
      { name: 'Jordaan', blurb: 'Narrow streets and small canals west of the center.' },
    ],
  },
  berlin: {
    slug: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    region: 'Germany',
    intro:
      "Berlin's historic center is laid out along one avenue, Unter den Linden: at one end the Brandenburg Gate and the Reichstag, at the other Museum Island and the cathedral. It is a flat, straight walk, with the history of the 20th century in plain view.",
    highlights: [
      { name: 'Brandenburg Gate', blurb: 'The symbol of the city and of its reunification.' },
      { name: 'Reichstag Building', blurb: 'Seat of the German parliament, with a glass dome you can visit.' },
      { name: 'Holocaust Memorial', blurb: 'A field of concrete blocks in memory of the murdered Jews of Europe.' },
      { name: 'Museum Island', blurb: 'Five museums gathered on an island in the Spree river.' },
      { name: 'Berlin Cathedral', blurb: 'The large green-domed church next to Museum Island.' },
      { name: 'East Side Gallery', blurb: 'The longest remaining stretch of the Wall, covered in murals.' },
    ],
  },
  praga: {
    slug: 'prague',
    name: 'Prague',
    country: 'Czech Republic',
    region: 'Czech Republic',
    intro:
      'Prague is explored along a very clear route: from Old Town Square to Charles Bridge and, across the Vltava, uphill to the castle. Cobbled streets, towers on either side and a center that survives almost intact.',
    highlights: [
      { name: 'Old Town Square', blurb: 'The main square, with the Týn Church and the town hall.' },
      { name: 'Prague Astronomical Clock', blurb: 'A medieval clock on the town hall, with figures that parade every hour.' },
      { name: 'Charles Bridge', blurb: 'A pedestrian stone bridge over the Vltava, lined with statues.' },
      { name: 'Prague Castle', blurb: 'A complex of palaces and churches at the top of the hill.' },
      { name: 'St. Vitus Cathedral', blurb: 'The cathedral inside the castle, visible from all over the city.' },
      { name: 'Jewish Quarter (Josefov)', blurb: 'Historic synagogues and the old Jewish cemetery.' },
    ],
  },
  viena: {
    slug: 'vienna',
    name: 'Vienna',
    country: 'Austria',
    region: 'Austria',
    intro:
      'The center of Vienna fits inside the Ringstrasse, the boulevard that occupies the site of the old city walls. Inside, pedestrian streets around the cathedral and the imperial palace; on the ring itself, the opera house, the city hall and the big museums.',
    highlights: [
      { name: "St. Stephen's Cathedral", blurb: 'The cathedral in the center, with its roof of colored tiles.' },
      { name: 'Hofburg Palace', blurb: 'The residence of the Habsburgs in the heart of the city.' },
      { name: 'Vienna State Opera', blurb: 'One of the great opera houses of the world, on the Ringstrasse.' },
      { name: 'Vienna City Hall (Rathaus)', blurb: 'A towered building facing a square with markets and events.' },
      { name: 'Belvedere Palace', blurb: 'Two palaces joined by gardens, with the Klimt collection.' },
      { name: 'Schönbrunn Palace', blurb: 'The imperial summer residence and its gardens, outside the center.' },
    ],
  },
  budapest: {
    slug: 'budapest',
    name: 'Budapest',
    country: 'Hungary',
    region: 'Hungary',
    intro:
      'The Danube splits Budapest in two: Pest, flat and laid out in wide avenues, and Buda, up high, with the castle. You can cross the bridges on foot, and the best views of each bank are from the other, especially at dusk, when the Parliament is lit up.',
    highlights: [
      { name: 'Hungarian Parliament Building', blurb: 'The enormous building of spires and a dome on the banks of the Danube.' },
      { name: 'Chain Bridge', blurb: 'The first permanent bridge to link Buda and Pest.' },
      { name: "Fisherman's Bastion", blurb: 'A terrace of white towers with views of the river and the Parliament.' },
      { name: 'Buda Castle', blurb: 'The former royal palace at the top of the hill, now museums.' },
      { name: "St. Stephen's Basilica", blurb: 'The largest church in the city, with a viewing platform in the dome.' },
      { name: 'Széchenyi Thermal Bath', blurb: 'Thermal baths with open-air pools in the City Park.' },
    ],
  },
};

module.exports = { CITIES_EN };
