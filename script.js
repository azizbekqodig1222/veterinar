/* =========================================================
   PET WORLD — Complete Marketplace, Adoption & Vet Engine
   ========================================================= */

// Reliable Species-Matched Photography Pools
const IMG_POOL = {
  dogFood: [
    "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1623387641068-17541009769d?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1585846416120-3a7354ed7d39?auto=format&fit=crop&w=700&q=80"
  ],
  dogAcc: [
    "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=700&q=80"
  ],
  catFood: [
    "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80"
  ],
  catAcc: [
    "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=700&q=80"
  ],
  birdFood: [
    "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=700&q=80"
  ],
  birdAcc: [
    "https://images.unsplash.com/photo-1544923408-75c5cef46f14?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1518992028580-6d57bd80f2dd?auto=format&fit=crop&w=700&q=80"
  ],
  fishFood: [
    "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=700&q=80"
  ],
  fishAcc: [
    "https://images.unsplash.com/photo-1520302519878-3fba1050fd28?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1516683037151-9a17603a8dc7?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=700&q=80"
  ]
};

// 52 Curated Ultra-Premium Products (13 per Category: Dogs, Cats, Birds, Fish)
const PRODUCTS = [
  // ================= DOGS (13) =================
  { id: 1, name: "Norwegian Wild Salmon & Kelp Kibble", category: "dogs", type: "food", price: 420000, rating: 4.9, weight: "4 kg", origin: "Norway", image: IMG_POOL.dogFood[0], desc: "Cold-pressed wild Atlantic salmon enriched with Nordic sea kelp for lustrous coats and joint vitality." },
  { id: 2, name: "Wagyu Beef & Sweet Potato Holistic Feast", category: "dogs", type: "food", price: 510000, rating: 5.0, weight: "3.5 kg", origin: "Japan / EU", image: IMG_POOL.dogFood[1], desc: "Slow-baked grain-free recipe crafted with grass-fed beef, pumpkin, and prebiotic chicory root." },
  { id: 3, name: "Freeze-Dried Venison & Blueberry Bites", category: "dogs", type: "food", price: 165000, rating: 4.8, weight: "250 g", origin: "New Zealand", image: IMG_POOL.dogFood[2], desc: "Single-ingredient raw training rewards gently freeze-dried to lock in bioavailable enzymes." },
  { id: 4, name: "Organic Lamb & Quinoa Puppy Formula", category: "dogs", type: "food", price: 390000, rating: 4.9, weight: "4 kg", origin: "Switzerland", image: IMG_POOL.dogFood[3], desc: "Balanced DHA and calcium nutrition formulated specifically for growing breeds up to 14 months." },
  { id: 5, name: "Hip & Joint Green-Lipped Mussel Chews", category: "dogs", type: "food", price: 210000, rating: 4.7, weight: "60 Chews", origin: "New Zealand", image: IMG_POOL.dogFood[0], desc: "Veterinary-grade glucosamine, chondroitin, and marine lipids in a soft duck-flavored chew." },
  { id: 6, name: "Cold-Pressed Alaskan Pollock Omega Oil", category: "dogs", type: "food", price: 185000, rating: 4.9, weight: "500 ml", origin: "USA", image: IMG_POOL.dogFood[1], desc: "Pure EPA & DHA liquid supplement that eliminates dry skin and supports cardiovascular health." },
  { id: 7, name: "Florentine Full-Grain Leather Collar", category: "dogs", type: "accessories", price: 480000, rating: 5.0, weight: "Sizes S–XL", origin: "Italy", image: IMG_POOL.dogAcc[0], desc: "Hand-stitched vegetable-tanned Tuscan leather finished with solid brushed brass hardware." },
  { id: 8, name: "Orthopedic Memory Foam Velvet Lounge Bed", category: "dogs", type: "accessories", price: 1250000, rating: 4.9, weight: "110 x 80 cm", origin: "Germany", image: IMG_POOL.dogAcc[1], desc: "Dual-layer medical-grade orthopedic foam wrapped in stain-resistant Italian bouclé velvet." },
  { id: 9, name: "Braided Silk-Nylon Climbing Rope Leash", category: "dogs", type: "accessories", price: 310000, rating: 4.8, weight: "1.8 meters", origin: "France", image: IMG_POOL.dogAcc[2], desc: "Ergonomic shock-absorbing leash featuring an aviation-grade locking carabiner." },
  { id: 10, name: "Elevated Marble & Oak Ceramic Bowl Set", category: "dogs", type: "accessories", price: 540000, rating: 4.9, weight: "2 x 900 ml", origin: "Denmark", image: IMG_POOL.dogAcc[3], desc: "Anti-whisker-fatigue stoneware bowls set into a sustainably harvested solid oak stand." },
  { id: 11, name: "All-Weather Merino Wool Quilted Coat", category: "dogs", type: "accessories", price: 620000, rating: 4.8, weight: "Sizes XS–XL", origin: "UK", image: IMG_POOL.dogAcc[0], desc: "Water-repellent waxed cotton shell lined with breathable Scottish merino wool." },
  { id: 12, name: "Smart GPS Activity & Health Collar Tracker", category: "dogs", type: "accessories", price: 980000, rating: 4.7, weight: "38 g", origin: "Switzerland", image: IMG_POOL.dogAcc[2], desc: "Real-time LTE location tracking, sleep quality analytics, and temperature alerts." },
  { id: 13, name: "Artisanal Natural Rubber Puzzle Feeder", category: "dogs", type: "accessories", price: 195000, rating: 4.8, weight: "Medium/Large", origin: "Netherlands", image: IMG_POOL.dogAcc[1], desc: "Cognitive enrichment slow-feeder crafted from non-toxic, sustainably tapped tree rubber." },

  // ================= CATS (13) =================
  { id: 14, name: "Yellowfin Tuna & Prawn Velvet Mousse", category: "cats", type: "food", price: 290000, rating: 5.0, weight: "12 x 85 g", origin: "Japan", image: IMG_POOL.catFood[0], desc: "Silky steamed tuna loin and wild shrimp in hydrating bone broth for discerning felines." },
  { id: 15, name: "Free-Range Duck & Cranberries Indoor Kibble", category: "cats", type: "food", price: 375000, rating: 4.9, weight: "3 kg", origin: "France", image: IMG_POOL.catFood[1], desc: "Formulated to support urinary tract pH balance and gentle hairball elimination." },
  { id: 16, name: "Freeze-Dried Chicken Heart & Quail Egg Treats", category: "cats", type: "food", price: 145000, rating: 4.9, weight: "120 g", origin: "Canada", image: IMG_POOL.catFood[2], desc: "Taurine-rich raw superfood morsels that satisfy natural carnivorous instincts." },
  { id: 17, name: "Scottish Salmon & Goat Milk Kitten Pate", category: "cats", type: "food", price: 310000, rating: 4.8, weight: "12 x 85 g", origin: "UK", image: IMG_POOL.catFood[0], desc: "Gentle digestive nutrition enriched with colostrum and essential amino acids." },
  { id: 18, name: "Organic Silvervine & Catnip Infused Drops", category: "cats", type: "food", price: 115000, rating: 4.7, weight: "100 g", origin: "Japan", image: IMG_POOL.catFood[1], desc: "Crunchy dental-cleaning treats infused with wild-harvested Japanese Matatabi." },
  { id: 19, name: "Urinary & Renal Botanical Broth Elixir", category: "cats", type: "food", price: 175000, rating: 4.9, weight: "6 x 150 ml", origin: "Germany", image: IMG_POOL.catFood[2], desc: "Slow-simmered turkey and cranberry hydration topper for cats who drink sparingly." },
  { id: 20, name: "Architectural Birch & Bouclé Cat Tower", category: "cats", type: "accessories", price: 1850000, rating: 5.0, weight: "145 cm Height", origin: "Sweden", image: IMG_POOL.catAcc[0], desc: "Sculptural multi-level feline sanctuary with replaceable natural sisal scratching columns." },
  { id: 21, name: "Self-Cleaning Whisper-Quiet Smart Litter Suite", category: "cats", type: "accessories", price: 3450000, rating: 4.9, weight: "65L Globe", origin: "USA", image: IMG_POOL.catAcc[1], desc: "Automated odor-sealed sifting system with health weight monitoring and UV sterilization." },
  { id: 22, name: "Ceramic Cascading Lotus Water Fountain", category: "cats", type: "accessories", price: 460000, rating: 4.8, weight: "2.2 Liters", origin: "South Korea", image: IMG_POOL.catAcc[2], desc: "Lead-free glazed porcelain fountain with triple-stage activated carbon filtration." },
  { id: 23, name: "Hand-Felted Merino Wool Cave Cocoon", category: "cats", type: "accessories", price: 390000, rating: 4.9, weight: "50 cm Diameter", origin: "Nepal / EU", image: IMG_POOL.catAcc[3], desc: "Thermoregulating organic wool hideaway naturally resistant to odors and static." },
  { id: 24, name: "Suede Breakaway Collar with Gold Bell", category: "cats", type: "accessories", price: 180000, rating: 4.8, weight: "Adjustable", origin: "Italy", image: IMG_POOL.catAcc[0], desc: "Ultra-soft microfiber suede engineered with a calibrated safety release clasp." },
  { id: 25, name: "Panoramic Bubble Backpack Carrier", category: "cats", type: "accessories", price: 690000, rating: 4.7, weight: "Up to 9 kg", origin: "France", image: IMG_POOL.catAcc[1], desc: "Airline-approved ventilated vegan leather carrier with tinted UV-shielded dome." },
  { id: 26, name: "Interactive Feather & Laser Motion Orb", category: "cats", type: "accessories", price: 240000, rating: 4.8, weight: "USB-C", origin: "Japan", image: IMG_POOL.catAcc[2], desc: "Autonomous obstacle-avoiding enrichment toy with replaceable pheasant feather wands." },

  // ================= BIRDS (13) =================
  { id: 27, name: "Amazonian Rainforest Macaw & Parrot Blend", category: "birds", type: "food", price: 265000, rating: 4.9, weight: "2.5 kg", origin: "Brazil / EU", image: IMG_POOL.birdFood[0], desc: "Vibrant medley of sprouted seeds, Brazil nuts, papaya, hibiscus petals, and bee pollen." },
  { id: 28, name: "Organic Cold-Pressed Avian Wellness Pellets", category: "birds", type: "food", price: 295000, rating: 5.0, weight: "2 kg", origin: "USA", image: IMG_POOL.birdFood[1], desc: "Veterinarian-formulated daily nutrition free from artificial dyes, sugars, or preservatives." },
  { id: 29, name: "Canary & Finch Wildflower Honey Seed Mix", category: "birds", type: "food", price: 135000, rating: 4.8, weight: "1.5 kg", origin: "Belgium", image: IMG_POOL.birdFood[2], desc: "Triple-cleaned canary grass, chia, niger seed, and crushed oyster shell for songbirds." },
  { id: 30, name: "Plumage Radiance Spirulina & Biotin Tonic", category: "birds", type: "food", price: 155000, rating: 4.9, weight: "250 ml", origin: "Germany", image: IMG_POOL.birdFood[0], desc: "Liquid molting support rich in essential amino acids for vibrant, iridescent feathers." },
  { id: 31, name: "Sun-Dried Fig, Mango & Almond Foraging Treats", category: "birds", type: "food", price: 125000, rating: 4.8, weight: "300 g", origin: "Spain", image: IMG_POOL.birdFood[1], desc: "Human-grade unsulfured orchard fruits and raw almonds for cognitive reward training." },
  { id: 32, name: "Calcium & Trace Mineral Cuttlebone Trio", category: "birds", type: "food", price: 85000, rating: 4.7, weight: "3 Pack", origin: "Portugal", image: IMG_POOL.birdFood[2], desc: "Natural marine cuttlebone essential for beak conditioning and skeletal strength." },
  { id: 33, name: "Wrought-Iron & Brass Architectural Aviary", category: "birds", type: "accessories", price: 2950000, rating: 5.0, weight: "165 x 85 cm", origin: "Italy", image: IMG_POOL.birdAcc[0], desc: "Powder-coated non-toxic estate cage with panoramic viewing bars and rolling brass casters." },
  { id: 34, name: "Natural Java Coffee Wood Tabletop Playstand", category: "birds", type: "accessories", price: 640000, rating: 4.9, weight: "65 cm Wide", origin: "Indonesia", image: IMG_POOL.birdAcc[1], desc: "Sustainably harvested gnarled hardwood branches offering varied grip diameters for foot health." },
  { id: 35, name: "Full-Spectrum Avian UV-B Daylight Lamp", category: "birds", type: "accessories", price: 490000, rating: 4.9, weight: "24W Flicker-Free", origin: "Germany", image: IMG_POOL.birdAcc[2], desc: "Simulates natural sunlight to synthesize Vitamin D3 and enhance natural color vision." },
  { id: 36, name: "Hand-Carved Coconut & Mahogany Foraging Puzzle", category: "birds", type: "accessories", price: 175000, rating: 4.8, weight: "35 cm", origin: "Thailand", image: IMG_POOL.birdAcc[0], desc: "Rotating wooden drawers designed to prevent boredom and feather plucking in intelligent parrots." },
  { id: 37, name: "Clip-On Rain-Mist Avian Bathing Sanctuary", category: "birds", type: "accessories", price: 210000, rating: 4.7, weight: "Large", origin: "Netherlands", image: IMG_POOL.birdAcc[1], desc: "Shatter-resistant crystal-clear bath box with textured non-slip perch." },
  { id: 38, name: "Silk-Weave Avian Flight Harness & Leash", category: "birds", type: "accessories", price: 230000, rating: 4.8, weight: "Sizes XS–L", origin: "USA", image: IMG_POOL.birdAcc[2], desc: "Featherweight elastic-lined harness enabling safe outdoor flight exploration." },
  { id: 39, name: "Mineral-Infused Pumice Beak & Nail Perch", category: "birds", type: "accessories", price: 115000, rating: 4.8, weight: "28 cm", origin: "Belgium", image: IMG_POOL.birdAcc[0], desc: "Ergonomic textured perch that gently files claws while remaining soft on tender foot pads." },

  // ================= FISH (13) =================
  { id: 40, name: "Astaxanthin Color-Enhancing Discus Granules", category: "fish", type: "food", price: 165000, rating: 5.0, weight: "250 g", origin: "Germany", image: IMG_POOL.fishFood[0], desc: "Slow-sinking micro-granules packed with natural krill and Haematococcus algae for vivid reds and blues." },
  { id: 41, name: "Organic Spirulina & Chlorella Herbivore Wafers", category: "fish", type: "food", price: 140000, rating: 4.9, weight: "300 g", origin: "Japan", image: IMG_POOL.fishFood[1], desc: "Non-clouding sinking wafers tailored for plecos, cichlids, and grazing marine tangs." },
  { id: 42, name: "Freeze-Dried Bloodworms & Brine Shrimp Feast", category: "fish", type: "food", price: 120000, rating: 4.8, weight: "100 g", origin: "USA", image: IMG_POOL.fishFood[2], desc: "High-protein pathogen-free delicacy ideal for Bettas, tetras, and tropical community tanks." },
  { id: 43, name: "Japanese Nishikigoi Wheat-Germ Koi Pellets", category: "fish", type: "food", price: 340000, rating: 4.9, weight: "3 kg", origin: "Japan", image: IMG_POOL.fishFood[0], desc: "Highly digestible all-season floating pearls formulated by Niigata koi breeders." },
  { id: 44, name: "Marine Reef Coral Plankton & Amino Micro-Feed", category: "fish", type: "food", price: 245000, rating: 4.9, weight: "150 ml", origin: "France", image: IMG_POOL.fishFood[1], desc: "Zooplankton and phytoplankton suspension promoting polyp extension in SPS/LPS corals." },
  { id: 45, name: "Probiotic Betta & Nano-Fish Micro-Pellets", category: "fish", type: "food", price: 95000, rating: 4.8, weight: "80 g", origin: "Japan", image: IMG_POOL.fishFood[2], desc: "Beneficial bacteria-coated floating micro-beads that reduce ammonia waste." },
  { id: 46, name: "Rimless Ultra-Clear Low-Iron Glass Aquarium", category: "fish", type: "accessories", price: 2450000, rating: 5.0, weight: "120 Liters", origin: "Germany", image: IMG_POOL.fishAcc[0], desc: "99.2% optical clarity Optiwhite glass with invisible mitered silicone seams." },
  { id: 47, name: "Smart App-Controlled Reef & Planted LED Light", category: "fish", type: "accessories", price: 1380000, rating: 4.9, weight: "60–90 cm", origin: "USA", image: IMG_POOL.fishAcc[1], desc: "Programmable sunrise-to-moonlight WRGB spectrum engineered for lush aquascapes." },
  { id: 48, name: "Whisper-Silent Stainless Steel Canister Filter", category: "fish", type: "accessories", price: 1620000, rating: 4.9, weight: "1000 L/h", origin: "Japan", image: IMG_POOL.fishAcc[2], desc: "Brushed 304 stainless steel external bio-filter with lily pipe glass inflow/outflow." },
  { id: 49, name: "Natural Dragon Ohko Stone Aquascaping Set", category: "fish", type: "accessories", price: 380000, rating: 4.8, weight: "10 kg Box", origin: "Japan", image: IMG_POOL.fishAcc[0], desc: "Inert sculpted clay-stone boulders that create dramatic mountain landscapes without altering pH." },
  { id: 50, name: "Precision Titanium Digital Heater & Controller", category: "fish", type: "accessories", price: 470000, rating: 4.9, weight: "300W", origin: "Germany", image: IMG_POOL.fishAcc[1], desc: "Shatterproof titanium heating element with ±0.1°C dual-sensor temperature precision." },
  { id: 51, name: "Pressurized CO2 Diffuser & Solenoid System", category: "fish", type: "accessories", price: 890000, rating: 4.8, weight: "2L Cylinder", origin: "Italy", image: IMG_POOL.fishAcc[2], desc: "Dual-gauge regulator with micro-mist ceramic diffuser for vibrant aquatic plant growth." },
  { id: 52, name: "Volcanic Mineral Active Aquasoil Substrate", category: "fish", type: "accessories", price: 290000, rating: 4.9, weight: "9 Liters", origin: "Japan", image: IMG_POOL.fishAcc[0], desc: "Nutrient-rich baked volcanic granules that naturally soften water and nourish root feeders." }
];

// Curated Adoption Sanctuary Profiles
const ADOPTION_PETS = [
  {
    id: "pet-1",
    name: "Aurelia",
    species: "dogs",
    breed: "Golden Retriever",
    age: "1.5 Years",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=85",
    traits: ["Gentle Soul", "Leash Trained", "Vaccinated"],
    bio: "Aurelia is a radiant, affectionate Golden Retriever rescued from an estate transition. She adores lakeside walks, classical music, and resting her chin gently on your knee.",
    medical: "Microchipped, spayed, full DHPP & rabies immunization, hip-scored clear."
  },
  {
    id: "pet-2",
    name: "Caspian",
    species: "cats",
    breed: "British Shorthair (Lilac)",
    age: "2 Years",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=85",
    traits: ["Plush Coat", "Calm & Regal", "Indoor Only"],
    bio: "With amber eyes and a velvet coat, Caspian is the quintessential gentleman. He enjoys sunlit window perches and quiet evenings beside a book reader.",
    medical: "Neutered, FeLV/FIV negative, dental prophylaxis completed."
  },
  {
    id: "pet-3",
    name: "Solstice",
    species: "birds",
    breed: "Sun Conure Parrot",
    age: "3 Years",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=85",
    traits: ["Hand-Tamed", "Mimics Melodies", "Social"],
    bio: "Solstice greets every morning with cheerful chirps and loves perching on shoulders. She thrives on fresh mango slices and foraging puzzles.",
    medical: "Avian polyomavirus & PBFD negative, DNA-sexed, wing-feather intact."
  },
  {
    id: "pet-4",
    name: "Kuro & Shiro",
    species: "fish",
    breed: "Show-Grade Butterfly Koi Pair",
    age: "1 Year",
    gender: "Bonded Pair",
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=85",
    traits: ["Flowing Fins", "Hand-Feeding", "Pond / Large Tank"],
    bio: "A serene, inseparable pair of metallic platinum and sumi-ink Butterfly Koi bred for tranquil courtyard ponds or 400L+ architectural aquariums.",
    medical: "Quarantined 60 days, parasite-free certified by our aquatic specialist."
  },
  {
    id: "pet-5",
    name: "Atlas",
    species: "dogs",
    breed: "Siberian Husky",
    age: "2 Years",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=800&q=85",
    traits: ["Athletic", "Bicolor Eyes", "Smart"],
    bio: "Atlas is a striking, loyal companion ideal for active guardians who love mountain hikes around Chimgan and crisp morning runs.",
    medical: "Neutered, heartworm negative, complete vaccination passport."
  },
  {
    id: "pet-6",
    name: "Cleo",
    species: "cats",
    breed: "Maine Coon",
    age: "1 Year",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=85",
    traits: ["Gentle Giant", "Dog-Friendly", "Playful"],
    bio: "Cleo combines tufted lynx ears with a remarkably sweet, chirpy personality. She plays fetch with felt mice and greets guests at the door.",
    medical: "Echocardiogram HCM clear, spayed, microchipped."
  }
];

// Board-Certified Veterinary Specialists
const VETS = [
  {
    id: "vet-1",
    name: "Dr. Elena Rostova, DVM",
    specialty: "Chief Internal Medicine & Canine/Feline Surgery",
    experience: "14 Years Experience • Zurich & Tashkent",
    clinic: "PET WORLD Flagship Suite, Mirabad",
    fee: 250000,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "vet-2",
    name: "Dr. Timur Alimov, PhD",
    specialty: "Avian & Exotic Companion Medicine",
    experience: "11 Years Experience • Avian Board Certified",
    clinic: "Sanctuary Wing, Amir Temur Ave",
    fee: 220000,
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "vet-3",
    name: "Dr. Sophia Lindqvist",
    specialty: "Clinical Nutrition & Holistic Dermatology",
    experience: "9 Years Experience • Stockholm Alumni",
    clinic: "PET WORLD Wellness Atelier",
    fee: 200000,
    avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "vet-4",
    name: "Dr. Rustam Bekmurodov",
    specialty: "Aquatic Pathobiology & Reef Systems",
    experience: "12 Years Experience • Marine Diagnostics",
    clinic: "AquaLab Diagnostic Center",
    fee: 190000,
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80"
  }
];

// Verified Customer Reviews
const REVIEWS = [
  {
    name: "Madina Yusupova",
    pet: "Guardian of Leo (Golden Retriever)",
    rating: 5,
    text: "The Orthopedic Velvet Lounge Bed and Norwegian Salmon Kibble transformed Leo's coat within three weeks. Delivery in Tashkent arrived in signature gift packaging within two hours.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Sardor Rakhimov",
    pet: "Guardian of Mochi (British Shorthair)",
    rating: 5,
    text: "Booking an appointment with Dr. Elena Rostova was effortless. The clinic feels like a five-star spa, and Mochi didn't experience a single moment of stress.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Kamila Tursunova",
    pet: "Adopted Solstice (Sun Conure)",
    rating: 5,
    text: "Adopting Solstice through PET WORLD's sanctuary was deeply rewarding. They provided complete avian medical records and helped us set up the Wrought-Iron Aviary.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  }
];

// ================= STATE & LOCALSTORAGE =================
const STORAGE_KEYS = {
  CART: "petworld_cart_v1",
  WISHLIST: "petworld_wishlist_v1",
  APPOINTMENTS: "petworld_appts_v1",
  ADOPTIONS: "petworld_adoptions_v1"
};

let state = {
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [],
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [],
  appointments: JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) || [],
  adoptedIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.ADOPTIONS)) || [],
  filters: {
    search: "",
    category: "all",
    type: "all",
    sort: "featured",
    adoptSpecies: "all"
  }
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(state.appointments));
  localStorage.setItem(STORAGE_KEYS.ADOPTIONS, JSON.stringify(state.adoptedIds));
}

// Format Currency in UZS
function formatUZS(amount) {
  return new Intl.NumberFormat("en-US").format(amount) + " UZS";
}

// Toast Notification
function showToast(message, icon = "fa-circle-check") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color: var(--gold-light)"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ================= RENDER MARKETPLACE =================
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Category filter
  if (state.filters.category !== "all") {
    list = list.filter(p => p.category === state.filters.category);
  }

  // Type filter
  if (state.filters.type !== "all") {
    list = list.filter(p => p.type === state.filters.type);
  }

  // Search filter
  if (state.filters.search.trim() !== "") {
    const q = state.filters.search.toLowerCase();
    list = list.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q)
    );
  }

  // Sort
  if (state.filters.sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.filters.sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (state.filters.sort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countLabel = document.getElementById("resultsCount");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const filtered = getFilteredProducts();

  countLabel.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} curated items`;

  const isFiltered =
    state.filters.category !== "all" ||
    state.filters.type !== "all" ||
    state.filters.search.trim() !== "";
  resetBtn.classList.toggle("hidden", !isFiltered);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-paw"></i>
        <h3>No matching items found</h3>
        <p>Try adjusting your species filter or search keywords.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(product => {
      const isWished = state.wishlist.includes(product.id);
      return `
        <article class="product-card">
          <div class="product-img-wrap" onclick="openProductModal(${product.id})">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <div class="product-badges">
              <span class="tag-badge">${product.category}</span>
              <span class="tag-badge type">${product.type}</span>
            </div>
            <button 
              class="wishlist-toggle ${isWished ? "active" : ""}" 
              onclick="event.stopPropagation(); toggleWishlist(${product.id})"
              aria-label="Save to wishlist"
            >
              <i class="fa-${isWished ? "solid" : "regular"} fa-heart"></i>
            </button>
          </div>
          <div class="product-body">
            <div class="product-meta-top">
              <span>${product.origin} • ${product.weight}</span>
              <span class="rating-pill"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}</span>
            </div>
            <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
            <p class="product-desc-short">${product.desc}</p>
            <div class="product-footer">
              <span class="product-price">${formatUZS(product.price)}</span>
              <button class="add-cart-btn" onclick="addToCart(${product.id})">
                <i class="fa-solid fa-plus"></i> Add
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ================= PRODUCT DETAIL MODAL =================
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const isWished = state.wishlist.includes(product.id);
  const modalBody = document.getElementById("productModalContent");

  modalBody.innerHTML = `
    <div class="modal-split">
      <div class="modal-img-side">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="modal-info-side">
        <span class="section-tag" style="margin-bottom:4px;">${product.category.toUpperCase()} • ${product.type.toUpperCase()}</span>
        <h2>${product.name}</h2>
        <div class="modal-price">${formatUZS(product.price)}</div>
        <p style="color: var(--text-secondary); font-size: 0.94rem;">${product.desc}</p>
        <ul class="modal-specs">
          <li><i class="fa-solid fa-globe"></i> <strong>Provenance:</strong> ${product.origin}</li>
          <li><i class="fa-solid fa-scale-balanced"></i> <strong>Specification:</strong> ${product.weight}</li>
          <li><i class="fa-solid fa-star"></i> <strong>Guardian Rating:</strong> ${product.rating} / 5.0</li>
          <li><i class="fa-solid fa-truck-fast"></i> <strong>Delivery:</strong> Same-day white-glove dispatch</li>
        </ul>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          <button class="btn btn-primary" style="flex:1;" onclick="addToCart(${product.id}); closeProductModal();">
            <i class="fa-solid fa-bag-shopping"></i> Add to Shopping Bag
          </button>
          <button class="btn btn-outline" onclick="toggleWishlist(${product.id}); openProductModal(${product.id});">
            <i class="fa-${isWished ? "solid" : "regular"} fa-heart"></i> ${isWished ? "Saved" : "Wishlist"}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("productModalBackdrop").classList.add("open");
}

function closeProductModal() {
  document.getElementById("productModalBackdrop").classList.remove("open");
}

// ================= CART & WISHLIST ACTIONS =================
function addToCart(productId) {
  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveState();
  updateCartUI();
  const product = PRODUCTS.find(p => p.id === productId);
  showToast(`Added "${product.name}" to your bag`);
}

function updateCartQty(productId, delta) {
  const index = state.cart.findIndex(item => item.id === productId);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveState();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalItems;

  const container = document.getElementById("cartItemsContainer");
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Your bag is empty</h4>
        <p>Explore our 52+ luxury nutrition &amp; lifestyle essentials.</p>
      </div>
    `;
    document.getElementById("cartSubtotal").textContent = "0 UZS";
    document.getElementById("cartShipping").textContent = "Free";
    document.getElementById("cartTotal").textContent = "0 UZS";
    return;
  }

  let subtotal = 0;
  container.innerHTML = state.cart
    .map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return "";
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <div class="drawer-item-title">${product.name}</div>
            <div class="drawer-item-price">${formatUZS(lineTotal)}</div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="updateCartQty(${product.id}, -1)">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const shipping = subtotal >= 500000 ? 0 : 35000;
  document.getElementById("cartSubtotal").textContent = formatUZS(subtotal);
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Complimentary" : formatUZS(shipping);
  document.getElementById("cartTotal").textContent = formatUZS(subtotal + shipping);
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast(`Saved "${product.name}" to wishlist`, "fa-heart");
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from wishlist`, "fa-heart-crack");
  }
  saveState();
  renderProducts();
  updateWishlistUI();
}

function updateWishlistUI() {
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  const container = document.getElementById("wishlistItemsContainer");

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h4>No saved favorites yet</h4>
        <p>Tap the heart icon on any product to curate your personal wishlist.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return "";
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <div class="drawer-item-title">${product.name}</div>
            <div class="drawer-item-price">${formatUZS(product.price)}</div>
            <div style="display:flex; gap:8px; margin-top:8px;">
              <button class="add-cart-btn" onclick="addToCart(${product.id})">Move to Bag</button>
              <button class="text-link" onclick="toggleWishlist(${product.id})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// ================= ADOPTION GALLERY & PET PROFILES =================
function renderAdoptions() {
  const grid = document.getElementById("adoptionGrid");
  const list =
    state.filters.adoptSpecies === "all"
      ? ADOPTION_PETS
      : ADOPTION_PETS.filter(p => p.species === state.filters.adoptSpecies);

  grid.innerHTML = list
    .map(pet => {
      const isRequested = state.adoptedIds.includes(pet.id);
      return `
        <div class="pet-card">
          <div class="pet-photo-wrap">
            <img src="${pet.image}" alt="${pet.name}" loading="lazy" />
            <span class="pet-status-badge">
              ${isRequested ? "✓ Application Submitted" : "Available for Adoption"}
            </span>
          </div>
          <div class="pet-card-body">
            <div class="pet-name-row">
              <h3>${pet.name}</h3>
              <span class="pet-age">${pet.age} • ${pet.gender}</span>
            </div>
            <p class="pet-breed">${pet.breed}</p>
            <div class="pet-traits">
              ${pet.traits.map(t => `<span class="trait-chip">${t}</span>`).join("")}
            </div>
            <button class="btn btn-outline btn-full" onclick="openPetProfile('${pet.id}')">
              View Full Profile &amp; Apply
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

function openPetProfile(petId) {
  const pet = ADOPTION_PETS.find(p => p.id === petId);
  if (!pet) return;

  const isRequested = state.adoptedIds.includes(pet.id);
  const content = document.getElementById("petModalContent");

  content.innerHTML = `
    <div class="modal-split">
      <div class="modal-img-side">
        <img src="${pet.image}" alt="${pet.name}" />
      </div>
      <div class="modal-info-side">
        <span class="section-tag">SANCTUARY RESIDENT</span>
        <h2>Meet ${pet.name}</h2>
        <p style="font-weight:600; color:var(--gold-accent); margin-bottom:12px;">
          ${pet.breed} • ${pet.age} • ${pet.gender}
        </p>
        <p style="color:var(--text-secondary); font-size:0.94rem; margin-bottom:16px;">${pet.bio}</p>
        <div style="background:var(--bg-ivory); padding:14px; border-radius:12px; font-size:0.85rem; margin-bottom:20px;">
          <strong><i class="fa-solid fa-stethoscope"></i> Veterinary Clearance:</strong><br/>
          ${pet.medical}
        </div>
        <button 
          class="btn ${isRequested ? "btn-gold" : "btn-primary"} btn-full" 
          onclick="requestAdoption('${pet.id}')"
          ${isRequested ? "disabled" : ""}
        >
          ${isRequested ? "Adoption Concierge Request Sent ✓" : `Request Private Meet & Greet with ${pet.name}`}
        </button>
      </div>
    </div>
  `;

  document.getElementById("petModalBackdrop").classList.add("open");
}

function requestAdoption(petId) {
  if (!state.adoptedIds.includes(petId)) {
    state.adoptedIds.push(petId);
    saveState();
    renderAdoptions();
    openPetProfile(petId);
    const pet = ADOPTION_PETS.find(p => p.id === petId);
    showToast(`Meet & Greet requested for ${pet.name}! Our sanctuary coordinator will call you.`);
  }
}

// ================= VETERINARY DIRECTORY & BOOKING =================
function renderVets() {
  const directory = document.getElementById("vetDirectory");
  const select = document.getElementById("vetSelect");

  directory.innerHTML = VETS.map(
    vet => `
      <div class="vet-card">
        <div class="vet-top">
          <img src="${vet.avatar}" alt="${vet.name}" class="vet-avatar" />
          <div>
            <h4 class="vet-name">${vet.name}</h4>
            <p class="vet-specialty">${vet.specialty}</p>
          </div>
        </div>
        <div class="vet-details">
          <span><i class="fa-solid fa-award"></i> ${vet.experience}</span>
          <span><i class="fa-solid fa-hospital"></i> ${vet.clinic}</span>
          <span><i class="fa-solid fa-tag"></i> Consultation: <strong>${formatUZS(vet.fee)}</strong></span>
        </div>
        <button class="btn btn-outline btn-full" style="padding:10px 18px; font-size:0.84rem;" onclick="selectVetForBooking('${vet.id}')">
          Select Specialist
        </button>
      </div>
    `
  ).join("");

  select.innerHTML = VETS.map(
    vet => `<option value="${vet.id}">${vet.name} — ${formatUZS(vet.fee)}</option>`
  ).join("");
}

function selectVetForBooking(vetId) {
  document.getElementById("vetSelect").value = vetId;
  document.getElementById("bookingPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Specialist selected in booking form");
}

function renderAppointments() {
  const list = document.getElementById("appointmentsList");
  const countEl = document.getElementById("apptCount");
  countEl.textContent = state.appointments.length;

  if (state.appointments.length === 0) {
    list.innerHTML = `<p style="font-size:0.82rem; color:var(--text-muted);">No upcoming appointments scheduled.</p>`;
    return;
  }

  list.innerHTML = state.appointments
    .map(
      appt => `
        <div class="appt-item">
          <div>
            <strong>${appt.petName} (${appt.species})</strong> • ${appt.vetName}<br/>
            <span style="color:var(--text-muted);">${appt.date} at ${appt.time}</span>
          </div>
          <button class="cancel-appt-btn" onclick="cancelAppointment('${appt.id}')" title="Cancel Visit">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `
    )
    .join("");
}

function cancelAppointment(id) {
  state.appointments = state.appointments.filter(a => a.id !== id);
  saveState();
  renderAppointments();
  showToast("Appointment cancelled");
}

// ================= REVIEWS =================
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = REVIEWS.map(
    rev => `
      <div class="review-card reveal">
        <div class="review-stars">
          ${'<i class="fa-solid fa-star"></i>'.repeat(rev.rating)}
        </div>
        <p class="review-text">"${rev.text}"</p>
        <div class="reviewer-meta">
          <img src="${rev.avatar}" alt="${rev.name}" class="reviewer-avatar" />
          <div>
            <div class="reviewer-name">${rev.name}</div>
            <div class="reviewer-pet">${rev.pet}</div>
          </div>
        </div>
      </div>
    `
  ).join("");
}

// ================= EVENT LISTENERS & INITIALIZATION =================
document.addEventListener("DOMContentLoaded", () => {
  // Set min date on booking calendar to today
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("apptDate").setAttribute("min", today);
  document.getElementById("apptDate").value = today;

  // Initial Renders
  renderProducts();
  renderAdoptions();
  renderVets();
  renderAppointments();
  renderReviews();
  updateCartUI();
  updateWishlistUI();

  // Search Input
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", e => {
    state.filters.search = e.target.value;
    clearSearchBtn.classList.toggle("hidden", state.filters.search === "");
    renderProducts();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.filters.search = "";
    clearSearchBtn.classList.add("hidden");
    renderProducts();
  });

  // Category Pills
  document.querySelectorAll("#categoryFilters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryFilters .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filters.category = btn.dataset.category;
      renderProducts();
    });
  });

  // Type & Sort Selects
  document.getElementById("typeFilter").addEventListener("change", e => {
    state.filters.type = e.target.value;
    renderProducts();
  });

  document.getElementById("sortFilter").addEventListener("change", e => {
    state.filters.sort = e.target.value;
    renderProducts();
  });

  // Reset Filters
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.filters.search = "";
    state.filters.category = "all";
    state.filters.type = "all";
    state.filters.sort = "featured";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    document.getElementById("typeFilter").value = "all";
    document.getElementById("sortFilter").value = "featured";
    document.querySelectorAll("#categoryFilters .pill").forEach(b => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    renderProducts();
  });

  // Adoption Filters
  document.querySelectorAll(".adoption-filters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".adoption-filters .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filters.adoptSpecies = btn.dataset.adopt;
      renderAdoptions();
    });
  });

  // Booking Form Submit
  document.getElementById("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const vetId = document.getElementById("vetSelect").value;
    const vet = VETS.find(v => v.id === vetId);
    const newAppt = {
      id: "appt-" + Date.now(),
      vetName: vet.name,
      petName: document.getElementById("petNameInput").value.trim(),
      species: document.getElementById("petSpeciesSelect").value,
      date: document.getElementById("apptDate").value,
      time: document.getElementById("apptTime").value,
      owner: document.getElementById("ownerNameInput").value.trim()
    };

    state.appointments.unshift(newAppt);
    saveState();
    renderAppointments();
    e.target.reset();
    document.getElementById("apptDate").value = today;
    showToast(`Confirmed visit for ${newAppt.petName} with ${vet.name}!`);
  });

  // Drawers & Modals Controls
  const cartBackdrop = document.getElementById("cartBackdrop");
  const wishlistBackdrop = document.getElementById("wishlistBackdrop");
  const productModalBackdrop = document.getElementById("productModalBackdrop");
  const petModalBackdrop = document.getElementById("petModalBackdrop");

  document.getElementById("openCartBtn").addEventListener("click", () => cartBackdrop.classList.add("open"));
  document.getElementById("closeCartBtn").addEventListener("click", () => cartBackdrop.classList.remove("open"));
  cartBackdrop.addEventListener("click", e => {
    if (e.target === cartBackdrop) cartBackdrop.classList.remove("open");
  });

  document.getElementById("openWishlistBtn").addEventListener("click", () => wishlistBackdrop.classList.add("open"));
  document.getElementById("closeWishlistBtn").addEventListener("click", () => wishlistBackdrop.classList.remove("open"));
  wishlistBackdrop.addEventListener("click", e => {
    if (e.target === wishlistBackdrop) wishlistBackdrop.classList.remove("open");
  });

  document.getElementById("closeProductModal").addEventListener("click", closeProductModal);
  productModalBackdrop.addEventListener("click", e => {
    if (e.target === productModalBackdrop) closeProductModal();
  });

  document.getElementById("closePetModal").addEventListener("click", () => petModalBackdrop.classList.remove("open"));
  petModalBackdrop.addEventListener("click", e => {
    if (e.target === petModalBackdrop) petModalBackdrop.classList.remove("open");
  });

  // Checkout Demo
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Add items to your bag before checking out", "fa-circle-info");
      return;
    }
    state.cart = [];
    saveState();
    updateCartUI();
    cartBackdrop.classList.remove("open");
    showToast("Thank you! Your PET WORLD concierge order has been placed.");
  });

  // Mobile Menu Toggle
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // Navbar Scroll & Intersection Observer for Reveal Animations
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 30);
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
});