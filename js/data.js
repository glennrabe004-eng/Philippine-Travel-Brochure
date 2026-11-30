/**
 * Curated Editorial Data — Philippines Digital Travel Brochure
 * 16 Iconic Philippine Destinations across Luzon, Visayas, and Mindanao
 * Plus Sample Routes, Culinary Folio, Festivals Calendar, and Phrasebook.
 * Purely informational showcase content (zero booking or inquiry data).
 */

window.PHILIPPINES_BROCHURE = {
  destinations: [
    {
      id: 'palawan',
      plate: '01',
      name: 'Palawan',
      subtitle: 'Cathedrals of Limestone & Emerald Lagoons',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'MIMAROPA · Western Visayas Sea',
      coordinates: '11.1955° N, 119.4075° E',
      mapPos: { x: 148, y: 292 },
      bestTime: 'November – May',
      highlights: 'El Nido Karst Lagoons, Coron Reefs, Subterranean River',
      image: 'assets/palawan.jpg',
      imageCaption: 'Jagged karst cliffs enclosing a quiet turquoise lagoon in northern Palawan.',
      excerpt:
        'A sanctuary of ancient marble cliffs, hidden emerald coves, and reef-rimmed sandbars consistently hailed among the world’s finest islands.',
      overview:
        'Stretching southwest toward Borneo, Palawan feels like an untouched chapter of the archipelago. In El Nido and Coron, sheer black limestone walls rise abruptly from crystalline lagoons accessible only by narrow sea passages and traditional wooden outrigger bancas. Beneath the surface, thriving coral gardens and WWII wrecks create an extraordinary marine realm.',
      quickNote:
        'Accessible via direct flights from Manila and Cebu into Puerto Princesa, El Nido (Lio), or Busuanga (Coron).',
      attractions: [
        {
          title: 'Big & Small Lagoons, El Nido',
          detail: 'Paddle quietly by kayak through cathedral-like limestone channels into calm, emerald-green waters.'
        },
        {
          title: 'Kayangan Lake, Coron',
          detail: 'A dramatic karst amphitheater framing one of Asia’s clearest brackish lakes, reached via a scenic stone stairway.'
        },
        {
          title: 'Puerto Princesa Subterranean River',
          detail: 'A UNESCO World Heritage underground river winding beneath towering stalactite caverns directly into the sea.'
        },
        {
          title: 'Balabac Sandbars',
          detail: 'Remote southernmost islets fringed with powdery ivory sand and untouched turquoise shallows.'
        }
      ]
    },
    {
      id: 'boracay',
      plate: '02',
      name: 'Boracay',
      subtitle: 'Powdery Ivory Sands & Paraw Sunsets',
      category: 'Islands & Beaches',
      islandGroup: 'Visayas',
      region: 'Western Visayas · Aklan',
      coordinates: '11.9674° N, 121.9248° E',
      mapPos: { x: 215, y: 274 },
      bestTime: 'November – May',
      highlights: 'White Beach, Sunset Paraw Sailing, Puka Shell Beach',
      image: 'assets/boracay.jpg',
      imageCaption: 'Traditional paraw sailboats gliding across Boracay’s golden sunset horizon.',
      excerpt:
        'Four kilometers of flour-soft white coral sand meeting luminous turquoise shallows, framed every evening by billowing paraw sails at dusk.',
      overview:
        'Small enough to explore barefoot yet celebrated worldwide, Boracay is the archetype of the Philippine tropical shore. Its famed White Beach faces west, turning the sea into a mirror of amber and violet each evening, while quieter northern coves like Puka Shell Beach and Diniwid offer serene coastal retreats.',
      quickNote:
        'Reached via flights from Manila or Cebu to Caticlan (MPH), followed by a 15-minute boat transfer to the island.',
      attractions: [
        {
          title: 'White Beach Promenade',
          detail: 'Four kilometers of remarkably fine, cool-to-the-touch white sand bordered by swaying palms and crystal-clear shallows.'
        },
        {
          title: 'Sunset Paraw Sailing',
          detail: 'Glide silently along the coast aboard a traditional double-outrigger Visayan sailboat as the sky turns gold.'
        },
        {
          title: 'Puka Shell Beach',
          detail: 'A tranquil, unhurried stretch of shoreline on the island’s northern tip named for its naturally polished shells.'
        },
        {
          title: 'Bulabog Beach',
          detail: 'The breezy eastern shore known for dawn light and vibrant windsurfing and kiteboarding during the Amihan months.'
        }
      ]
    },
    {
      id: 'siargao',
      plate: '03',
      name: 'Siargao',
      subtitle: 'Palm-Clad Horizons & Pacific Swells',
      category: 'Islands & Beaches',
      islandGroup: 'Mindanao',
      region: 'Caraga · Northeastern Mindanao',
      coordinates: '9.8482° N, 126.0458° E',
      mapPos: { x: 332, y: 336 },
      bestTime: 'March – October',
      highlights: 'Cloud 9 Reef Break, Sugba Lagoon, Coconut Palm Canopy',
      image: 'assets/siargao.jpg',
      imageCaption: 'Endless coconut groves meeting warm Pacific swells along Siargao’s eastern coast.',
      excerpt:
        'A teardrop-shaped island defined by rolling emerald palm canopies, glassy tidal pools, and a slow, barefoot rhythm of coastal life.',
      overview:
        'Facing the open Philippine Sea, Siargao blends raw Pacific energy with serene island minimalism. Beyond its legendary reef breaks at Cloud 9, the island reveals vast mangrove forests, limestone lagoons, and quiet coastal roads lined with tens of thousands of swaying coconut palms.',
      quickNote:
        'Connected by daily regional flights from Manila and Cebu into Sayak Airport (IAO).',
      attractions: [
        {
          title: 'Cloud 9 Boardwalk',
          detail: 'An iconic timber pier extending over turquoise reef waves, beloved for golden sunrise walks and surf watching.'
        },
        {
          title: 'Sugba Lagoon',
          detail: 'A tranquil 4,000-hectare marine sanctuary tucked deep inside mangrove-lined karst hills in Del Carmen.'
        },
        {
          title: 'Magpupungko Rock Pools',
          detail: 'Natural emerald tidal pools carved into sculptural limestone formations revealed at low tide.'
        },
        {
          title: 'Maasin River & Palm View',
          detail: 'A serene turquoise river framed by dense tropical palms and a sweeping hillside overlook.'
        }
      ]
    },
    {
      id: 'camiguin',
      plate: '04',
      name: 'Camiguin',
      subtitle: 'The Volcanic Island Born of Fire',
      category: 'Islands & Beaches',
      islandGroup: 'Mindanao',
      region: 'Northern Mindanao',
      coordinates: '9.1732° N, 124.7299° E',
      mapPos: { x: 294, y: 364 },
      bestTime: 'March – August',
      highlights: 'White Island Sandbar, Sunken Cemetery, Mount Hibok-Hibok',
      image: 'assets/camiguin.jpg',
      imageCaption: 'The shifting ivory crescent of White Island framed by Camiguin’s lush volcanic peaks.',
      excerpt:
        'A pear-shaped volcanic sanctuary ringed by shifting white sandbars, mineral hot and cold springs, and coral-draped historic waters.',
      overview:
        'Home to seven volcanoes packed into a lush, tranquil island, Camiguin offers a rare harmony of dramatic mountain backdrops and luminous sea. Morning boat rides carry visitors to the powdery crescent of White Island sandbar, while inland roads wind past towering rainforest waterfalls, volcanic springs, and sweet lanzones orchards.',
      quickNote:
        'Accessible via short flights from Cebu into Camiguin Airport (CGM) or ferry from Balingoan, Misamis Oriental.',
      attractions: [
        {
          title: 'White Island Sandbar',
          detail: 'An uninhabited, tide-sculpted crescent of pure white sand offering panoramic views of Mount Hibok-Hibok.'
        },
        {
          title: 'The Sunken Cemetery',
          detail: 'A poetic coastal landmark marked by a giant cross rising from the sea above coral-covered 19th-century ruins.'
        },
        {
          title: 'Katibawasan Falls',
          detail: 'A soaring 70-meter ribbon of cool mountain water plunging into a fern-lined volcanic basin.'
        },
        {
          title: 'Mantigue Island Nature Park',
          detail: 'A small forested coral islet surrounded by a vibrant protected marine sanctuary.'
        }
      ]
    },
    {
      id: 'siquijor',
      plate: '05',
      name: 'Siquijor',
      subtitle: 'Mystic Waterfalls & Luminous Sunset Coves',
      category: 'Islands & Beaches',
      islandGroup: 'Visayas',
      hiddenGem: true,
      region: 'Central Visayas · Negros Island Region',
      coordinates: '9.1999° N, 123.5952° E',
      mapPos: { x: 254, y: 356 },
      bestTime: 'December – May',
      highlights: 'Cambugahay Falls, Paliton Beach, Century-Old Balete Tree',
      image: 'assets/siquijor.jpg',
      imageCaption: 'Multi-tiered turquoise spring pools of Cambugahay Falls tucked inside Siquijor’s forest.',
      excerpt:
        'Once called the "Island of Fire" for its firefly-lit shores, Siquijor charms with milky-blue tiered waterfalls, coral sanctuaries, and unhurried coastal roads.',
      overview:
        'Ringed by a single 72-kilometer coastal highway, Siquijor moves at a gentler pace than almost anywhere in the Visayas. Spend mornings swimming in the multi-tiered spring basins of Cambugahay Falls, wander past 19th-century coral-stone churches in Lazi, and watch the sun dissolve into the Sulu Sea from palm-lined Paliton Beach.',
      quickNote:
        'Reached via a scenic 45-minute fast ferry from Dumaguete City or direct ferry connections from Bohol and Cebu.',
      attractions: [
        {
          title: 'Cambugahay Falls, Lazi',
          detail: 'Three cascading tiers of refreshing milky-turquoise spring water framed by lush jungle vines and limestone pools.'
        },
        {
          title: 'Paliton Beach',
          detail: 'A serene, powdery white-sand cove lined with leaning coconut palms and renowned for vivid sunset skies.'
        },
        {
          title: 'San Isidro Labrador Church & Convent',
          detail: 'A majestic 19th-century coral-stone heritage complex—one of the largest wooden-and-stone convents in Asia.'
        },
        {
          title: 'Tubod Marine Sanctuary',
          detail: 'Effortless shore-entry snorkeling over thriving hard corals, giant clams, and vibrant reef fish.'
        }
      ]
    },
    {
      id: 'batanes',
      plate: '06',
      name: 'Batanes',
      subtitle: 'Windswept Pastures & Stone Lighthouses',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Cagayan Valley · Northernmost Luzon',
      coordinates: '20.4485° N, 121.9708° E',
      mapPos: { x: 215, y: 40 },
      bestTime: 'March – June',
      highlights: 'Racuh a Payaman Hills, Basco Lighthouse, Ivatan Stone Houses',
      image: 'assets/batanes.jpg',
      imageCaption: 'Emerald pastures of Marlboro Country overlooking the convergence of sea and sky.',
      excerpt:
        'The northernmost frontier of the Philippines—where emerald volcanic hills plunge into sapphire seas and centuries-old stone villages endure.',
      overview:
        'Unlike any other province in the archipelago, Batanes is a study in quiet drama and timeless resilience. Shaped by ocean winds and volcanic peaks, its rolling green pastures, boulder beaches, and limestone-and-cogongrass Ivatan homes embody a deep harmony between people and nature.',
      quickNote:
        'Reached via morning flights from Manila or Clark into Basco Airport (BSO), weather permitting.',
      attractions: [
        {
          title: 'Racuh a Payaman (Marlboro Country)',
          detail: 'Expansive communal grazing hills overlooking dramatic sea cliffs, Mount Iraya, and the Pacific horizon.'
        },
        {
          title: 'Basco Lighthouse at Naidi Hills',
          detail: 'A graceful white stone lighthouse offering unobstructed views of sunset over the West Philippine Sea.'
        },
        {
          title: 'Chavayan Village, Sabtang Island',
          detail: 'A preserved coastal hamlet of traditional thick-walled coral-and-limestone Ivatan heritage houses.'
        },
        {
          title: 'Valugan Boulder Beach',
          detail: 'A striking shoreline carpeted with smooth volcanic boulders polished by centuries of Pacific surf.'
        }
      ]
    },
    {
      id: 'banaue-sagada',
      plate: '07',
      name: 'Banaue & Sagada',
      subtitle: 'Ancient Rice Terraces & Misty Pine Highlands',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Cordillera · Northern Luzon',
      coordinates: '16.9240° N, 121.0558° E',
      mapPos: { x: 204, y: 120 },
      bestTime: 'November – May',
      highlights: 'Batad Amphitheater Terraces, Sea of Clouds, Echo Valley',
      image: 'assets/banaue.jpg',
      imageCaption: 'Two-thousand-year-old stone-walled rice terraces glowing in early morning highland mist.',
      excerpt:
        'Hand-carved mountain terraces sculpted over two millennia into the Cordillera peaks, paired with Sagada’s cool pine forests and cloud-kissed ridges.',
      overview:
        'High in the cool Cordillera mountains of northern Luzon lies one of humanity’s most extraordinary living landscapes. The UNESCO-listed Rice Terraces of Batad and Bangaan rise like green stone amphitheaters fed by ancient rainforest springs, while nearby Sagada invites quiet contemplation amid limestone caverns, pine-scented trails, and woven highland crafts.',
      quickNote:
        'Reached via scenic highland drives from Manila or Clark through Nueva Vizcaya or Baguio.',
      attractions: [
        {
          title: 'Batad Rice Terraces Amphitheater',
          detail: 'A breathtaking UNESCO World Heritage bowl of stone-walled terraces crafted by Ifugao ancestors.'
        },
        {
          title: 'Kiltepan & Marlboro Hills, Sagada',
          detail: 'High-altitude viewpoints famous for watching golden sunrise break over an endless sea of valley clouds.'
        },
        {
          title: 'Echo Valley & Hanging Coffins',
          detail: 'A serene pine-wooded gorge preserving centuries-old Igorot cliffside burial traditions.'
        },
        {
          title: 'Sumaguing Cave & Bomod-ok Falls',
          detail: 'Sculpted subterranean limestone chambers and a dramatic mountain waterfall reached via terraced village trails.'
        }
      ]
    },
    {
      id: 'baguio',
      plate: '08',
      name: 'Baguio',
      subtitle: 'Pine-Scented Ridges & Creative Highland Soul',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Cordillera · Benguet',
      coordinates: '16.4023° N, 120.5960° E',
      mapPos: { x: 186, y: 142 },
      bestTime: 'November – May',
      highlights: 'Burnham Park, BenCab Museum, Camp John Hay & Session Road',
      image: 'assets/baguio.jpg',
      imageCaption: 'Crisp highland air and tranquil waters at Baguio’s iconic Burnham Park lake.',
      excerpt:
        'The cool mountain retreat of Luzon—a UNESCO Creative City of Crafts and Folk Art wrapped in Benguet pines, highland art galleries, and fresh strawberry harvests.',
      overview:
        'Perched 1,500 meters above sea level in the Cordillera mountains, Baguio offers a refreshing contrast to the tropical lowlands. Morning mist drifts through century-old pine groves at Camp John Hay, contemporary Filipino masterworks fill the mountainside BenCab Museum, and vibrant artisan cafes line leafy hillside neighborhoods.',
      quickNote:
        'Accessible via a scenic four-to-five-hour highway drive north from Manila along TPLEX and Marcos Highway.',
      attractions: [
        {
          title: 'BenCab Museum',
          detail: 'A sunlit hillside gallery housing National Artist Benedicto Cabrera’s works and rare Cordillera ethnographic art.'
        },
        {
          title: 'Burnham Park & Session Road',
          detail: 'The historic heart of Baguio, pairing tranquil lakeside paths with heritage bakeries and artisanal coffee houses.'
        },
        {
          title: 'Camp John Hay Pine Forest',
          detail: 'Crisp mountain walking trails winding beneath towering Benguet pines and historic timber architecture.'
        },
        {
          title: 'Tam-awan Village & Ili-Likha',
          detail: 'Reconstructed Ifugao huts and whimsical artist spaces celebrating Cordillera weaving, carving, and folk music.'
        }
      ]
    },
    {
      id: 'vigan',
      plate: '09',
      name: 'Vigan',
      subtitle: 'Cobblestone Mansions & Timeless Kalesas',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Ilocos Sur · Northern Luzon',
      coordinates: '17.5747° N, 120.3869° E',
      mapPos: { x: 170, y: 104 },
      bestTime: 'November – April',
      highlights: 'Calle Crisologo, Syquia Mansion, Burnay Earthenware Kilns',
      image: 'assets/vigan.jpg',
      imageCaption: 'Early morning sunlight illuminating the Spanish-Filipino facades of Calle Crisologo.',
      excerpt:
        'Asia’s finest surviving Spanish-colonial town—a UNESCO World Heritage treasure of capiz-windowed mansions, terracotta roofs, and horse-drawn carriages.',
      overview:
        'Stepping onto Vigan’s Calle Crisologo at dawn feels like turning back four centuries. Founded in the 16th century, this UNESCO World Heritage city fuses Ilocano, Chinese, and Spanish architectural artistry into a living heritage district famous for hand-thrown burnay clay jars, abel handloom textiles, and savory Ilocano fare.',
      quickNote:
        'Accessible via flights to Laoag (LAO) or scenic coastal drives along the Ilocos highway from Manila.',
      attractions: [
        {
          title: 'Calle Crisologo Heritage Walk',
          detail: 'A pedestrian-only cobblestone boulevard lined with glowing lanterns, ancestral bahay na bato homes, and kalesas.'
        },
        {
          title: 'Pagburnayan Pottery Kilns',
          detail: 'Historic dragon-kiln workshops where master artisans still shape traditional burnay earthenware jars by hand.'
        },
        {
          title: 'Bantay Bell Tower',
          detail: 'A 1591 brick watchtower perched on a hill overlooking Vigan’s terracotta rooftops and the Cordillera foothills.'
        },
        {
          title: 'Plaza Salcedo & St. Paul Cathedral',
          detail: 'An elegant baroque civic square anchoring the historic heart of Ilocos Sur.'
        }
      ]
    },
    {
      id: 'albay',
      plate: '10',
      name: 'Albay (Mayon)',
      subtitle: 'The Perfect Cone & Bicolano Fire',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Bicol Region · Southern Luzon',
      coordinates: '13.2548° N, 123.6861° E',
      mapPos: { x: 256, y: 226 },
      bestTime: 'March – May',
      highlights: 'Mayon Volcano, Cagsawa Ruins, Sumlang Lake & Bicol Cuisine',
      image: 'assets/albay.jpg',
      imageCaption: 'The symmetrical silhouette of Mayon Volcano rising behind the historic stone belfry of Cagsawa Ruins.',
      excerpt:
        'Dominated by the world’s most symmetrical volcanic cone, Albay pairs dramatic lava-sculpted vistas with centuries-old stone churches and rich coconut-and-chili Bicolano gastronomy.',
      overview:
        'Rising 2,463 meters straight from the coastal plain of Bicol, Mount Mayon is one of the most iconic natural silhouettes in Asia. Across Daraga and Legazpi, quiet heritage bell towers, bamboo-raft lakes, and hilltop chapels frame unforgettable sunrise views of the volcano—accompanied by creamy laing, Bicol Express, and heirloom sili ice cream.',
      quickNote:
        'Served by daily flights from Manila and Cebu into Bicol International Airport (DRP) in Daraga, Albay.',
      attractions: [
        {
          title: 'Cagsawa Ruins Park',
          detail: 'The iconic 18th-century Franciscan belfry standing peacefully in the foreground of Mayon’s sweeping slopes.'
        },
        {
          title: 'Daraga Church (Nuestra Señora de la Porteria)',
          detail: 'A 1773 hilltop volcanic-stone baroque church offering commanding panoramas of Albay Gulf and Mayon.'
        },
        {
          title: 'Sumlang Lake',
          detail: 'A tranquil reed-lined lake where handcrafted abaca lounges float over mirror reflections of the volcano.'
        },
        {
          title: 'Bicolano Culinary Trail',
          detail: 'Savor slow-simmered coconut milk dishes, crispy pili nuts, and signature chili-infused regional delicacies.'
        }
      ]
    },
    {
      id: 'bohol',
      plate: '11',
      name: 'Bohol',
      subtitle: 'Geological Wonders & Ancient River Valleys',
      category: 'Highlands & Heritage',
      islandGroup: 'Visayas',
      region: 'Central Visayas',
      coordinates: '9.8500° N, 124.1435° E',
      mapPos: { x: 280, y: 332 },
      bestTime: 'December – May',
      highlights: 'Chocolate Hills, Tarsier Sanctuary, Loboc River & Panglao',
      image: 'assets/bohol.jpg',
      imageCaption: 'Golden-hour light sweeping across the symmetrical karst mounds of the Chocolate Hills.',
      excerpt:
        'Home to over a thousand symmetrical limestone hills, emerald river canyons, centuries-old coral churches, and the world’s smallest primates.',
      overview:
        'Bohol weaves together rare natural geology and serene heritage landscapes. Its UNESCO Global Geopark encompasses more than 1,200 conical Chocolate Hills that shift from lush green to warm cocoa brown in the dry season, while nearby forests shelter the nocturnal Philippine tarsier and centuries-old stone churches stand watch over quiet plazas.',
      quickNote:
        'Accessible via Bohol–Panglao International Airport (TAG) or a scenic two-hour fast ferry from Cebu City.',
      attractions: [
        {
          title: 'The Chocolate Hills, Carmen',
          detail: 'Over 1,260 remarkably symmetrical karst mounds stretching to the horizon across Bohol’s central plateau.'
        },
        {
          title: 'Philippine Tarsier Sanctuary, Corella',
          detail: 'A quiet, protected forest reserve dedicated to the conservation of the wide-eyed, palm-sized Philippine tarsier.'
        },
        {
          title: 'Baclayon Church',
          detail: 'One of the oldest coral-stone churches in the Philippines, showcasing centuries of Visayan craftsmanship.'
        },
        {
          title: 'Loboc River & Bilar Man-Made Forest',
          detail: 'A winding jade river bordered by nipa palms leading toward a cool, cathedral-like canopy of mahogany trees.'
        }
      ]
    },
    {
      id: 'cebu',
      plate: '12',
      name: 'Cebu',
      subtitle: 'Turquoise Cascades & The Queen City’s Table',
      category: 'Culture & Gastronomy',
      islandGroup: 'Visayas',
      region: 'Central Visayas',
      coordinates: '10.3157° N, 123.8854° E',
      mapPos: { x: 266, y: 312 },
      bestTime: 'January – May',
      highlights: 'Kawasan Falls, Heritage Plaza, Cebuano Culinary Craft',
      image: 'assets/cebu.jpg',
      imageCaption: 'Milky-turquoise waters of Kawasan Falls framed by mossy limestone walls in Badian.',
      excerpt:
        'The cultural heartbeat of the Visayas, where five centuries of maritime history meet luminous rainforest waterfalls and celebrated culinary traditions.',
      overview:
        'Cebu effortlessly bridges vibrant heritage and untamed nature. In the historic core of Cebu City, 16th-century shrines and ancestral mansions sit steps away from bustling markets serving world-renowned Cebuano lechon, kinilaw, and heirloom sweets. Hours south, misty limestone canyons give way to Kawasan’s luminescent turquoise cascades and vibrant coral walls.',
      quickNote:
        'Served by Mactan–Cebu International Airport (CEB), the archipelago’s premier Visayan gateway.',
      attractions: [
        {
          title: 'Kawasan Falls, Badian',
          detail: 'A three-tiered jungle waterfall renowned for its striking milky-turquoise mineral pools and limestone gorge.'
        },
        {
          title: 'Basilica Minore del Santo Niño & Magellan’s Cross',
          detail: 'The oldest Roman Catholic church in the Philippines and a foundational landmark of Cebuano heritage.'
        },
        {
          title: 'Cebuano Culinary Heritage',
          detail: 'From slow-roasted herb-stuffed lechon in Carcar to fresh sea-to-table sutukil along the Mactan coast.'
        },
        {
          title: 'Moalboal & Pescador Reef',
          detail: 'Dramatic underwater coral drop-offs famous for shimmering schools of millions of sardines just offshore.'
        }
      ]
    },
    {
      id: 'iloilo',
      plate: '13',
      name: 'Iloilo',
      subtitle: 'Baroque Heritage & UNESCO City of Gastronomy',
      category: 'Culture & Gastronomy',
      islandGroup: 'Visayas',
      region: 'Western Visayas · Panay Island',
      coordinates: '10.7202° N, 122.5621° E',
      mapPos: { x: 226, y: 298 },
      bestTime: 'December – May',
      highlights: 'Miagao Baroque Church, La Paz Batchoy, Esplanade & Mansions',
      image: 'assets/iloilo.jpg',
      imageCaption: 'The intricately carved ochre coral-stone facade of UNESCO-listed Miagao Church.',
      excerpt:
        'Recognized by UNESCO as a Creative City of Gastronomy, Iloilo enchants with leafy riverside esplanades, ancestral mansions, and deeply comforting Ilonggo flavors.',
      overview:
        'Known for the gentle cadence of its Hiligaynon language and refined culinary soul, Iloilo pairs graceful heritage architecture with one of Southeast Asia’s richest food cultures. Stroll along the Iloilo River Esplanade, admire the tropical baroque carvings of Miagao Church, and savor steaming bowls of La Paz Batchoy, Pancit Molo, and heirloom patisserie.',
      quickNote:
        'Connected by frequent daily flights from Manila, Cebu, and Davao into Iloilo International Airport (ILO).',
      attractions: [
        {
          title: 'Miagao Church (Sto. Tomas de Villanueva)',
          detail: 'A 1797 UNESCO World Heritage fortress-church celebrated for its ochre limestone facade carved with tropical palms.'
        },
        {
          title: 'La Paz Public Market & Ilonggo Table',
          detail: 'The historic birthplace of savory La Paz Batchoy, delicate Pancit Molo dumplings, and traditional native coffee.'
        },
        {
          title: 'Calle Real & Jaro Ancestral Mansions',
          detail: 'Restored Beaux-Arts and Art Deco commercial facades alongside grand 19th-century sugar-baron estates.'
        },
        {
          title: 'Islas de Gigantes',
          detail: 'A northern archipelago of dramatic karst islands, saltwater lagoons, and abundant fresh scallops.'
        }
      ]
    },
    {
      id: 'bacolod',
      plate: '14',
      name: 'Bacolod',
      subtitle: 'The City of Smiles, Sugar Heritage & Inasal',
      category: 'Culture & Gastronomy',
      islandGroup: 'Visayas',
      region: 'Negros Occidental · Western Visayas',
      coordinates: '10.6765° N, 122.9509° E',
      mapPos: { x: 244, y: 314 },
      bestTime: 'October – May',
      highlights: 'The Ruins in Talisay, Chicken Inasal, Silay Heritage Houses',
      image: 'assets/bacolod.jpg',
      imageCaption: 'The romantic Italianate stone arches of The Ruins glowing at golden hour in Talisay, Negros Occidental.',
      excerpt:
        'Gracious ancestral sugar-baron estates, world-famous charcoal-grilled Chicken Inasal, heirloom pastries, and the radiant joy of the MassKara Festival.',
      overview:
        'Bacolod and neighboring Silay preserve one of the most romantic chapters of Philippine heritage. Surrounded by emerald sugarcane fields beneath Mount Kanlaon, the region invites leisurely afternoons wandering 1920s ancestral mansions, admiring the timeless concrete skeleton of The Ruins at twilight, and dining on smoky annatto-basted inasal and piaya.',
      quickNote:
        'Served by Bacolod–Silay International Airport (BCD) and a quick one-hour fast ferry across the Guimaras Strait from Iloilo.',
      attractions: [
        {
          title: 'The Ruins, Talisay',
          detail: 'The poetic early-1900s Italianate mansion shell set amid manicured gardens, bathed in warm amber light at dusk.'
        },
        {
          title: 'Silay Heritage District',
          detail: 'Known as the "Paris of Negros," home to over thirty preserved turn-of-the-century lifestyle houses and museums.'
        },
        {
          title: 'Manokan Country & Negrense Sweets',
          detail: 'Authentic charcoal-grilled Bacolod Chicken Inasal, rich Cansi beef soup, warm piaya, and heirloom cakes.'
        },
        {
          title: 'Lakawon Island & Mambukal Mountain Resort',
          detail: 'Choose between a breezy white-sand northern islet or misty volcanic hot springs and waterfalls on Mount Kanlaon.'
        }
      ]
    },
    {
      id: 'davao',
      plate: '15',
      name: 'Davao',
      subtitle: 'Shadow of Mount Apo & Artisanal Cacao',
      category: 'Culture & Gastronomy',
      islandGroup: 'Mindanao',
      region: 'Davao Region · Southern Mindanao',
      coordinates: '7.1907° N, 125.4553° E',
      mapPos: { x: 314, y: 422 },
      bestTime: 'February – September',
      highlights: 'Mount Apo Highlands, Philippine Eagle Center, Malagos Cacao',
      image: 'assets/davao.jpg',
      imageCaption: 'Majestic Mount Apo rising above Mindanao’s lush highland forests and cloud-kissed ridges.',
      excerpt:
        'Crowned by the nation’s highest peak, Davao unites highland biodiversity, single-origin tree-to-bar cacao craft, and vibrant Mindanaoan heritage.',
      overview:
        'Stretching from the coral waters of Samal Island to the misty slopes of Mount Apo, Davao celebrates the rich abundance of Mindanao. It is the home of the critically endangered Philippine Eagle, world-acclaimed single-origin Malagos chocolate, fragrant durian harvests, and the colorful Kadayawan cultural tapestry of eleven indigenous tribes.',
      quickNote:
        'Served directly by Francisco Bangoy International Airport (DVO) with flights from Manila, Cebu, and regional hubs.',
      attractions: [
        {
          title: 'Mount Apo Natural Park',
          detail: 'At 2,954 meters, the Philippines’ tallest peak towers over mossy cloud forests, highland lakes, and endemic orchids.'
        },
        {
          title: 'Philippine Eagle Center, Malagos',
          detail: 'A lush rainforest conservation sanctuary dedicated to the majestic, endemic Philippine Eagle.'
        },
        {
          title: 'Davao Tree-to-Bar Cacao & Fruit Culture',
          detail: 'Explore award-winning heirloom cacao estates, artisanal tablea chocolate houses, and tropical highland orchards.'
        },
        {
          title: 'Island Garden City of Samal',
          detail: 'Just minutes across the gulf, offering tranquil turquoise coves, coral gardens, and shaded coastal shorelines.'
        }
      ]
    },
    {
      id: 'intramuros',
      plate: '16',
      name: 'Intramuros Manila',
      subtitle: 'The Walled City of Cobblestones & Memory',
      category: 'Culture & Gastronomy',
      islandGroup: 'Luzon',
      region: 'Metro Manila · Luzon',
      coordinates: '14.5896° N, 120.9747° E',
      mapPos: { x: 185, y: 185 },
      bestTime: 'November – March',
      highlights: 'San Agustin Church, Fort Santiago, Casa Manila & Binondo',
      image: 'assets/intramuros.jpg',
      imageCaption: 'Late-afternoon sunlight casting long shadows along Intramuros’s historic stone streets.',
      excerpt:
        'Four centuries of architectural poetry enclosed within moss-draped ramparts—where capiz windows, baroque churches, and historic flavors endure.',
      overview:
        'Founded in 1571 along the Pasig River, Intramuros preserves the atmospheric soul of Old Manila. Walk its cobblestone lanes past carved bahay na bato balconies, courtyard galleries, and the UNESCO-listed San Agustin Church, before crossing the river into Binondo—the world’s oldest Chinatown—for an unforgettable culinary promenade.',
      quickNote:
        'Located in the historic heart of Manila, best explored on foot or by bamboo bicycle in the late afternoon.',
      attractions: [
        {
          title: 'San Agustin Church & Museum',
          detail: 'A 1607 UNESCO World Heritage baroque church famed for its trompe-l’œil ceiling and tranquil cloister.'
        },
        {
          title: 'Fort Santiago',
          detail: 'A 16th-century stone citadel overlooking Manila Bay, steeped in national history and manicured gardens.'
        },
        {
          title: 'Casa Manila & Plaza San Luis',
          detail: 'A meticulously curated 19th-century lifestyle museum celebrating Filipino-Spanish architecture and craftsmanship.'
        },
        {
          title: 'Old Manila & Binondo Gastronomy',
          detail: 'Heirloom Filipino dining rooms, artisanal tsokolate cafes, and generations-old culinary institutions across the Pasig.'
        }
      ]
    }
  ],

  sampleRoutes: [
    {
      number: 'Route I',
      duration: '8–10 Days',
      title: 'Northern Luzon Heritage & Highlands',
      subtitle: 'Walled citadels, pine ridges, ancient rice terraces, and Pacific cliffs.',
      summary:
        'Begin in Manila’s 16th-century Intramuros, climb to Baguio’s pine forests and Banaue’s misty terraces, stroll Vigan’s lantern-lit Calle Crisologo, and finish on Batanes’s windswept northern cliffs.',
      stops: ['intramuros', 'baguio', 'banaue-sagada', 'vigan', 'batanes']
    },
    {
      number: 'Route II',
      duration: '8–10 Days',
      title: 'The Grand Visayan Heritage & Island Loop',
      subtitle: 'Baroque heritage, misty waterfalls, sugar estates, and golden paraw horizons.',
      summary:
        'Connect Cebu’s waterfalls and Bohol’s Chocolate Hills with Siquijor’s mystic springs, then cross to Bacolod’s ancestral mansions, Iloilo’s UNESCO gastronomy, and Boracay’s White Beach.',
      stops: ['cebu', 'bohol', 'siquijor', 'bacolod', 'iloilo', 'boracay']
    },
    {
      number: 'Route III',
      duration: '8–10 Days',
      title: 'Volcanoes, Lagoons & Southern Horizons',
      subtitle: 'Mayon’s perfect cone, limestone cathedrals, volcanic sandbars, and Mount Apo.',
      summary:
        'Pair Albay’s dramatic volcanic silhouette with Palawan’s emerald karst lagoons, Camiguin’s shifting White Island sandbar, Siargao’s Pacific palms, and Davao’s rainforest cacao highlands.',
      stops: ['albay', 'palawan', 'camiguin', 'siargao', 'davao']
    }
  ],

  gastronomy: [
    {
      dish: 'Cebu Lechon',
      origin: 'Cebu · Central Visayas',
      tag: 'Celebration Classic',
      destinationId: 'cebu',
      whereToTry: 'Carcar Public Market & Cebu City Heritage Kitchens',
      bestPairing: 'Hanging rice (puso) & spiced sukang pinakurat',
      note: 'Slow-roasted over glowing embers with lemongrass, scallions, and garlic—famed for its glass-crisp skin and aromatic, savory meat.'
    },
    {
      dish: 'La Paz Batchoy',
      origin: 'Iloilo · Western Visayas',
      tag: 'UNESCO Gastronomy',
      destinationId: 'iloilo',
      whereToTry: 'La Paz Public Market, Iloilo City',
      bestPairing: 'Warm puto rice cakes & freshly brewed native coffee',
      note: 'A deeply comforting Ilonggo noodle soup simmered with slow-braised broth, guinamos shrimp paste, fresh egg noodles, and golden chicharon.'
    },
    {
      dish: 'Bacolod Chicken Inasal',
      origin: 'Bacolod · Negros Occidental',
      tag: 'Charcoal Craft',
      destinationId: 'bacolod',
      whereToTry: 'Manokan Country & Lacson Street, Bacolod',
      bestPairing: 'Garlic rice drizzled with annatto oil & calamansi-soy dip',
      note: 'Marinated in calamansi, lemongrass, ginger, and cane vinegar, then flame-grilled and brushed with fragrant annatto oil.'
    },
    {
      dish: 'Ilocos Empanada',
      origin: 'Vigan · Northern Luzon',
      tag: 'Heritage Street Craft',
      destinationId: 'vigan',
      whereToTry: 'Plaza Burgos beside Calle Crisologo, Vigan',
      bestPairing: 'Aged sugarcane sukang Iloko & crisp Vigan okoy',
      note: 'Crisp annatto-tinted rice-flour pastry folded around garlicky Vigan longganisa, grated green papaya, and farm egg, served with sukang Iloko.'
    },
    {
      dish: 'Bicol Express & Laing',
      origin: 'Albay · Bicol Region',
      tag: 'Volcanic Spice',
      destinationId: 'albay',
      whereToTry: 'Daraga & Legazpi Culinary Houses overlooking Mayon',
      bestPairing: 'Steamed white rice & signature Albay sili ice cream',
      note: 'Velvety heirloom dishes slow-simmered in freshly pressed coconut cream, aromatic lemongrass, and bright Bicolano chilies.'
    },
    {
      dish: 'Malagos Tablea & Halo-Halo',
      origin: 'Davao & Archipelago-Wide',
      tag: 'Artisanal Finale',
      destinationId: 'davao',
      whereToTry: 'Malagos Cacao Estates, Davao Highlands',
      bestPairing: 'Roasted cacao nibs & fresh Mindanao tropical fruits',
      note: 'Single-origin Davao tree-to-bar cacao alongside fine shaved ice layered with purple ube halaya, leche flan, and chilled cream.'
    }
  ],

  festivals: [
    {
      month: 'January',
      name: 'Sinulog Festival',
      location: 'Cebu City',
      destinationId: 'cebu',
      festivalHighlight: 'Fluvial Procession & Grand Sinulog Street Parade',
      bestSpot: 'Basilica Minore del Santo Niño & Fuente Osmeña',
      detail: 'A grand cultural celebration honoring the Santo Niño with rhythmic drumbeats, river processions, and radiant street choreography.'
    },
    {
      month: 'February',
      name: 'Panagbenga Festival',
      location: 'Baguio · Cordillera',
      destinationId: 'baguio',
      festivalHighlight: 'Grand Floral Float Parade & Highland Street Dances',
      bestSpot: 'Session Road, Burnham Park & Melvin Jones Grandstand',
      detail: 'The "Season of Blooming" fills the cool pine highlands with monumental botanical floats and vibrant Cordillera dances.'
    },
    {
      month: 'May',
      name: 'Manggahan & Pahiyas Harvests',
      location: 'Guimaras & Quezon',
      destinationId: 'guimaras',
      festivalHighlight: 'Golden Mango Harvest, Kiping Houses & Cultural Parades',
      bestSpot: 'Jordan Capitol Grounds, Guimaras & Heritage Plazas',
      detail: 'Celebrating the archipelago’s sweetest May harvests—from Guimaras’s famed honey-sweet mangoes to multicolored kiping rice-wafer facades.'
    },
    {
      month: 'August',
      name: 'Kadayawan Festival',
      location: 'Davao · Mindanao',
      destinationId: 'davao',
      festivalHighlight: 'Indak-Indak Tribal Dance & Pamulak Floral Parade',
      bestSpot: 'San Pedro Square & Magsaysay Park, Davao City',
      detail: 'A joyful thanksgiving of eleven indigenous Mindanao tribes featuring woven textiles, tribal music, and abundant tropical fruit harvests.'
    },
    {
      month: 'October',
      name: 'MassKara Festival',
      location: 'Bacolod · Negros',
      destinationId: 'bacolod',
      festivalHighlight: 'Electric MassKara Night Parade & Smiling Mask Dance',
      bestSpot: 'Bacolod Public Plaza & Lacson Tourism Strip',
      detail: 'The City of Smiles erupts with intricately painted smiling masks, electric brass rhythms, and warm Negrense hospitality.'
    },
    {
      month: 'December',
      name: 'Giant Lantern & Simbang Gabi',
      location: 'Central Luzon & Old Manila',
      destinationId: 'intramuros',
      festivalHighlight: 'Kaleidoscopic Parol Lanterns & Dawn Heritage Masses',
      bestSpot: 'San Agustin Church, Intramuros & Pampanga Lantern Grounds',
      detail: 'Towering kaleidoscopic parol lanterns and candlelit historic churches illuminate the festive Filipino Christmas season.'
    }
  ],

  phrases: [
    {
      phrase: 'Mabuhay!',
      pronunciation: 'mah-BOO-hai',
      meaning: 'Welcome / Long live — a warm traditional greeting of celebration.'
    },
    {
      phrase: 'Magandang araw',
      pronunciation: 'mah-gahn-DAHNG AH-row',
      meaning: 'Good day — a polite greeting suitable anytime from morning to afternoon.'
    },
    {
      phrase: 'Salamat po',
      pronunciation: 'sah-LAH-maht poh',
      meaning: 'Thank you (respectful) — adding "po" conveys warmth and courtesy.'
    },
    {
      phrase: 'Masarap!',
      pronunciation: 'mah-sah-RAHP',
      meaning: 'Delicious! — the highest compliment at any Filipino table.'
    },
    {
      phrase: 'Ingat po',
      pronunciation: 'EE-ngaht poh',
      meaning: 'Take care — warmly exchanged when parting ways or setting off on a journey.'
    },
    {
      phrase: 'Paalam',
      pronunciation: 'pah-AH-lahm',
      meaning: 'Farewell — until the islands welcome you back again.'
    }
  ],

  reelScenes: [
    {
      chapter: 'Prologue',
      title: 'The Archipelago of 7,641 Islands',
      location: 'El Nido, Palawan',
      caption: 'Where towering karst cliffs guard tranquil emerald lagoons and wooden bancas drift with the tide.',
      image: 'assets/hero-lagoon.jpg'
    },
    {
      chapter: 'Chapter I',
      title: 'Cathedrals of Limestone',
      location: 'Coron & El Nido, Palawan',
      caption: 'Sunlit turquoise waters and ancient coral reefs sculpted across millennia.',
      image: 'assets/palawan.jpg'
    },
    {
      chapter: 'Chapter II',
      title: 'Golden Paraw Horizons',
      location: 'White Beach, Boracay',
      caption: 'Powdery ivory sands and billowing sails silhouetted against an amber Visayan dusk.',
      image: 'assets/boracay.jpg'
    },
    {
      chapter: 'Chapter III',
      title: 'The Perfect Volcanic Cone',
      location: 'Cagsawa & Mayon, Albay',
      caption: 'Centuries-old stone ruins standing quietly beneath Bicol’s symmetrical mountain skyline.',
      image: 'assets/albay.jpg'
    },
    {
      chapter: 'Chapter IV',
      title: 'Where Highlands Meet the Pacific',
      location: 'Basco & Sabtang, Batanes',
      caption: 'Rolling emerald pastures, windswept cliffs, and timeless Ivatan stone lighthouses.',
      image: 'assets/batanes.jpg'
    },
    {
      chapter: 'Chapter V',
      title: 'Stairways to the Sky',
      location: 'Batad & Banaue, Cordillera',
      caption: 'Two-thousand-year-old stone-walled rice terraces glowing beneath highland mist.',
      image: 'assets/banaue.jpg'
    },
    {
      chapter: 'Chapter VI',
      title: 'Cobblestones & Sugar Heritage',
      location: 'Vigan & Bacolod',
      caption: 'Lantern-lit ancestral avenues and romantic stone arches glowing at twilight.',
      image: 'assets/vigan.jpg'
    },
    {
      chapter: 'Chapter VII',
      title: 'Cascades & Mystic Springs',
      location: 'Siquijor, Cebu & Bohol',
      caption: 'Luminous jungle waterfalls, coral-stone churches, and over a thousand symmetrical hills.',
      image: 'assets/siquijor.jpg'
    },
    {
      chapter: 'Chapter VIII',
      title: 'Emerald Palms & Southern Peaks',
      location: 'Siargao, Camiguin & Davao',
      caption: 'Endless coconut canopies, shifting volcanic sandbars, and majestic Mount Apo.',
      image: 'assets/davao.jpg'
    },
    {
      chapter: 'Epilogue',
      title: 'The Walled City at Dusk',
      location: 'Intramuros, Manila',
      caption: 'Experience more. Feel more. Philippines.',
      image: 'assets/intramuros.jpg'
    }
  ]
};
