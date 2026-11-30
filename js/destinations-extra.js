/**
 * Extended Curated Destinations (Plates 17–50)
 * Includes the remaining 19 of the Top 20 Hidden & Underrated Tourist Spots
 * in the Philippines (alongside Siquijor, Plate 05) plus 15 Famous Philippine Icons.
 */

(() => {
  'use strict';

  const extraDestinations = [
    /* ========================================================================
       TOP 20 HIDDEN & UNDERRATED TOURIST SPOTS (19 New + Siquijor = 20 Total)
       ======================================================================== */
    {
      id: 'abra',
      plate: '17',
      name: 'Abra',
      subtitle: 'Terraced Limestone Cascades & River Valleys',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'Cordillera · Northern Luzon',
      coordinates: '17.5951° N, 120.7983° E',
      mapPos: { x: 186, y: 102 },
      bestTime: 'July – November (Kaparkan) · Nov – May (Heritage)',
      highlights: 'Kaparkan Falls, Tangadan Tunnel, Tayum Church & Gabriella Silang Heritage',
      image: 'assets/abra.jpg',
      imageCaption: 'Lush mountain valleys and terraced waterfalls tucked deep inside Abra.',
      excerpt:
        'A secluded Cordillera gem famed for the surreal travertine pools of Kaparkan Falls, colonial-era brick churches, and sweeping Abra River gorges.',
      overview:
        'Surrounded by the Cordillera Central and Ilocos mountain ranges, Abra remains one of northern Luzon’s least-crowded treasures. Its crown jewel, Kaparkan Falls in Tineg, spills across multi-level limestone terraces like a living jungle amphitheater during the rainy months, while historic towns like Bangued and Tayum preserve quiet 19th-century heritage.',
      quickNote:
        'Accessible by land from Vigan (1.5 hours) through the scenic Tangadan Tunnel along the Abra River.',
      attractions: [
        { title: 'Kaparkan Falls, Tineg', detail: 'A surreal multi-tiered travertine limestone waterfall cascading through remote highland forest.' },
        { title: 'Santa Catalina de Alejandria Church, Tayum', detail: 'A 19th-century baroque brick church declared a National Cultural Treasure.' },
        { title: 'Gabriela Silang Memorial Park', detail: 'A hillside viewpoint in Bangued honoring the revolutionary heroine amid rolling valleys.' }
      ]
    },
    {
      id: 'bontoc',
      plate: '18',
      name: 'Bontoc',
      subtitle: 'Misty Rice Amphitheaters & Igorot Heritage',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'Mountain Province · Cordillera',
      coordinates: '17.0908° N, 120.9765° E',
      mapPos: { x: 198, y: 112 },
      bestTime: 'November – May',
      highlights: 'Maligcong Rice Terraces, Mount Kupapey, Bontoc Museum',
      image: 'assets/bontoc.jpg',
      imageCaption: 'Sunrise mist drifting over the stone-walled Maligcong Rice Terraces in Bontoc.',
      excerpt:
        'Perched along the Chico River, Bontoc pairs the serene Maligcong Rice Terraces and Mount Kupapey sea of clouds with rich Igorot cultural heritage.',
      overview:
        'Often passed through on the way to Sagada, Bontoc rewards unhurried travelers with some of the Cordillera’s most authentic mountain vistas. Hike up Mount Kupapey before dawn to watch golden light illuminate the emerald terraced bowl of Maligcong below, then explore the storied artifacts and woven textiles of the Bontoc Museum.',
      quickNote:
        'Located along the scenic Halsema Highway, roughly 45 minutes from Sagada and 2 hours from Banaue.',
      attractions: [
        { title: 'Maligcong Rice Terraces', detail: 'A tranquil amphitheater of ancient stone-walled terraces nestled beneath misty Cordillera ridges.' },
        { title: 'Mount Kupapey Sunrise Ridge', detail: 'An accessible summit trek offering panoramic views of Maligcong’s terraces and rolling sea of clouds.' },
        { title: 'Bontoc Museum', detail: 'Curated ethnography, vintage photographs, and traditional Igorot village houses preserving highland memory.' }
      ]
    },
    {
      id: 'quirino',
      plate: '19',
      name: 'Quirino',
      subtitle: 'Emerald River Rapids & Limestone Caverns',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'Cagayan Valley · Northeastern Luzon',
      coordinates: '16.2700° N, 121.5370° E',
      mapPos: { x: 222, y: 144 },
      bestTime: 'November – May',
      highlights: 'Governor’s Rapids, Aglipay Caves, Nagbukel & Landingan Viewpoint',
      image: 'assets/quirino.jpg',
      imageCaption: 'Towering limestone cliffs framing the turquoise waters of Quirino’s river valleys.',
      excerpt:
        'A quiet eco-adventure sanctuary in the Sierra Madre foothills where dramatic marble cliffs tower over emerald Cagayan River rapids and subterranean caves.',
      overview:
        'Tucked between Aurora and Nueva Vizcaya, Quirino is a haven for slow nature immersion. Drift by boat through the sheer limestone walls of Governor’s Rapids in Maddela, explore the cathedral-like chambers of Aglipay Caves, and gaze across untouched Sierra Madre peaks from Landingan Viewpoint.',
      quickNote:
        'Reached via scenic overland travel from Manila (6–7 hours) or via Cauayan Airport (CYZ) in Isabela.',
      attractions: [
        { title: 'Governor’s Rapids, Maddela', detail: 'Emerald river waters winding past dramatic karst rock formations ideal for bamboo rafting and kayaking.' },
        { title: 'Aglipay Caves & Campsite', detail: 'A sprawling network of 37 interconnected limestone caverns with shimmering stalactites and forest trails.' },
        { title: 'Landingan Viewpoint, Nagtipunan', detail: 'Sweeping mountain panoramas overlooking the Sierra Madre range and winding Cagayan River.' }
      ]
    },
    {
      id: 'jomalig',
      plate: '20',
      name: 'Jomalig Island',
      subtitle: 'Golden Sands & Solitude in the Pacific',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'Quezon Province · Polillo Group',
      coordinates: '14.6968° N, 122.3822° E',
      mapPos: { x: 238, y: 184 },
      bestTime: 'March – June',
      highlights: 'Salibungot Golden Beach, Kanaway Sandbar, Lingayen Cove',
      image: 'assets/jomalig.jpg',
      imageCaption: 'Golden-hued sandbars and tranquil agoho pine-lined shores on Jomalig Island.',
      excerpt:
        'An off-the-grid Pacific island in Quezon celebrated for its warm golden-amber sands, sculpted rock coves, and barefoot island tranquility.',
      overview:
        'Far from busy beach strips, Jomalig Island rewards adventurous travelers with miles of untouched golden coastline fringed by swaying agoho pines and turquoise shallows. At low tide, dramatic sandbars and turquoise tidal pools emerge along Kanaway and Little Boracay.',
      quickNote:
        'Accessible by sea from Real Port in Quezon Province (4–5 hours depending on sea conditions).',
      attractions: [
        { title: 'Salibungot Beach', detail: 'Long, peaceful stretches of warm golden sand bordered by tall agoho trees and calm emerald water.' },
        { title: 'Kanaway Beach & Rock Formations', detail: 'Sculptural coastal islets and tidal sandbars illuminated at sunrise.' },
        { title: 'Lingayen Cove ("Little Batanes")', detail: 'Windswept green coastal cliffs overlooking the deep blue Pacific horizon.' }
      ]
    },
    {
      id: 'caramoan',
      plate: '21',
      name: 'Caramoan Islands',
      subtitle: 'Untamed Karst Islets & Secret Lagoons',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'Camarines Sur · Bicol Region',
      coordinates: '13.7704° N, 123.8630° E',
      mapPos: { x: 268, y: 212 },
      bestTime: 'March – June',
      highlights: 'Matukad Island Lagoon, Lahos Beach, Cagbalinad & Cotivas Sandbar',
      image: 'assets/caramoan.jpg',
      imageCaption: 'Jagged limestone outcrops and powdery white coves scattered across Caramoan Peninsula.',
      excerpt:
        'A remote peninsula of jagged limestone islets, disappearing sandbars, and hidden turquoise lagoons once chosen as a castaway filming frontier.',
      overview:
        'Jutting into the Philippine Sea at the eastern edge of Camarines Sur, Caramoan National Park is a labyrinth of uninhabited karst islands, secret inland lagoons, and powdery ivory beaches. Island hopping here feels wonderfully unhurried, with dramatic cliffs framing every cove.',
      quickNote:
        'Reached via Naga Airport (WNP) followed by overland travel to Sabang Port and a boat ride to Guijalo.',
      attractions: [
        { title: 'Matukad Island', detail: 'Powdery white sands backed by jagged karst cliffs concealing a mystical emerald inner lagoon.' },
        { title: 'Lahos Island', detail: 'A slender white-sand strip framed between two towering limestone formations that vanishes at high tide.' },
        { title: 'Cotivas & Manlawi Sandbars', detail: 'Expansive ivory sandbars emerging gently from crystal-clear shallow reefs.' }
      ]
    },
    {
      id: 'romblon',
      plate: '22',
      name: 'Romblon',
      subtitle: 'Marble Craftsmanship & Ribbon Sandbars',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'MIMAROPA · Sibuyan Sea',
      coordinates: '12.5778° N, 122.2691° E',
      mapPos: { x: 222, y: 254 },
      bestTime: 'March – June',
      highlights: 'Bonbon Beach Sandbar, Cresta de Gallo, Mount Guiting-Guiting',
      image: 'assets/romblon.jpg',
      imageCaption: 'The luminous white sandbar of Bonbon Beach curving across Romblon’s sapphire bay.',
      excerpt:
        'The Marble Capital of the Philippines—an unspoiled three-island archipelago of curving ivory sandbars, Spanish forts, and biodiversity-rich rainforest peaks.',
      overview:
        'Spread across Tablas, Romblon, and Sibuyan islands, Romblon blends tranquil seascapes with rich geological heritage. Walk barefoot across the sweeping white sandbar of Bonbon Beach, sail to the untouched islet of Cresta de Gallo, or admire hand-carved marble artistry in historic Romblon town.',
      quickNote:
        'Accessible via flights to Tugdan Airport (TBH) on Tablas Island or overnight ferry from Batangas Port.',
      attractions: [
        { title: 'Bonbon Beach', detail: 'A natural, curving ribbon of powdery white sand connecting Romblon Island to Bang-og Islet at low tide.' },
        { title: 'Cresta de Gallo, Sibuyan', detail: 'An uninhabited, crescent-shaped coral sandbar ringed by crystalline turquoise shallows.' },
        { title: 'Fort San Andres & St. Joseph Cathedral', detail: '17th-century coral-stone landmarks overlooking Romblon’s sheltered harbor.' }
      ]
    },
    {
      id: 'masbate',
      plate: '23',
      name: 'Masbate',
      subtitle: 'Rodeo Grasslands & Untouched Coral Sandbars',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      hiddenGem: true,
      region: 'Bicol Region · Central Archipelago',
      coordinates: '12.3712° N, 123.6249° E',
      mapPos: { x: 256, y: 258 },
      bestTime: 'March – June',
      highlights: 'Buntod Reef Marine Sanctuary, Animisola Island, Burias & Ticao',
      image: 'assets/masbate.jpg',
      imageCaption: 'Golden-hour reflections along Buntod Reef Marine Sanctuary and Sandbar in Masbate.',
      excerpt:
        'Where rolling ranchlands meet the sparkling Visayan Sea—home to Buntod Reef’s mangrove sandbar, sculptural rock islets in Burias, and Manta Bowl.',
      overview:
        'Famous for its lively cowboy heritage and Rodeo Festival, Masbate also hides some of the archipelago’s most photogenic coastal frontiers. Drift over thriving corals at Buntod Reef Marine Sanctuary, explore the striated rock formations of Animasola Island, or dive alongside manta rays off Ticao Island.',
      quickNote:
        'Connected by direct flights from Manila and Cebu into Moises R. Espinosa Airport (MBT).',
      attractions: [
        { title: 'Buntod Reef Marine Sanctuary & Sandbar', detail: 'A pristine white sandbar and mangrove sanctuary just 15 minutes by boat from Masbate City.' },
        { title: 'Animasola & Sombrero Islands, Burias', detail: 'Dramatic layered sedimentary cliffs and calm turquoise bays in the Burias Island group.' },
        { title: 'Manta Bowl, Ticao Pass', detail: 'A celebrated underwater shoal known for graceful reef manta rays and vibrant marine life.' }
      ]
    },
    {
      id: 'antique',
      plate: '24',
      name: 'Antique',
      subtitle: 'Where the Mountains Meet the Sea',
      category: 'Highlands & Heritage',
      islandGroup: 'Visayas',
      hiddenGem: true,
      region: 'Western Visayas · Panay Island',
      coordinates: '11.3806° N, 122.0636° E',
      mapPos: { x: 206, y: 292 },
      bestTime: 'November – May',
      highlights: 'Mararison Island, Kawa Hot Bath in Tibiao, Seco Island Sandbar',
      image: 'assets/antique.jpg',
      imageCaption: 'Rolling coastal hills and translucent turquoise waters on Mararison Island, Antique.',
      excerpt:
        'Panay’s tranquil western coast—blending the Batanes-like grassy hills of Mararison Island, riverside kawa herbal baths in Tibiao, and remote kitesurfing sandbars.',
      overview:
        'Tucked between the towering Madja-as mountain range and the Sulu Sea, Antique is a serene haven of highland rivers and uncrowded islets. Hike the pitcher-plant hills of Mararison Island, unwind in a wood-fired herbal kawa cauldron overlooking Tibiao River, and discover traditional patadyong handloom weaving in Bugasong.',
      quickNote:
        'Accessible via flights to San Jose (EUQ) or a scenic 2-hour coastal drive from Iloilo or Caticlan.',
      attractions: [
        { title: 'Mararison (Malalison) Island, Culasi', detail: 'A scenic fishing islet crowned by rolling green hills, a shifting sandbar, and clear coral reefs.' },
        { title: 'Tibiao River & Kawa Hot Bath', detail: 'Soak in giant traditional sugar-mill cauldrons steeped with mountain herbs beside rushing forest rapids.' },
        { title: 'Seco Island', detail: 'An elbow-shaped ivory sandbar miles offshore, cherished by kitesurfers and stargazers.' }
      ]
    },
    {
      id: 'guimaras',
      plate: '25',
      name: 'Guimaras',
      subtitle: 'Sweetest Mangoes, Lighthouses & Quiet Coves',
      category: 'Culture & Gastronomy',
      islandGroup: 'Visayas',
      hiddenGem: true,
      region: 'Western Visayas · Guimaras Strait',
      coordinates: '10.5929° N, 122.6325° E',
      mapPos: { x: 232, y: 306 },
      bestTime: 'March – May (Manggahan Festival in May)',
      highlights: 'Guisi Lighthouse, Alubihod Beach, Taklong Island Marine Reserve',
      image: 'assets/guimaras.jpg',
      imageCaption: 'Sunlit emerald coves and peaceful coastal cliffs across the island province of Guimaras.',
      excerpt:
        'A peaceful island sanctuary just 15 minutes from Iloilo—celebrated worldwide for its honey-sweet mangoes, 19th-century Spanish lighthouses, and hidden limestone coves.',
      overview:
        'Guimaras feels like a quiet tropical orchard set afloat in the Visayas. Cycle or cruise past rolling mango plantations and Trappist monastery bakeries, climb the atmospheric ruins of the 1894 Guisi Lighthouse, and island-hop through the emerald coves of Taklong Island National Marine Reserve.',
      quickNote:
        'Reached via a quick 15-minute ferry ride from Ortiz or Parola Wharf in Iloilo City.',
      attractions: [
        { title: 'Guisi Lighthouse & Golden Beach', detail: 'Ruins of an 1894 Spanish-colonial lighthouse perched above dramatic golden-sand coves.' },
        { title: 'Taklong Island National Marine Reserve', detail: 'A serene cluster of lush islets, seagrass beds, and crystal-clear snorkeling lagoons.' },
        { title: 'Trappist Monastery & Mango Orchards', detail: 'Sample artisanal mango preserves, mango pizza, and freshly harvested golden Guimaras mangoes.' }
      ]
    },
    {
      id: 'danjugan',
      plate: '26',
      name: 'Danjugan Island',
      subtitle: 'Protected Marine Reserve & Five Emerald Lagoons',
      category: 'Islands & Beaches',
      islandGroup: 'Visayas',
      hiddenGem: true,
      region: 'Negros Occidental · Cauayan',
      coordinates: '9.8694° N, 122.3752° E',
      mapPos: { x: 226, y: 334 },
      bestTime: 'November – May',
      highlights: 'Five Natural Lagoons, Coral Reef Sanctuary, White-Bellied Sea Eagles',
      image: 'assets/danjugan.jpg',
      imageCaption: 'Untouched coral reefs and quiet forested lagoons surrounding Danjugan Island.',
      excerpt:
        'A 43-hectare community-managed marine and wildlife sanctuary off Negros Occidental featuring five hidden lagoons, bat caves, and 500+ species of reef fish.',
      overview:
        'Operated as a low-impact conservation reserve by the Philippine Reef and Rainforest Conservation Foundation, Danjugan Island is a rare glimpse of the archipelago in its purest ecological state. Kayak silently through mangrove-fringed lagoons, snorkel pristine coral drop-offs, and spot resident sea eagles overhead.',
      quickNote:
        'Located off Barangay Bulata in Cauayan, roughly 3.5–4 hours south of Bacolod City.',
      attractions: [
        { title: 'The Five Lagoons', detail: 'Interconnected coastal and inland lagoons teeming with baby reef sharks, mangroves, and limestone overhangs.' },
        { title: 'Twin Beaches & Coral Gardens', detail: 'Pristine coral reefs sheltering giant clams, sea turtles, and kaleidoscopic reef biodiversity.' },
        { title: 'Forest Trails & Bat Cave', detail: 'Guided eco-walks through limestone rainforest home to 72 bird species and fruit bats.' }
      ]
    },
    {
      id: 'biliran',
      plate: '27',
      name: 'Biliran',
      subtitle: 'Volcanic Waterfalls & Sambawan’s Crescent Ridge',
      category: 'Islands & Beaches',
      islandGroup: 'Visayas',
      hiddenGem: true,
      region: 'Eastern Visayas',
      coordinates: '11.5833° N, 124.4642° E',
      mapPos: { x: 294, y: 286 },
      bestTime: 'March – June',
      highlights: 'Sambawan Island, Tinago Falls, Higatangan Shifting Sandbar',
      image: 'assets/biliran.jpg',
      imageCaption: 'The grassy ridge and sweeping crescent shore of Sambawan Island off Biliran.',
      excerpt:
        'One of the Philippines’ smallest yet richest island provinces—crowned by Sambawan Island’s grassy sea cliffs, sulfur hot springs, and dozens of jungle waterfalls.',
      overview:
        'Connected to Leyte by a scenic coastal bridge, Biliran is an unspoiled playground of misty mountain cascades and luminous offshore islets. Climb the hilltop viewdeck of Sambawan Island for 360-degree sapphire sea views, cool off beneath Tinago Falls, and walk the shifting coral sandbar of Higatangan Island.',
      quickNote:
        'Accessible via Tacloban Airport (TAC) followed by a 2.5-hour scenic drive north to Naval, Biliran.',
      attractions: [
        { title: 'Sambawan Island, Maripipi', detail: 'A dramatic curved islet with lush green coastal hills, powdery beach, and crystal-clear coral reefs.' },
        { title: 'Tinago Falls, Caibiran', detail: 'A towering jungle waterfall plunging into a cool, emerald rock basin surrounded by ferns.' },
        { title: 'Higatangan Island Sandbar', detail: 'A natural 200-meter shifting white sandbar flanked by clear turquoise waters.' }
      ]
    },
    {
      id: 'kalanggaman',
      plate: '28',
      name: 'Kalanggaman Island',
      subtitle: 'A Ribbon of Ivory Sand in the Visayan Sea',
      category: 'Islands & Beaches',
      islandGroup: 'Visayas',
      hiddenGem: true,
      region: 'Leyte · Palompon',
      coordinates: '11.1189° N, 124.2454° E',
      mapPos: { x: 286, y: 300 },
      bestTime: 'March – June',
      highlights: '750-Meter Dual Sandbars, Crystal Turquoise Shallows, Stargazing',
      image: 'assets/kalanggaman.jpg',
      imageCaption: 'Kalanggaman Island’s iconic white sandbar stretching effortlessly into luminous turquoise sea.',
      excerpt:
        'An uninhabited coral islet off Palompon, Leyte famous for its breathtaking dual powdery sandbars stretching like wings across translucent turquoise waters.',
      overview:
        'Named after the Visayan word for bird ("langgam") for its wing-like sandbars, Kalanggaman Island is pure tropical minimalism. With no high-rise resorts and strictly capped daily visitor numbers, the islet offers serene swimming, snorkeling, and tranquil nights beneath brilliant Visayan stars.',
      quickNote:
        'Reached by a 1-hour outrigger boat ride from Palompon, Leyte (or by boat from Malapascua, Cebu).',
      attractions: [
        { title: 'The Dual Ivory Sandbars', detail: 'Graceful white-sand ribbons extending hundreds of meters into crystalline blue-green shallows.' },
        { title: 'Coral Wall Snorkeling & Kayaking', detail: 'Calm, glass-clear waters ideal for paddling and observing thriving coral gardens.' },
        { title: 'Sunrise & Sunset Horizon', detail: 'Unobstructed 360-degree sea views with gentle tropical breezes from dawn to dusk.' }
      ]
    },
    {
      id: 'bukidnon',
      plate: '29',
      name: 'Bukidnon',
      subtitle: 'Highland Plateaus, Pine Ridges & Pineapples',
      category: 'Highlands & Heritage',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'Northern Mindanao',
      coordinates: '8.0515° N, 124.9229° E',
      mapPos: { x: 294, y: 394 },
      bestTime: 'November – May',
      highlights: 'Mount Kitanglad, Communal Ranch, Dahilayan & Kaamulan Heritage',
      image: 'assets/bukidnon.jpg',
      imageCaption: 'Mist-kissed mountain ridges and highland pastures across Bukidnon’s cool plateau.',
      excerpt:
        'The cool highland heart of Mindanao—defined by rolling cowboy ranches, pine-cloaked mountain peaks, vast pineapple estates, and seven indigenous highland tribes.',
      overview:
        'Set on a breezy elevated plateau ringed by the Kitanglad and Kalatungan mountain ranges, Bukidnon feels wonderfully expansive and green. Ride through the pine ridges of Impasug-ong’s Communal Ranch, explore the monastery of Transfiguration’s iconic pyramid chapel, and celebrate indigenous Lumad heritage during the Kaamulan Festival.',
      quickNote:
        'Reached via Laguindingan Airport (CGY) in Cagayan de Oro, followed by a scenic 1.5–2 hour highland drive.',
      attractions: [
        { title: 'Impasug-ong Communal Ranch', detail: 'Sweeping green hills and mountain backdrops reminiscent of alpine pastures in the heart of Mindanao.' },
        { title: 'Mount Kitanglad Range Natural Park', detail: 'An ASEAN Heritage Park harboring mossy cloud forests and rare Philippine eagles.' },
        { title: 'Monastery of the Transfiguration, Malaybalay', detail: 'A serene Benedictine sanctuary designed by National Artist Leandro Locsin, famed for its pyramid chapel.' }
      ]
    },
    {
      id: 'mati',
      plate: '30',
      name: 'Mati, Davao Oriental',
      subtitle: 'Crescent Pacific Surf & The Sleeping Dinosaur',
      category: 'Islands & Beaches',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'Davao Region · Eastern Mindanao',
      coordinates: '6.9522° N, 126.2173° E',
      mapPos: { x: 342, y: 428 },
      bestTime: 'March – October',
      highlights: 'Dahican Beach, Sleeping Dinosaur Island, Mount Hamiguitan UNESCO Site',
      image: 'assets/mati.jpg',
      imageCaption: 'Long golden swells rolling across the 7-kilometer crescent of Dahican Beach in Mati.',
      excerpt:
        'A laid-back coastal gem on Mindanao’s Pacific edge—famed for Dahican Beach’s 7-kilometer surf crescent, sea turtle nesting grounds, and UNESCO bonsai forests.',
      overview:
        'Framing Pujada and Mayo Bays, Mati City combines effortless surf culture with extraordinary natural heritage. Watch local skimboarders carve turquoise shorebreaks along Dahican Beach, admire the iconic Sleeping Dinosaur peninsula from Badas Point, and explore nearby Mount Hamiguitan—a UNESCO World Heritage pygmy forest.',
      quickNote:
        'Accessible via a scenic 3.5-hour coastal drive east from Davao International Airport (DVO).',
      attractions: [
        { title: 'Dahican Beach', detail: 'A sweeping 7-kilometer cream-sand crescent beloved for surfing, skimboarding, and pawikan sea turtle conservation.' },
        { title: 'Sleeping Dinosaur Viewpoint', detail: 'A striking coastal peninsula in Pujada Bay shaped unmistakably like a slumbering dinosaur.' },
        { title: 'Mount Hamiguitan Range Wildlife Sanctuary', detail: 'Mindanao’s first UNESCO World Heritage Site, home to a mystical centuries-old pygmy bonsai forest.' }
      ]
    },
    {
      id: 'maragusan',
      plate: '31',
      name: 'Maragusan, Davao de Oro',
      subtitle: 'The Summer Capital of Davao’s Misty Valley',
      category: 'Highlands & Heritage',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'Davao de Oro (Compostela Valley) · Mindanao',
      coordinates: '7.3500° N, 126.1500° E',
      mapPos: { x: 334, y: 408 },
      bestTime: 'February – September',
      highlights: 'Sea of Clouds at Haven’s Peak, Marangig Falls, Mount Candalaga',
      image: 'assets/maragusan.jpg',
      imageCaption: 'Cool mountain mist and lush forested valleys surrounding Maragusan, Davao de Oro.',
      excerpt:
        'A cool, misty mountain valley ringed by forested peaks, multi-tiered waterfalls, hot springs, and flower gardens in Davao de Oro.',
      overview:
        'Formerly known as part of Compostela Valley, Maragusan sits cradled in a lush highland basin where crisp mountain air greets every morning. Wake above a blanket of valley clouds at Haven’s Peak, hike to the 13-tier cascades of Marangig Falls, and soak in natural thermal springs beneath towering rainforest trees.',
      quickNote:
        'Located roughly 3.5 hours northeast of Davao City via Tagum and Nabunturan.',
      attractions: [
        { title: 'Haven’s Peak & Sea of Clouds', detail: 'A tranquil highland ridge overlooking Maragusan Valley’s morning cloud sea.' },
        { title: 'Marangig & Tagbibinta Falls', detail: 'Multi-tiered jungle waterfalls pouring into refreshing forest plunge pools.' },
        { title: 'Aguacan Cold Spring & Pyalitan Falls', detail: 'Crystal-clear mountain springs shaded by lush Mindanaoan rainforest.' }
      ]
    },
    {
      id: 'gensan',
      plate: '32',
      name: 'General Santos',
      subtitle: 'Sarangani Bay Horizons & The Tuna Capital',
      category: 'Culture & Gastronomy',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'SOCCSKSARGEN · Southern Mindanao',
      coordinates: '6.1164° N, 125.1716° E',
      mapPos: { x: 298, y: 454 },
      bestTime: 'November – May',
      highlights: 'General Santos Fish Port, Sanchez Peak, Sarangani Bay & Tuna Gastronomy',
      image: 'assets/gensan.jpg',
      imageCaption: 'Golden daylight over Sarangani Bay and the vibrant coastal horizon of General Santos.',
      excerpt:
        'A sun-drenched southern harbor on Sarangani Bay—famed for its bustling dawn tuna port, mountain ridge overlooks, and fresh-from-the-sea Mindanaoan cuisine.',
      overview:
        'Known affectionately as GenSan, General Santos is the lively gateway to southern Mindanao’s untouched bays and highlands. Witness the morning spectacle of sashimi-grade yellowfin tuna at the Fish Port Complex, savor grilled tuna panga and kinilaw, and hike up Sanchez Peak for sweeping views of Sarangani Bay and Mount Matutum.',
      quickNote:
        'Served by direct daily flights from Manila, Cebu, and Iloilo into General Santos International Airport (GES).',
      attractions: [
        { title: 'General Santos Fish Port Complex', detail: 'An authentic dawn showcase of the Philippines’ thriving yellowfin tuna maritime heritage.' },
        { title: 'Sanchez Peak', detail: 'A breezy mountain viewpoint framing panoramic vistas of Sarangani Bay and Mount Matutum.' },
        { title: 'Tuna Culinary Trail & Plaza Heneral Santos', detail: 'Taste fresh tuna sashimi, sizzling tuna belly, and smoky grilled panga across local waterfront eateries.' }
      ]
    },
    {
      id: 'glan',
      plate: '33',
      name: 'Glan, Sarangani',
      subtitle: 'Powdery Gumasa Sands & Heritage Timber Homes',
      category: 'Islands & Beaches',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'Sarangani Province · SOCCSKSARGEN',
      coordinates: '5.8225° N, 125.2028° E',
      mapPos: { x: 312, y: 464 },
      bestTime: 'November – May',
      highlights: 'Gumasa White Beach, Centuries-Old Ancestral Homes, Sarangani Coral Reefs',
      image: 'assets/glan.jpg',
      imageCaption: 'Fine white coral sands and serene azure water along Gumasa Beach in Glan, Sarangani.',
      excerpt:
        'Home to the "Boracay of the South"—a peaceful 6-kilometer crescent of powdery white sand in Gumasa paired with century-old heritage timber homes.',
      overview:
        'Tucked along the serene eastern rim of Sarangani Bay, Glan is one of Mindanao’s finest coastal secrets. Its signature Gumasa Beach unfurls in a gentle arc of flour-soft white coral sand and calm, glassy water, while Glan town preserves charming early-1900s wooden ancestral houses.',
      quickNote:
        'Just a 1-hour scenic coastal drive southeast from General Santos City.',
      attractions: [
        { title: 'Gumasa White Beach', detail: 'Six kilometers of remarkably fine white sand, calm turquoise water, and tranquil sunset skies.' },
        { title: 'Glan Heritage Ancestral Houses', detail: 'Preserved early-20th-century hardwood Filipino-colonial homes lining the quiet town plaza.' },
        { title: 'Tuka Marine Park, Kiamba (Nearby)', detail: 'Secluded coral coves and vibrant protected reef gardens along the Sarangani coast.' }
      ]
    },
    {
      id: 'sultan-kudarat',
      plate: '34',
      name: 'Sultan Kudarat',
      subtitle: 'Bird Sanctuaries, Coastal Caves & La Palmera',
      category: 'Highlands & Heritage',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'SOCCSKSARGEN · Southwestern Mindanao',
      coordinates: '6.5069° N, 124.4198° E',
      mapPos: { x: 268, y: 444 },
      bestTime: 'November – May',
      highlights: 'La Palmera Mountain Ridge, Baras Bird Sanctuary, Bansada & Kalamansig Coast',
      image: 'assets/sultan-kudarat.jpg',
      imageCaption: 'Lush emerald mountain ridges and tranquil southern valleys in Sultan Kudarat.',
      excerpt:
        'An under-the-radar Mindanao province of rolling green ridges at La Palmera, thousands of nesting herons at Baras Bird Sanctuary, and hidden Celebes Sea coves.',
      overview:
        'Stretching from fertile interior plains to the dramatic coastline of the Celebes Sea, Sultan Kudarat surprises visitors with untouched natural diversity. Watch thousands of migratory birds return at dusk to Baras Bird Sanctuary in Tacurong, admire the sweeping green hills of La Palmera Mountain Ridge in Columbio, and explore serene coastal cliffs in Kalamansig.',
      quickNote:
        'Accessible via General Santos Airport (GES) or Cotabato Airport (CBO), followed by overland travel.',
      attractions: [
        { title: 'La Palmera Mountain Ridge, Columbio', detail: 'Expansive emerald grasslands and cool ridge trails overlooking panoramic southern mountain ranges.' },
        { title: 'Baras Bird Sanctuary, Tacurong', detail: 'A peaceful riverside forest reserve hosting thousands of egrets, herons, and migratory birds.' },
        { title: 'Kalamansig & Lebak Coastline', detail: 'Untouched limestone coves, crystal-clear beaches, and peaceful fishing villages along the Celebes Sea.' }
      ]
    },
    {
      id: 'lake-sebu',
      plate: '35',
      name: 'Lake Sebu, South Cotabato',
      subtitle: 'Lotus Lakes, Seven Falls & T’nalak Weavers',
      category: 'Culture & Gastronomy',
      islandGroup: 'Mindanao',
      hiddenGem: true,
      region: 'South Cotabato · SOCCSKSARGEN',
      coordinates: '6.2248° N, 124.7069° E',
      mapPos: { x: 280, y: 456 },
      bestTime: 'November – May',
      highlights: 'Lake Sebu Lotus Waters, Seven Falls, T’boli T’nalak Dreamweavers',
      image: 'assets/lake-sebu.jpg',
      imageCaption: 'Tranquil misty waters and lotus blooms across highland Lake Sebu in South Cotabato.',
      excerpt:
        'A cool highland sanctuary of lotus-carpeted lakes, seven roaring rainforest waterfalls, and the ancestral home of the T’boli T’nalak dreamweavers.',
      overview:
        'Cradled in the Tiruray Highlands 1,000 meters above sea level, Lake Sebu is one of the Philippines’ most soulful cultural and ecological destinations. Glide across lotus-dotted morning waters in a wooden canoe, marvel at the Seven Falls plunging through deep forest gorges, and witness T’boli master artisans weaving sacred abaca T’nalak textiles inspired by dreams.',
      quickNote:
        'Reached via a scenic 2-hour drive northwest from General Santos International Airport (GES).',
      attractions: [
        { title: 'Lake Sebu Morning Lotus Cruise', detail: 'Drift silently past blooming pink water lilies, misty mountain silhouettes, and lakeside stilt houses.' },
        { title: 'The Seven Falls (Hikong Alu to Hikong Alo)', detail: 'A dramatic sequence of seven lush rainforest waterfalls connected by mountain trails and panoramic walkways.' },
        { title: 'T’boli School of Living Traditions', detail: 'Meet master T’nalak abaca dreamweavers, brass casters, and traditional hegalong musicians.' }
      ]
    },

    /* ========================================================================
       15 ADDITIONAL FAMOUS PHILIPPINE DESTINATIONS (Plates 36–50)
       ======================================================================== */
    {
      id: 'tagaytay',
      plate: '36',
      name: 'Tagaytay',
      subtitle: 'Cool Ridge Breezes Over Taal Volcano',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Cavite · CALABARZON',
      coordinates: '14.1153° N, 120.9621° E',
      mapPos: { x: 184, y: 198 },
      bestTime: 'November – May',
      highlights: 'Taal Volcano & Lake Panorama, Bulalo Dining, Heritage Chapels & Gardens',
      image: 'assets/tagaytay.jpg',
      imageCaption: 'Taal Volcano rising serenely from the caldera waters of Taal Lake as seen from Tagaytay Ridge.',
      excerpt:
        'Manila’s beloved highland ridge—offering cool mountain breezes, dramatic panoramas of Taal Volcano inside its caldera lake, and steaming bowls of bulalo.',
      overview:
        'Perched along the rim of an ancient volcanic caldera just ninety minutes south of Manila, Tagaytay is a timeless weekend sanctuary. Linger at cliffside cafes overlooking Taal Lake, explore lush garden galleries and mid-century chapels, and savor heirloom Caviteño coffee and slow-simmered beef bulalo.',
      quickNote:
        'An easy 1.5–2 hour drive south of Metro Manila via SLEX or CALAX.',
      attractions: [
        { title: 'Tagaytay Ridge & People’s Park in the Sky', detail: 'Sweeping 360-degree panoramas of Taal Volcano, Taal Lake, and the surrounding Batangas hills.' },
        { title: 'Caleruega & Chapel on the Hill', detail: 'Serene hillside chapels set amid manicured gardens and cool mountain mist.' },
        { title: 'Tagaytay Culinary & Coffee Trail', detail: 'Famous for piping-hot bone-marrow bulalo, crispy tawilis, and freshly brewed kapeng barako.' }
      ]
    },
    {
      id: 'la-union',
      plate: '37',
      name: 'La Union',
      subtitle: 'San Juan Surf Culture & Artisanal Coastal Cafés',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'Ilocos Region · Northwestern Luzon',
      coordinates: '16.6594° N, 120.3204° E',
      mapPos: { x: 174, y: 134 },
      bestTime: 'October – March (Surf) · Year-Round',
      highlights: 'Urbiztondo Surf Break, Tangadan Falls, Ma-Cho Temple & Coastal Cafés',
      image: 'assets/la-union.jpg',
      imageCaption: 'Golden-hour surf and laid-back coastal energy along San Juan, La Union.',
      excerpt:
        'The surfing capital of northern Luzon—blending mellow beginner-friendly Pacific swells with independent coffee roasters, sunset lounges, and heritage pottery.',
      overview:
        'Affectionately called "Elyu," La Union has evolved into Luzon’s creative coastal playground. Spend mornings catching clean longboard waves at Urbiztondo Beach, hike inland to Tangadan Falls, explore red-clay pottery workshops in Taboc, and unwind at sunset over inventive coastal cuisine.',
      quickNote:
        'Accessible via a 4-hour drive north from Manila along NLEX and TPLEX.',
      attractions: [
        { title: 'Urbiztondo Beach, San Juan', detail: 'Consistent, friendly waves ideal for both first-time surfers and seasoned longboarders.' },
        { title: 'Tangadan Falls, San Gabriel', detail: 'A wide, invigorating waterfall set inside a scenic bamboo-lined canyon.' },
        { title: 'Ma-Cho Temple & Red Clay Pottery', detail: 'An ornate hillside Taoist temple overlooking the West Philippine Sea and traditional pottery studios.' }
      ]
    },
    {
      id: 'pagudpud',
      plate: '38',
      name: 'Pagudpud',
      subtitle: 'White Sands, Windmills & Sculpted Limestone',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      hiddenGem: false,
      region: 'Ilocos Norte · Northernmost Luzon',
      coordinates: '18.5608° N, 120.7885° E',
      mapPos: { x: 184, y: 78 },
      bestTime: 'November – May',
      highlights: 'Saud Beach, Bangui Windmills, Kapurpurawan Rock Formation, Patapat Viaduct',
      image: 'assets/pagudpud.jpg',
      imageCaption: 'Iconic white wind turbines sweeping along the sunlit curve of Bangui Bay near Pagudpud.',
      excerpt:
        'At the northern tip of Luzon, Pagudpud pairs the powdery crescent of Saud Beach with towering coastal wind turbines, ivory limestone cliffs, and ocean-hugging viaducts.',
      overview:
        'Framed by the South China Sea and the Cordillera foothills, Pagudpud feels wonderfully dramatic and open. Trace the coastal highway past the sculptural white limestone of Kapurpurawan Rock Formation, the sweeping line of Bangui Windmills, and the elevated Patapat Viaduct before resting on Saud Beach’s tranquil shore.',
      quickNote:
        'Served by Laoag International Airport (LAO), followed by a scenic 1.5-hour coastal drive north.',
      attractions: [
        { title: 'Saud Beach & Blue Lagoon', detail: 'Calm ivory sands bordered by graceful coconut palms and translucent turquoise water.' },
        { title: 'Bangui Windmills & Cape Bojeador', detail: 'Southeast Asia’s first wind farm sweeping along Bangui Bay alongside a 19th-century hilltop lighthouse.' },
        { title: 'Kapurpurawan Rock Formation & Patapat Viaduct', detail: 'Wind-sculpted creamy-white coastal limestone and a dramatic elevated bridge hugging sea cliffs.' }
      ]
    },
    {
      id: 'hundred-islands',
      plate: '39',
      name: 'Hundred Islands',
      subtitle: '124 Emerald Mushroom Islets in Lingayen Gulf',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'Pangasinan · Ilocos Region',
      coordinates: '16.2036° N, 120.0439° E',
      mapPos: { x: 162, y: 152 },
      bestTime: 'November – May',
      highlights: 'Governor’s Island Viewdeck, Quezon Island, Marcos Island Imelda Cave',
      image: 'assets/hundred-islands.jpg',
      imageCaption: 'Clustered emerald karst islets scattered across the calm waters of Hundred Islands National Park.',
      excerpt:
        'The Philippines’ first national park—124 ancient coral-limestone islets sculpted by tide and time into lush mushroom-shaped sanctuaries across Lingayen Gulf.',
      overview:
        'Believed to be over two million years old, the Hundred Islands of Alaminos create a serene archipelago within an archipelago. Hop by banca between Governor’s, Quezon, and Marcos islands to swim inside sunlit sea caves, snorkel giant clam gardens, and take in sweeping gulf panoramas.',
      quickNote:
        'Located in Alaminos City, Pangasinan, roughly 4–5 hours northwest of Manila by road.',
      attractions: [
        { title: 'Governor’s Island Overlook', detail: 'A hilltop viewdeck showcasing the iconic scatter of emerald islets across Lingayen Gulf.' },
        { title: 'Marcos Island & Imelda Cave', detail: 'An atmospheric limestone cavern opening into a glowing turquoise subterranean pool.' },
        { title: 'Quezon Island & Giant Clam Sanctuary', detail: 'Sheltered white-sand coves ideal for kayaking, snorkeling, and observing thriving giant clams.' }
      ]
    },
    {
      id: 'zambales',
      plate: '40',
      name: 'Zambales',
      subtitle: 'Volcanic-Ash Coves & Pine-Fringed Shores',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'Central Luzon · West Philippine Sea',
      coordinates: '14.8833° N, 120.0667° E',
      mapPos: { x: 160, y: 178 },
      bestTime: 'November – May',
      highlights: 'Anawangin Cove, Nagsasa Cove, Capones Island Lighthouse, Liwliwa Surf',
      image: 'assets/zambales.jpg',
      imageCaption: 'Agoho pine groves meeting silvery volcanic-ash sands at Anawangin Cove in Zambales.',
      excerpt:
        'Born from Mount Pinatubo’s 1991 ashfall, Zambales’s secluded coves blend silvery-white sands, towering agoho pine forests, and dramatic offshore lighthouses.',
      overview:
        'Where the Zambales Mountains plunge straight into the West Philippine Sea, quiet boat-access coves like Anawangin and Nagsasa offer a rare landscape of pine trees growing right beside tropical surf. Nearby, Liwliwa charms with mellow beach cafés and sunset surf breaks.',
      quickNote:
        'Easily reached via a 3–4 hour drive northwest of Manila to San Antonio or San Felipe, Zambales.',
      attractions: [
        { title: 'Anawangin & Nagsasa Coves', detail: 'Crescent-shaped volcanic-ash beaches framed by tall agoho pines, mountain trails, and starry night skies.' },
        { title: 'Capones Island & Lighthouse', detail: 'A dramatic rocky islet topped by an 1890 Spanish-era brick lighthouse overlooking crashing surf.' },
        { title: 'Liwliwa Beach, San Felipe', detail: 'A laid-back coastal village beloved for beginner surf, golden sunsets, and artisanal beach cafés.' }
      ]
    },
    {
      id: 'baler',
      plate: '41',
      name: 'Baler',
      subtitle: 'Birthplace of Philippine Surfing & Sierra Madre',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'Aurora · Central Luzon',
      coordinates: '15.7581° N, 121.5621° E',
      mapPos: { x: 218, y: 162 },
      bestTime: 'October – March (Surf) · Year-Round',
      highlights: 'Sabang Beach, Ditumabo Mother Falls, Millennial Balete Tree, Museo de Baler',
      image: 'assets/baler.jpg',
      imageCaption: 'Rolling Pacific waves and lush Sierra Madre foothills curving along Sabang Beach in Baler.',
      excerpt:
        'Where the lush Sierra Madre mountains meet Pacific swells—celebrated as the historic birthplace of Philippine surfing and gateway to towering rainforest waterfalls.',
      overview:
        'Nestled along a wide bay on Luzon’s eastern coast, Baler unites surf history with raw mountain nature. Ride gentle rolling waves along Sabang Beach, trek through mossy river boulders to the thundering 140-foot Ditumabo Mother Falls, and trace centuries of heritage at historic Baler Church.',
      quickNote:
        'Accessible via a scenic 5-hour drive northeast from Manila crossing the verdant Sierra Madre pass.',
      attractions: [
        { title: 'Sabang Beach', detail: 'A sweeping curve of dark-gold sand facing the Pacific, famous for steady surf breaks since the 1970s.' },
        { title: 'Ditumabo Mother Falls', detail: 'A majestic 140-foot rainforest waterfall cascading into a misty emerald basin in San Luis.' },
        { title: 'Dicasalarin Cove & Baler Heritage Plaza', detail: 'A secluded white-sand bay framed by green headlands alongside historic San Luis Obispo Church.' }
      ]
    },
    {
      id: 'pinatubo',
      plate: '42',
      name: 'Mount Pinatubo',
      subtitle: 'Turquoise Crater Lake & Sculpted Lahar Canyons',
      category: 'Highlands & Heritage',
      islandGroup: 'Luzon',
      region: 'Tarlac & Zambales · Central Luzon',
      coordinates: '15.1429° N, 120.3496° E',
      mapPos: { x: 174, y: 170 },
      bestTime: 'November – May',
      highlights: 'Mount Pinatubo Crater Lake, Crow Valley Lahar Canyon, Aeta Heritage',
      image: 'assets/pinatubo.jpg',
      imageCaption: 'The luminous emerald-turquoise caldera lake resting inside Mount Pinatubo’s jagged crater rim.',
      excerpt:
        'An awe-inspiring landscape of beauty born from eruption—crossing moonlike volcanic canyons to reach a shimmering turquoise crater lake high in the Zambales Mountains.',
      overview:
        'Following its historic 1991 eruption, Mount Pinatubo transformed into one of Southeast Asia’s most striking geological wonders. A scenic 4x4 journey across sculpted silver lahar canyons and shallow riverbeds leads to a peaceful ridge trail culminating at the luminous, mineral-rich caldera lake.',
      quickNote:
        'Jump-off point is Barangay Santa Juliana in Capas, Tarlac—about 2.5 hours north of Manila.',
      attractions: [
        { title: 'Pinatubo Crater Lake', detail: 'A serene, jaw-dropping volcanic lake whose waters shift from deep sapphire to luminous emerald.' },
        { title: 'Crow Valley Lahar Canyons', detail: 'Dramatic cathedral-like walls of sculpted volcanic ash traversed by 4x4 trail.' },
        { title: 'Aeta Indigenous Communities', detail: 'Meet the resilient highland stewards of the Zambales Mountains along the valley route.' }
      ]
    },
    {
      id: 'puerto-galera',
      plate: '43',
      name: 'Puerto Galera',
      subtitle: 'UNESCO Biosphere Bays & Coral Sanctuaries',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'Oriental Mindoro · MIMAROPA',
      coordinates: '13.5022° N, 120.9542° E',
      mapPos: { x: 176, y: 230 },
      bestTime: 'November – May',
      highlights: 'Verde Island Passage Diving, White Beach, Talipanan & Tamaraw Falls',
      image: 'assets/puerto-galera.jpg',
      imageCaption: 'Sheltered turquoise coves and lush coastal hills surrounding Puerto Galera Bay.',
      excerpt:
        'Sitting on the Verde Island Passage—the "center of the center" of marine shorefish biodiversity—Puerto Galera pairs tranquil bays with world-class coral reefs.',
      overview:
        'Designated a UNESCO Man and Biosphere Reserve, Puerto Galera offers effortless island escapes just south of Luzon. Drift over kaleidoscopic coral gardens off Sabang and Verde Island, relax on quiet Talipanan Beach, or venture inland to Tamaraw Falls and Mangyan cultural villages.',
      quickNote:
        'Reached via a 1-hour fast ferry from Batangas Port (2 hours south of Manila).',
      attractions: [
        { title: 'Verde Island Passage Coral Gardens', detail: 'Recognized by marine scientists as the epicenter of global marine biodiversity.' },
        { title: 'White Beach & Talipanan Cove', detail: 'Sun-drenched sandy bays framed by forested hills and calm swimming waters.' },
        { title: 'Tamaraw Falls & Tukuran River', detail: 'Twin mountain cascades and peaceful emerald swimming holes tucked in Mindoro’s interior.' }
      ]
    },
    {
      id: 'sorsogon',
      plate: '44',
      name: 'Sorsogon',
      subtitle: 'Whale Sharks, Pink Sands & Emerald Crater Lakes',
      category: 'Islands & Beaches',
      islandGroup: 'Luzon',
      region: 'Bicol Region · Southernmost Luzon',
      coordinates: '12.9742° N, 124.0058° E',
      mapPos: { x: 268, y: 240 },
      bestTime: 'February – May (Donsol Butanding)',
      highlights: 'Donsol Whale Shark Interaction, Subic Beach Pink Sand, Bulusan Volcano Lake',
      image: 'assets/sorsogon.jpg',
      imageCaption: 'Misty emerald waters of Bulusan Lake framed by ancient rainforest in Sorsogon.',
      excerpt:
        'At Luzon’s southern tip, Sorsogon unites eco-friendly whale shark encounters in Donsol, blush-pink coral sands in Matnog, and the misty rainforest lake of Mount Bulusan.',
      overview:
        'Sorsogon is Bicol’s quiet wonder of marine and mountain ecosystems. Kayak across the mirror-calm emerald waters of Bulusan Lake, wade into the rose-tinted sands of Subic Beach in Matnog, and experience ethical, non-feeding swimming alongside gentle wild whale sharks (butanding) in Donsol.',
      quickNote:
        'Accessible via Bicol International Airport (DRP) in Albay, roughly 1 hour north of Sorsogon City.',
      attractions: [
        { title: 'Bulusan Volcano Natural Park & Lake', detail: 'A serene emerald crater lake encircled by lush lowland rainforest and walking trails.' },
        { title: 'Subic Beach & Juag Lagoon, Matnog', detail: 'Blush-pink coral sand beaches and a thriving community-run marine fish sanctuary.' },
        { title: 'Donsol Whale Shark Sanctuary', detail: 'World-renowned eco-tourism model for wild, respectful encounters with gentle whale sharks.' }
      ]
    },
    {
      id: 'dumaguete',
      plate: '45',
      name: 'Dumaguete & Apo Island',
      subtitle: 'City of Gentle People & Sea Turtle Reefs',
      category: 'Culture & Gastronomy',
      islandGroup: 'Visayas',
      region: 'Negros Oriental · Central Visayas',
      coordinates: '9.3068° N, 123.3054° E',
      mapPos: { x: 242, y: 350 },
      bestTime: 'November – May',
      highlights: 'Apo Island Turtle Sanctuary, Rizal Boulevard, Silliman Campus & Silvanas',
      image: 'assets/dumaguete.jpg',
      imageCaption: 'Acacia-shaded Rizal Boulevard welcoming gentle sea breezes along Dumaguete’s waterfront.',
      excerpt:
        'A charming university town lined with acacia trees and seafront promenades—serving as gateway to Apo Island’s thriving green sea turtle sanctuary and Twin Lakes.',
      overview:
        'Dumaguete captures the unhurried warmth of Visayan life. Stroll beneath century-old acacia canopies along Rizal Boulevard and Silliman University, savor buttery heirloom silvanas pastries, and sail 30 minutes offshore to Apo Island to snorkel effortlessly alongside wild green sea turtles.',
      quickNote:
        'Served by daily flights from Manila and Cebu into Sibulan Airport (DGT).',
      attractions: [
        { title: 'Apo Island Marine Reserve', detail: 'A globally celebrated community coral sanctuary where green sea turtles graze just meters from shore.' },
        { title: 'Rizal Boulevard & Silliman University', detail: 'Historic seafront promenade, 1811 Belfry Tower, and leafy heritage university grounds.' },
        { title: 'Balinsasayao Twin Lakes Natural Park', detail: 'Two serene emerald volcanic crater lakes nestled high in the cool Cuernos de Negros mountains.' }
      ]
    },
    {
      id: 'bantayan',
      plate: '46',
      name: 'Bantayan Island',
      subtitle: 'Slow Island Breezes & Virgin Island Sandbars',
      category: 'Islands & Beaches',
      islandGroup: 'Visayas',
      region: 'Northern Cebu · Central Visayas',
      coordinates: '11.1694° N, 123.7222° E',
      mapPos: { x: 258, y: 292 },
      bestTime: 'December – May',
      highlights: 'Kota Beach Sandbar, Virgin Island, Ogtong Cave & St. Peter Church',
      image: 'assets/bantayan.jpg',
      imageCaption: 'Translucent turquoise shallows and powdery white sands along Santa Fe, Bantayan Island.',
      excerpt:
        'A laid-back island retreat off northern Cebu where bicycles outnumber cars, powdery white sandbars stretch into calm turquoise water, and seafood is freshly landed daily.',
      overview:
        'Cherished by travelers seeking authentic Visayan simplicity, Bantayan Island slows down every clock. Cycle through quiet palm-lined roads in Santa Fe, watch the tide sculpt the ivory sandbar at Kota Beach, hop by banca to luminous Virgin Island, and admire the 16th-century coral-stone parish church in Bantayan town.',
      quickNote:
        'Reached via a 3-hour drive north from Cebu City to Hagnaya Port, followed by a 1-hour ferry to Santa Fe.',
      attractions: [
        { title: 'Kota Beach & Paradise Sandbar', detail: 'Soft white sands and shallow crystal-clear turquoise water stretching out into the Visayan Sea.' },
        { title: 'Virgin Island (Silion)', detail: 'A serene private islet ringed by powdery coral beaches and clear snorkeling reefs.' },
        { title: 'Omagieca Obo-ob Mangrove Eco-Park', detail: 'Winding bamboo walkways weaving through a vibrant, restorative coastal mangrove forest.' }
      ]
    },
    {
      id: 'samar',
      plate: '47',
      name: 'Samar & Sohoton',
      subtitle: 'Cathedral Caves, Natural Bridges & Rainforest Rivers',
      category: 'Highlands & Heritage',
      islandGroup: 'Visayas',
      region: 'Eastern Visayas',
      coordinates: '11.3500° N, 125.1500° E',
      mapPos: { x: 314, y: 288 },
      bestTime: 'March – June',
      highlights: 'Sohoton Natural Bridge Park, Langun-Gobingob Caves, Ulot River & Biri Rock',
      image: 'assets/samar.jpg',
      imageCaption: 'Lush karst canyons and emerald rivers winding through Samar’s Sohoton Natural Bridge Park.',
      excerpt:
        'The caving capital of the Philippines—housing Asia’s grandest limestone caverns, emerald jungle rivers, natural stone bridges, and towering coastal rock formations.',
      overview:
        'Protected largely within the Samar Island Natural Park, Samar is a breathtaking frontier of ancient rainforests and dramatic karst geology. Cruise by boat beneath the towering limestone arch of Sohoton Natural Bridge, explore vast subterranean caverns in Calbiga, and marvel at wave-carved monolithic rock formations in northern Biri.',
      quickNote:
        'Accessible via Tacloban Airport (TAC) across the iconic San Juanico Bridge (about 1.5 hours to Basey).',
      attractions: [
        { title: 'Sohoton Caves & Natural Bridge Park, Basey', detail: 'An emerald river journey leading to sculpted limestone caves and a monumental natural stone bridge.' },
        { title: 'Langun-Gobingob Caves, Calbiga', detail: 'The largest karst cave system in the Philippines, featuring cathedral-scale subterranean chambers.' },
        { title: 'Biri Rock Formations, Northern Samar', detail: 'Seven colossal sculptural rock monoliths carved by millennia of Pacific Ocean waves.' }
      ]
    },
    {
      id: 'cdo',
      plate: '48',
      name: 'Cagayan de Oro',
      subtitle: 'City of Golden Friendship & Canyon Rapids',
      category: 'Culture & Gastronomy',
      islandGroup: 'Mindanao',
      region: 'Northern Mindanao',
      coordinates: '8.4542° N, 124.6319° E',
      mapPos: { x: 284, y: 382 },
      bestTime: 'November – May',
      highlights: 'Cagayan River Whitewater, Macahambus Gorge, Sinulom Falls & Pastel',
      image: 'assets/cdo.jpg',
      imageCaption: 'Lush canyon walls framing the rushing waters of the Cagayan de Oro River.',
      excerpt:
        'Northern Mindanao’s welcoming gateway—celebrated for exhilarating river rapids through volcanic canyons, lush highland waterfalls, and warm Kagay-anon hospitality.',
      overview:
        'Positioned where the Cagayan River meets Macajalar Bay, Cagayan de Oro blends urban energy with immediate wilderness access. Paddle through scenic Class II–IV canyon rapids, walk the misty canopy above Macahambus Gorge, and sample Northern Mindanao’s famous soft pastel buns and fresh coastal seafood.',
      quickNote:
        'Served by frequent daily flights into Laguindingan International Airport (CGY).',
      attractions: [
        { title: 'Cagayan de Oro River Canyons', detail: 'A thrilling yet scenic river corridor flanked by volcanic rock walls and tropical forest.' },
        { title: 'Macahambus Cave & Gorge', detail: 'A historic 1900s battleground and lush limestone gorge overlooking the winding river below.' },
        { title: 'Sinulom Falls & Bolao Cold Spring', detail: 'A graceful curtain of 28 cascading hillside streams pouring into the Cagayan River.' }
      ]
    },
    {
      id: 'surigao-del-sur',
      plate: '49',
      name: 'Surigao del Sur',
      subtitle: 'Enchanted Blue Rivers & Curtain Waterfalls',
      category: 'Islands & Beaches',
      islandGroup: 'Mindanao',
      region: 'Caraga · Eastern Mindanao',
      coordinates: '8.3667° N, 126.3333° E',
      mapPos: { x: 342, y: 376 },
      bestTime: 'March – October',
      highlights: 'Hinatuan Enchanted River, Tinuy-an Falls, Britania Group of Islands',
      image: 'assets/surigao-del-sur.jpg',
      imageCaption: 'The impossibly deep sapphire-blue spring waters of Hinatuan Enchanted River.',
      excerpt:
        'A magical Pacific coastline where a deep sapphire spring river emerges from subterranean caves, a three-tiered curtain waterfall roars, and 24 white-sand islets gleam.',
      overview:
        'Surigao del Sur holds some of Mindanao’s most unforgettable natural spectacles. Peer into the luminous, seemingly bottomless sapphire waters of Hinatuan Enchanted River, stand before the wide misty curtain of Tinuy-an Falls in Bislig, and island-hop across the 24 powdery islets of Britania Bay.',
      quickNote:
        'Accessible via Butuan Airport (BXU) or Davao (DVO), followed by scenic coastal highways.',
      attractions: [
        { title: 'Hinatuan Enchanted River', detail: 'A crystal-clear saltwater spring river renowned for its hypnotic deep-blue hues and underwater cave system.' },
        { title: 'Tinuy-an Falls, Bislig', detail: 'A dramatic 95-meter-wide, three-tiered white curtain waterfall often crowned by morning rainbows.' },
        { title: 'Britania Group of Islands, San Agustin', detail: 'Twenty-four scattered coral islets and shifting white sandbars set in Lianga Bay.' }
      ]
    },
    {
      id: 'zamboanga',
      plate: '50',
      name: 'Zamboanga & Santa Cruz',
      subtitle: 'Blush Pink Coral Sands & Chavacano Heritage',
      category: 'Culture & Gastronomy',
      islandGroup: 'Mindanao',
      region: 'Zamboanga Peninsula · Western Mindanao',
      coordinates: '6.9214° N, 122.0790° E',
      mapPos: { x: 214, y: 432 },
      bestTime: 'November – May',
      highlights: 'Great Santa Cruz Pink Sand Beach, Fort Pilar, Colorful Vinta Sails & Curacha',
      image: 'assets/zamboanga.jpg',
      imageCaption: 'The rare blush-pink coral sands of Great Santa Cruz Island framed by translucent turquoise water.',
      excerpt:
        'Asia’s Latin City—where Spanish-creole Chavacano melodies, rainbow-hued vinta sails, a 17th-century stone fortress, and one of the world’s rarest pink-sand beaches meet.',
      overview:
        'Facing the Basilan Strait, Zamboanga City weaves together Tausug, Sama-Bajau, Yakan, and Spanish-Chavacano heritage into a cultural tapestry unlike anywhere else in the Philippines. Sail 15 minutes offshore to Great Santa Cruz Island—tinted blush pink by pulverized red organ-pipe coral—then return for heirloom curacha crab in rich Alavar sauce.',
      quickNote:
        'Served by direct flights from Manila, Cebu, and Davao into Zamboanga International Airport (ZAM).',
      attractions: [
        { title: 'Great Santa Cruz Island Pink Beach', detail: 'One of the world’s few natural pink-sand beaches, glowing softly alongside a peaceful mangrove lagoon.' },
        { title: 'Fort Pilar Shrine & Museum', detail: 'A 1635 Spanish stone fortress and open-air Marian shrine anchoring Zamboanga’s historic waterfront.' },
        { title: 'Yakan Weaving Village & Curacha Gastronomy', detail: 'Admire intricate geometric handwoven textiles and savor iconic spanner crab in spiced coconut Alavar sauce.' }
      ]
    }
  ];

  window.PHILIPPINES_BROCHURE.destinations.push(...extraDestinations);
})();
