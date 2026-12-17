/**
 * TerraBot — offline retrieval over the Understory syllabus.
 * No network, no libraries: tokenize, drop stop-words, expand synonyms,
 * stem lightly, then score with a typo allowance.
 */

export type Entry = {
  id: string;
  category: string;
  principle: boolean;
  question: string;
  answer: string;
  tags: string[];
  related: string[];
};

export const knowledge: Entry[] = [
  {
    id: "what-is",
    category: "Ethics",
    principle: false,
    question: "What is permaculture?",
    answer:
      "Permaculture is a design system for meeting human needs inside the limits of living systems. Bill Mollison and David Holmgren developed it in Tasmania in the 1970s, first as permanent agriculture, then as permanent culture. It is not a plant list or a garden style. A food forest, a rental kitchen, a water budget, or a neighbourhood orchard can all be permaculture if the relationships were designed. The 72-hour Permaculture Design Certificate follows the territory of Mollison’s Designers’ Manual.",
    tags: ["definition", "permaculture", "mollison", "holmgren", "history", "pdc", "design"],
    related: ["prime", "ethics-three", "certificate"],
  },
  {
    id: "prime",
    category: "Ethics",
    principle: false,
    question: "What is the prime directive?",
    answer:
      "Mollison’s prime directive, still quoted in core curricula: the only ethical decision is to take responsibility for our own existence and that of our children. It is not a slogan about buying a self-reliance kit. It refuses to outsource the consequences of food, water, energy, and waste. Beside it sit the attitudinal principles: work with nature rather than against it; the problem is the solution; make the least change for the greatest effect; the yield of a system is theoretically unlimited; everything gardens.",
    tags: ["prime directive", "responsibility", "mollison", "attitude"],
    related: ["ethics-three", "what-is", "small-slow"],
  },
  {
    id: "ethics-three",
    category: "Ethics",
    principle: true,
    question: "What are the three ethics?",
    answer:
      "Earth care is provision for all life systems to continue and multiply. People care is provision for people to access what they need to exist — including time, not only comfort. Fair share, Holmgren’s working phrase, is set limits to consumption and redistribute surplus. Mollison taught limits to consumption and population; PINA says “limits aware.” This course uses fair share as the rule and refuses the cruel reading that treats other people’s families as a design variable. Run every technique through the three ethics before you fall in love with it.",
    tags: ["earth care", "people care", "fair share", "limits", "ethics"],
    related: ["earth", "people", "fair"],
  },
  {
    id: "earth",
    category: "Ethics",
    principle: false,
    question: "What does earth care require in a design?",
    answer:
      "Earth care fails if a harvest is bought by sterilising soil, emptying a spring, or poisoning a food web. Soil, water, forests, and the creatures you did not plant are not the backdrop. A swale that helps your ridge and dries a neighbour’s spring fails, as does a guild copied onto a remnant of original vegetation that should have stayed zone 5. When two options yield the same this year, prefer the one that does not send the bill forward.",
    tags: ["earth care", "soil", "wildlife", "ethics"],
    related: ["ethics-three", "soil-texture", "zone5"],
  },
  {
    id: "people",
    category: "Ethics",
    principle: false,
    question: "What does people care mean for a designer?",
    answer:
      "People care includes the client, the household, neighbours downstream, and whoever maintains the system after the designer goes home. A garden nobody has time to water is a people-care failure, and so is a plan that only works on unpaid Saturday labour. The client interview is observation of people: what they eat, who cooks, how much time exists, what they refuse. Goals in their words beat goals in yours. Legible maps are part of consent.",
    tags: ["people care", "client", "interview", "maintenance", "ethics"],
    related: ["ethics-three", "design-cycle", "invisible"],
  },
  {
    id: "fair",
    category: "Ethics",
    principle: false,
    question: "How do I apply fair share to a glut or a catchment?",
    answer:
      "Fair share becomes physical when the basket is full or the tank is large. Preserve, trade, gift, or return fertility to the soil. Landfill is a design failure. A roof tank that takes so much of a shared spring that a downstream household loses its only water is not preparedness; it is a taking. The limit you can actually design is your own consumption — energy, water, stuff, attention — and the return of surplus. Start with the household you control.",
    tags: ["fair share", "surplus", "glut", "catchment", "limits", "ethics"],
    related: ["ethics-three", "yield", "water-cycle"],
  },
  {
    id: "observe",
    category: "Principles",
    principle: true,
    question: "What does observe and interact mean?",
    answer:
      "The proverb is “beauty is in the eye of the beholder.” Your taste is not data, and a scruffy edge may be habitat or a sign of compaction. Indicators include wind-shaped trees, a greener line in a paddock, silt where water slowed, and the paths animals already use. Mollison preferred protracted and thoughtful observation over protracted and thoughtless labour. Stay longer than your first idea. Begin a base map with boundaries, north, water, and the things you do not yet know.",
    tags: ["observe", "interact", "indicators", "landscape", "principle 1"],
    related: ["base-map", "sectors", "what-is"],
  },
  {
    id: "energy",
    category: "Principles",
    principle: true,
    question: "What does catch and store energy mean?",
    answer:
      "The proverb is “make hay while the sun shines.” The sun is the primary income. Stores include water held high, biomass, soil carbon, thermal mass, a pantry, saved seed, and skill in a person. Mollison’s cycling rule: use a resource at its highest useful potential, then cascade it. Roof water can be drinking water before irrigation, if quality and the law allow. Fossil fuel is ancient sunlight spent in a hurry. Storage still has a fair-share limit.",
    tags: ["energy", "store", "sun", "cascade", "biomass", "principle 2"],
    related: ["water-cycle", "climate", "passive-solar"],
  },
  {
    id: "yield",
    category: "Principles",
    principle: true,
    question: "What does obtain a yield mean?",
    answer:
      "The proverb is “you can’t work on an empty stomach.” People abandon systems that do not feed them, and then earth care fails with the project. Needs, yields, and behaviours belong on one table for every element — including the inconvenient behaviour, such as a chicken scratching seedlings. “The yield of a system is theoretically unlimited” means functions can be stacked by design. It is not a permit to extract until the store is gone. Early yields keep the household inside the work.",
    tags: ["yield", "needs", "harvest", "stack", "principle 3"],
    related: ["needs-yields", "guild", "fair"],
  },
  {
    id: "feedback",
    category: "Principles",
    principle: true,
    question: "What does apply self-regulation and accept feedback mean?",
    answer:
      "The proverb is the seventh-generation line: consequences outlive the person who refused the signal. Negative feedback steadies a system, like a float valve or a predator responding to prey. Positive feedback amplifies, like a rill that cuts a gully. A pest outbreak is first read as information about stress, a missing predator, or an endless meal — not as a reason to spray. Designs need a way to be changed: valves, staged plantings, and a notebook.",
    tags: ["feedback", "self-regulation", "pest", "seventh", "principle 4"],
    related: ["design-cycle", "ipm", "ethics-three"],
  },
  {
    id: "renewable",
    category: "Principles",
    principle: true,
    question: "What does use and value renewable resources mean?",
    answer:
      "The proverb is “let nature take its course,” which does not mean abandon pruning, husbandry, or fire safety. It means prefer processes that continue on sunlight. Trees lift nutrients, drop mulch, slow wind, and store carbon — Mollison’s energy transactions. Biological resources such as nitrogen fixers and grazing still have needs and a duty of care. Appropriate technology reduces demand before it adds generation. A larger panel on a leaky room is a sales pitch.",
    tags: ["renewable", "trees", "biological", "technology", "principle 5"],
    related: ["trees", "passive-solar", "animals"],
  },
  {
    id: "waste",
    category: "Principles",
    principle: true,
    question: "What does produce no waste mean?",
    answer:
      "The proverbs are “a stitch in time saves nine” and “waste not, want not.” Waste is a resource with no destination, or a harm with no owner. Soil cover, compost, and chop-and-drop close the organic loop. Greywater must match quality to use, stay off edible leaves, and follow local law. Human nutrients are part of the syllabus, but this course will not give a backyard sanitation recipe: containment, time, and the regulation are the design. Improvised sanitation fails earth care and people care together.",
    tags: ["waste", "compost", "greywater", "nutrient", "principle 6"],
    related: ["soil-texture", "compost", "greywater"],
  },
  {
    id: "patterns",
    category: "Principles",
    principle: true,
    question: "What does design from patterns to details mean?",
    answer:
      "The proverb is “can’t see the forest for the trees.” Branching, spirals, nets, and lobes are forms with jobs. The species catalogue is a late document. Zones, sectors, and Yeomans’ scale of permanence are the overlays a PDC design is expected to show. Draw bubbles — orchard, work yard, quiet sit — before cultivars. Design by exclusion: rule out where an element must not go, then detail what remains. A pattern that the maintainer cannot use loses to people care.",
    tags: ["patterns", "details", "overlay", "principle 7"],
    related: ["zones", "sectors", "scale"],
  },
  {
    id: "integrate",
    category: "Principles",
    principle: true,
    question: "What does integrate rather than segregate mean?",
    answer:
      "The proverb is “many hands make light work.” Mollison’s core practical move is relative location: place elements so one element’s yield meets another’s need and so your walking does the carrying. Each element should do several functions. Each important function should have several supports, which is redundancy. Segregation still has honest uses — a well away from a toilet, a fire-clear zone, a bench chickens cannot reach. Integration fails when one element’s yield is another’s misery.",
    tags: ["integrate", "relative location", "redundancy", "principle 8"],
    related: ["guild", "animals", "needs-yields"],
  },
  {
    id: "small-slow",
    category: "Principles",
    principle: true,
    question: "What does use small and slow solutions mean?",
    answer:
      "The proverbs are “slow and steady wins the race” and “the bigger they are, the harder they fall.” Make the least change for the greatest effect: shade a window before you rebuild a house. Mollison favoured small-scale intensive systems you can actually tend. Start at the door. Accelerate succession by helping the next stage with pioneers, mulch, and shelter — do not plant a climax postcard into compacted bare ground. A short swale you can repair beats a kilometre of guesswork.",
    tags: ["small", "slow", "succession", "least change", "principle 9"],
    related: ["succession", "seed", "swale"],
  },
  {
    id: "diversity",
    category: "Principles",
    principle: true,
    question: "What does use and value diversity mean?",
    answer:
      "The proverb is “don’t put all your eggs in one basket.” Useful diversity is species, genetic, structural, temporal, and cultural — each for a reason. A rare plant with no role is a collection, not a design. One water source, one cultivar, or one person who understands the maintenance is a monoculture of risk. Functional diversity also means a second way to meet an important need. Do not post a plant across a bioregion because a photograph looked wholesome.",
    tags: ["diversity", "polyculture", "resilience", "principle 10"],
    related: ["climates", "ipm", "guild"],
  },
  {
    id: "edge",
    category: "Principles",
    principle: true,
    question: "What does use edges and value the marginal mean?",
    answer:
      "The proverb warns you not to assume the well-beaten path is the right one. Where two systems meet — pond and bank, forest and field — life is often richer. Increase edge on purpose with a lobed pond, a hedge, or a keyhole bed. Keep other edges clean: a fire break and a vehicle track. Social edges matter too: renters, elders, and the neighbour who receives your runoff. Some margins, especially remnant vegetation, should stay unused.",
    tags: ["edge", "marginal", "boundary", "principle 11"],
    related: ["swale", "urban", "pond"],
  },
  {
    id: "change",
    category: "Principles",
    principle: true,
    question: "What does creatively use and respond to change mean?",
    answer:
      "The proverb: vision is not seeing things as they are but as they will be. Every landscape has a characteristic shock — fire, flood, drought, frost, illness, a failed income. Design to lower the chance of harm and to live through the event. Succession after shock is part of the principle: a gap can be a planting opportunity, and a changed rainfall is a reason to shift varieties. Intervene at the smallest point that bends the system. Official fire and flood guidance outranks a course.",
    tags: ["change", "catastrophe", "succession", "vision", "principle 12"],
    related: ["fire", "invisible", "design-project"],
  },
  {
    id: "twelve",
    category: "Principles",
    principle: true,
    question: "What are Holmgren’s twelve principles?",
    answer:
      "In order: observe and interact; catch and store energy; obtain a yield; apply self-regulation and accept feedback; use and value renewable resources and services; produce no waste; design from patterns to details; integrate rather than segregate; use small and slow solutions; use and value diversity; use edges and value the marginal; creatively use and respond to change. They are strategies for the ethics, not a rival religion to Mollison’s principles. This course gives each one a module and checks the room against the 72-hour outline.",
    tags: ["twelve", "holmgren", "principles", "list"],
    related: ["observe", "energy", "yield", "patterns"],
  },
  {
    id: "zones",
    category: "Method",
    principle: false,
    question: "How do permaculture zones work?",
    answer:
      "Zones are how often a place is visited, not perfect circles. Zone 0 is the house and, for many teachers, the person. Zone 1 is daily: herbs, salad, compost. Zone 2 is the intensive orchard, small stock, and often the nursery. Zone 3 is broader crop and pasture. Zone 4 is managed harvest of timber and forage. Zone 5 is the wild teacher you mostly do not remodel. Slope, a public path, or a tap will distort the rings. Draw the distortion. If you will not cross the paddock in the rain, that bed is not zone 1.",
    tags: ["zones", "zone 1", "zone 5", "frequency"],
    related: ["sectors", "scale", "patterns"],
  },
  {
    id: "sectors",
    category: "Method",
    principle: false,
    question: "What is a sector?",
    answer:
      "A sector is a wild energy arriving from outside: summer and winter sun, hot or cold wind, fire, flood, noise, view, wildlife, pollution. You admit, deflect, or screen it. You do not schedule it. In the southern hemisphere the winter sun comes from the north, so living spaces and winter gardens want that aspect, with summer shade designed on purpose. Ignoring a fire sector is how a pretty planting becomes a liability. Sectors are arrows on the map.",
    tags: ["sector", "sun", "wind", "fire", "flood"],
    related: ["zones", "passive-solar", "fire"],
  },
  {
    id: "scale",
    category: "Method",
    principle: false,
    question: "What is the scale of permanence?",
    answer:
      "P. A. Yeomans ordered factors from hardest to change to easiest: climate, landform, water, roads and access, trees, buildings, subdivision fences, soil. Soil last surprises people. You will not redesign climate, so name it before you choose plants. Do not site a house in a frost pocket or a flood line and then try to fix landform with flowers. Later teachers add social factors. Say so if you extend the list. The classic eight are the PDC baseline. Design the more permanent first.",
    tags: ["yeomans", "scale of permanence", "climate", "soil"],
    related: ["climate", "water-cycle", "patterns"],
  },
  {
    id: "design-cycle",
    category: "Method",
    principle: false,
    question: "What is SADIMET or OBREDIM?",
    answer:
      "SADIMET is survey, analysis, design, implementation, maintenance, evaluation, tweaking. OBREDIM is observation, boundaries, resources, evaluation, design, implementation, maintenance. Teachers pick one. The non-negotiable part is that maintenance and a return to observation sit inside the process. A course that stops at the master plan has taught a poster. How designers operate: listen, document, show your reasoning, return, and revise. If the client says the design ignores their time, that is data.",
    tags: ["sadimet", "obredim", "design process", "maintenance", "evaluation"],
    related: ["feedback", "base-map", "design-project"],
  },
  {
    id: "base-map",
    category: "Method",
    principle: false,
    question: "What goes on a base map?",
    answer:
      "Boundaries, north, scale, contours if you can get them, buildings, big trees, water, access, and legal easements. Mark confidence. A dashed line is more professional than a confident fiction. Pacing, a hose of known length, and public data are legitimate tools. Trace sectors, zones, slope, and wet lines on overlays. Bubble diagrams come before benches and Latin names. If the design lives only in one head, it fails fair share and it fails succession.",
    tags: ["base map", "mapping", "overlay", "survey"],
    related: ["patterns", "zones", "design-project"],
  },
  {
    id: "needs-yields",
    category: "Living systems",
    principle: false,
    question: "How do I do a needs and yields analysis?",
    answer:
      "For every element write needs, yields, and behaviours. A chicken needs food, water, shelter, and protection. It yields eggs, manure, tillage, and insect control. It also scratches seedlings and roosts high. Leave the behaviour column empty and the bed will surprise you. The design is the arrows between boxes: a yield that meets nothing is a waste problem, and a need met only by a weekly purchase is a leak. The same table works for a tank, a fruit tree, or a person.",
    tags: ["needs", "yields", "behaviours", "analysis", "element"],
    related: ["yield", "integrate", "animals"],
  },
  {
    id: "guild",
    category: "Living systems",
    principle: false,
    question: "What is a guild or a food forest?",
    answer:
      "A guild is a set of deals around a central element, often a fruit tree: mulch, nitrogen, insect habitat, groundcover, a climber, a root that opens soil. If you cannot name the deal, you have a collection. The usual vegetation layers are canopy, low tree, shrub, herb, groundcover, root, and vine. Fungi are often an eighth layer. You will not fill every layer on day one. The pattern travels across climates; the species mostly do not. Do not paste a tropical polyculture into a cold wet garden.",
    tags: ["guild", "food forest", "layers", "polyculture"],
    related: ["integrate", "diversity", "succession"],
  },
  {
    id: "trees",
    category: "Living systems",
    principle: false,
    question: "What are a tree’s energy transactions?",
    answer:
      "In the Designers’ Manual, trees are energy systems. They moderate wind, condense moisture, lift nutrients, drop mulch, shelter stock and houses, and store carbon. A windbreak is a response to a wind sector: height, porosity, and orientation decide shelter versus turbulence. Placement comes before the catalogue. The wrong tree is still wrong — a dense evergreen on the winter-sun side, or a declared weed planted because a forum liked the photo. Name the agreement: orchard, woodlot, or zone 5.",
    tags: ["trees", "windbreak", "forest", "energy transactions"],
    related: ["renewable", "guild", "sectors"],
  },
  {
    id: "animals",
    category: "Living systems",
    principle: false,
    question: "How do animals fit a permaculture design?",
    answer:
      "Animals are yields and impacts. Chickens till, manure, and eat insects, and they will strip seedlings if the timing is wrong. Ducks may take slugs and also puddle an edge into mud. Goats browse, and a suggestion of a fence is not a fence. Rotational movement — animals on, plants recover — keeps integration from becoming a sacrifice paddock. Welfare is not optional: food, water, shade, and a plan for when you are away. A hungry animal is a failed element, not a natural tool.",
    tags: ["animals", "chickens", "livestock", "grazing", "welfare"],
    related: ["needs-yields", "integrate", "yield"],
  },
  {
    id: "pond",
    category: "Living systems",
    principle: false,
    question: "How is aquaculture taught in a PDC?",
    answer:
      "A pond is a farm with height: surface, edge, and depth, used by different species. Oxygen, temperature, food, shelter, and waste decide stocking more honestly than hope. Chinampas are the classic cultivated wetland. Aquaponics can be appropriate where energy, skill, and a backup are honest, and pretentious where they are not. A barrel of stressed fish is a welfare problem with a pump. Edge is the productive strip. A dam that can fail through a kitchen is not a feature.",
    tags: ["aquaculture", "pond", "fish", "chinampa", "aquaponics"],
    related: ["edge", "swale", "animals"],
  },
  {
    id: "succession",
    category: "Living systems",
    principle: false,
    question: "What is ecological succession in design?",
    answer:
      "Bare ground accumulates pioneers, then shrub, then canopy, if water and time allow. Each stage changes light and soil for the next. Forcing a climax tree into a hostile open start is how expensive seedlings die. Accelerate succession by helping the next stage: nitrogen-fixing pioneers, mulch, and protection from wind and stock. A nursery belongs in zone 1, close to water and to the eye. Implementation over years is a design sheet, not a delay.",
    tags: ["succession", "pioneers", "nursery", "staging"],
    related: ["small-slow", "seed", "guild"],
  },
  {
    id: "seed",
    category: "Living systems",
    principle: false,
    question: "What should I know about seed saving?",
    answer:
      "Open-pollinated varieties can be saved and come reasonably true if isolation and population size are honest. Many F1 hybrids will not breed true; they are a purchase, not a lineage. Label every jar with crop, variety, and year. The four propagation paths to be able to explain are seed, cuttings, division, and grafting. Sharing seed is an old form of fair share. Sharing pests, viruses, and declared weeds is not generosity. A seed without a name is a guess you will plant in spring.",
    tags: ["seed", "saving", "open pollinated", "hybrid", "propagation", "graft"],
    related: ["succession", "diversity", "fair"],
  },
  {
    id: "ipm",
    category: "Living systems",
    principle: false,
    question: "What is the integrated pest management ladder?",
    answer:
      "Observe and identify first. A “pest” may be a predator’s larva. Then prevent by design: soil, water, mixed plantings, timing. Invite predators with flowers through the season, clean water, and refuge that is not fuel against the house. Barriers and physical removal come next. A biological control you understand is later. A biocide, even a soft one, is last, targeted, and rare. Some loss is shared with other species. If the entire crop is one unprotected lettuce, that is a missing redundancy, not a moral failure of the bird.",
    tags: ["ipm", "pest", "wildlife", "predator", "insectary"],
    related: ["feedback", "diversity", "edge"],
  },
  {
    id: "soil-texture",
    category: "Soil",
    principle: false,
    question: "What is the difference between soil texture and structure?",
    answer:
      "Texture is the proportion of sand, silt, and clay. It changes very slowly. Structure is how particles aggregate, and roots, organic matter, compaction, and tillage change it. A clay can be well structured and kind. A jar test gives a field reading of texture. pH affects nutrient availability, but it is one dial, not the dashboard. Test before you lime. Bare soil oxidises and erodes. Cover it with living plants, mulch, or both. Do not drive the wet paddock and call the ruts a mystery.",
    tags: ["soil", "texture", "structure", "clay", "ph", "jar test"],
    related: ["compost", "waste", "scale"],
  },
  {
    id: "compost",
    category: "Soil",
    principle: false,
    question: "Which compost method should I use?",
    answer:
      "Hot composting is a managed heat cycle for gardeners who will turn. Cold composting is a pile that time finishes. Worms handle kitchen scraps in a small space. They are tools, not doctrines. Sheet mulch smothers a lawn with a biodegradable barrier, a nitrogen source, and a carbon blanket, kept moist and kept off woody trunks. Chop-and-drop returns soft prunings where the plant grew. Woody disease and the seed heads of a weed you cannot afford are not “drop.”",
    tags: ["compost", "mulch", "worm", "sheet mulch", "chop and drop"],
    related: ["waste", "soil-texture", "yield"],
  },
  {
    id: "greywater",
    category: "Soil",
    principle: false,
    question: "Is greywater safe to reuse?",
    answer:
      "Water from showers and laundry can irrigate suitable perennials if soaps are chosen, the water is not stored until it turns septic, and it does not touch edible leaves. Kitchen water is greasier and riskier. Many places regulate or prohibit reuse. The design names the local rule. A sketched reed bed you will never maintain is a smell with a Latin name, not a closed loop. Human waste is a separate problem of pathogens, time, temperature, and law. Do not improvise it from a lecture.",
    tags: ["greywater", "reuse", "sanitation", "humanure", "wastewater"],
    related: ["waste", "water-cycle", "people"],
  },
  {
    id: "water-cycle",
    category: "Water",
    principle: false,
    question: "How should a site deal with water?",
    answer:
      "Slow it, spread it, sink it, store a fair share, and send the rest on cleaner than it might have been. Match quality to use: drinking, kitchen-garden, orchard, and habitat water are not the same tap. A tank stores a known volume with a known overflow. Size it from rainfall, roof area, and what people actually use. The ground is the larger tank if you give water time to enter and keep the surface covered. Roads are water structures whether you meant them to be.",
    tags: ["water", "tank", "harvest", "slow spread sink", "hydrology"],
    related: ["swale", "energy", "fair"],
  },
  {
    id: "swale",
    category: "Water",
    principle: false,
    question: "What is the difference between a swale and a drain?",
    answer:
      "A swale sits on true contour. It holds water until it infiltrates. It is not a drain. A diversion drain is deliberately off contour and moves water somewhere else; built lazily, it erodes and delivers a problem downhill. Learn a simple water level and check the mark after the first heavy rain. If you cannot say where the overflow goes, you have a hole, not a design. Small and slow applies: understand a season of water before you cut a long line in a hill.",
    tags: ["swale", "contour", "drain", "infiltration", "berm"],
    related: ["keyline", "water-cycle", "small-slow"],
  },
  {
    id: "keyline",
    category: "Water",
    principle: false,
    question: "What is keyline design?",
    answer:
      "P. A. Yeomans’ keyline pattern cultivates slightly off contour so water is steered from gullies toward ridges, which are otherwise the driest ground. It is a surveyed system tied to the keypoint of a valley, not a slogan meaning any wavy ditch. Many PDC courses teach the idea and warn students not to cut a hillside from memory of a diagram. A bad water line outlives your enthusiasm, which is why water sits above trees and buildings on the scale of permanence.",
    tags: ["keyline", "yeomans", "ridge", "gully", "off contour"],
    related: ["swale", "scale", "water-cycle"],
  },
  {
    id: "dam",
    category: "Water",
    principle: false,
    question: "When is a dam a bad idea?",
    answer:
      "Ponds store water and create edge. They also store failure. Site them in soils that can hold water, never casually above a house, and give them a spillway that can pass the storm you hope never comes, carried to a place that can receive it. Walls, permits, and downstream neighbours are people care made of earth and law. In many regions you may not legally build one at all. The design names that. A beautiful pond that can decant through a kitchen fails the ethics.",
    tags: ["dam", "pond", "spillway", "permit", "earthworks"],
    related: ["pond", "fire", "people"],
  },
  {
    id: "climate",
    category: "Climate",
    principle: false,
    question: "Why can’t I copy a plant list from another climate?",
    answer:
      "Climate sits at the top of the scale of permanence. Humid tropics want cover, shade, and fast nutrient cycling; bare soil in heavy rain exports the farm. Drylands are a water design: harvest, shade, mulch, and yields sized to rainfall. Temperate designs live by storage and the spring gap. Cold designs live by wind, thermal mass, and a short list. Mediterranean dry-summer patterns are not temperate oceanic ones. Melbourne, for example, is temperate oceanic. Name your own climate, then correct the textbook with observation.",
    tags: ["climate", "tropics", "dryland", "temperate", "melbourne", "koppen"],
    related: ["scale", "diversity", "energy"],
  },
  {
    id: "passive-solar",
    category: "Climate",
    principle: false,
    question: "How does passive solar work in the southern hemisphere?",
    answer:
      "Glaze toward the winter sun: north in the southern hemisphere, south in the northern. Shade the high summer sun with eaves, a veranda, or a deciduous vine sized for your latitude. Thermal mass belongs where the winter sun can strike it. Cross-ventilation is the summer half of the same design. Conserve demand — insulation, orientation, a smaller heated room — before you add panels or a generator. Earth, straw, and timber are choices judged by climate, fire, code, and maintenance, not moral ranks.",
    tags: ["passive solar", "north glazing", "house", "thermal mass", "hemisphere"],
    related: ["sectors", "renewable", "energy"],
  },
  {
    id: "fire",
    category: "Settlement",
    principle: false,
    question: "How does a PDC treat fire?",
    answer:
      "In fire-prone country, fire is a sector with a direction and a fuel load. Patterns you can study: do not pile fuel on the escape, keep gutters honest, store water you can actually reach, and give emergency access a path. The zone nearest the house is for lower fuel. Follow the current guidance of your fire authority for distances and vegetation. A course does not replace that guidance. Epicormic shoots on a burned eucalypt are the system answering shock with renewal, if people were able to leave and return.",
    tags: ["fire", "bushfire", "catastrophe", "defendable", "fuel"],
    related: ["change", "sectors", "dam"],
  },
  {
    id: "invisible",
    category: "Settlement",
    principle: false,
    question: "What are invisible structures?",
    answer:
      "Tenure, leases, money, and decision-making are design elements. A brilliant earthwork on land you can be evicted from in thirty days is not a resilient food system. Right livelihood and paying people are part of the syllabus. A project that only runs on unpaid enthusiasm burns out the most generous person first. How designers operate: a clear brief, ethics you will not drop for a fee, maps a client can read, a scope you can finish, and honesty when the climate or the engineering is outside your skill.",
    tags: ["invisible structures", "tenure", "economy", "legal", "livelihood"],
    related: ["people", "design-project", "urban"],
  },
  {
    id: "urban",
    category: "Settlement",
    principle: false,
    question: "Does permaculture work without land you own?",
    answer:
      "The city is a landscape with its own sectors: heat, pollution, bylaws, overshadowing, rent, and community. Balconies, legal verges, rooftops, and shared gardens are edges. Containers are legitimate zone 1. A design that tells a renter to wait for five acres has failed people care. The household can still move from only buying toward producing food, storing energy, and cycling nutrients. Ownership is one arrangement among several, not a prerequisite for the ethics.",
    tags: ["urban", "renter", "balcony", "city", "community garden"],
    related: ["edge", "invisible", "yield"],
  },
  {
    id: "design-project",
    category: "Settlement",
    principle: false,
    question: "What belongs in a final PDC design?",
    answer:
      "A traditional PDC ends with a design of a real site that someone can argue with. Show climate and sectors, zones, water, soils, living systems, buildings and energy, the characteristic shock, invisible structures, and a sequence of work. Write one constraint from each ethic. Three years is a human unit: say what a real Saturday can finish. Pretty planting plans without that skeleton do not pass a serious course. A balcony is a valid site. Fiction is not.",
    tags: ["design project", "presentation", "brief", "record"],
    related: ["design-cycle", "certificate", "base-map"],
  },
  {
    id: "certificate",
    category: "Settlement",
    principle: false,
    question: "Does this course award an official PDC?",
    answer:
      "No. A traditional Permaculture Design Certificate is at least 72 hours of contact with a teacher, ending in a design you present. Understory maps that syllabus for self-paced study: lectures, quizzes at 80%, field journals, and a design record. The certificate is a completion record for this program. It is not a teacher-awarded, internationally recognised PDC. Do not put a credential on a letterhead that you have not actually been given. That distinction is part of the ethics.",
    tags: ["certificate", "pdc", "72 hours", "accreditation", "diploma"],
    related: ["what-is", "design-project", "ethics-three"],
  },
  {
    id: "zone5",
    category: "Method",
    principle: false,
    question: "What is zone 5 for?",
    answer:
      "Zone 5 is the wild system you visit to learn, not to remodel. It can be a remnant strip behind a suburban block and still be the most important earth-care decision on the site. It is a reservoir of species, a teacher of pattern, and not a dumping ground. Wildlife corridors connect to it. “Use every square metre” is the well-beaten path. Not planting a food forest through original vegetation can be the design.",
    tags: ["zone 5", "wild", "remnant", "habitat"],
    related: ["zones", "earth", "edge"],
  },
  {
    id: "holmgren-definition",
    category: "Ethics",
    principle: false,
    question: "How does Holmgren define permaculture?",
    answer:
      "In Essence of Permaculture, Holmgren recalls that he and Bill Mollison coined the word in the mid-1970s for an integrated, evolving system of perennial or self-perpetuating plants and animals useful to people. Holmgren’s later definition is wider: consciously designed landscapes that mimic the patterns and relationships of nature while yielding food, fibre, and energy for local needs. People, their buildings, and how they organise themselves are central, so permanent agriculture became permanent culture. He then narrows it on purpose: permaculture is not the landscape, nor organic gardening, energy-efficient building, or eco-village development as such. It is the use of systems thinking and design principles as the organising framework to design, establish, manage, and improve all of those efforts — by individuals, households, and communities.",
    tags: ["essence", "definition", "mollison", "framework", "systems thinking", "permanent culture"],
    related: ["what-is", "flower", "principles-source"],
  },
  {
    id: "flower",
    category: "Method",
    principle: false,
    question: "What is the Permaculture Flower?",
    answer:
      "The Permaculture Flower is Holmgren’s map of where the design system applies. Ethics and design principles sit at the centre. Around them are seven domains that must change to carry people through energy descent: land and nature stewardship; built environment; tools and technology; culture and education; health and spiritual well-being; finances and economics; and land tenure and community. Each petal holds example fields — forest gardening and keyline water harvesting, passive solar and owner-building, bicycles and reuse, reading landscapes, preventative health, community supported agriculture and local exchange systems, co-operatives and conflict resolution. Permaculture began in land stewardship and now applies the same principles to the rest. The spiral path suggests starting personal and local, then moving to the collective and global.",
    tags: ["flower", "domains", "seven domains", "petal", "spiral", "essence"],
    related: ["holmgren-definition", "invisible", "energy-descent"],
  },
  {
    id: "energy-descent",
    category: "Ethics",
    principle: false,
    question: "What is energy descent?",
    answer:
      "Energy descent is Holmgren’s name for the future the design system assumes: steadily falling energy and resource use, and in time fewer people, as fossil fuels deplete. He prefers it to “decline” or “collapse” — picture the gentle descent after a balloon flight, back to an Earth changed by humanity’s energy ascent. The assumptions underneath: people obey the same energy laws as the rest of nature; fossil fuels drove the explosion in population and technology; the environmental crisis is real and will transform industrial society; and as cheap energy goes, design patterns seen in nature and pre-industrial societies return in local forms. The intellectual debt is to ecologist Howard Odum. Facing it, we choose between fearful grabbing, careless denial, and creative adaptation.",
    tags: ["energy descent", "fossil fuel", "peak oil", "odum", "assumptions", "essence"],
    related: ["energy", "change", "flower"],
  },
  {
    id: "network",
    category: "Settlement",
    principle: false,
    question: "How has permaculture spread, and what holds it back?",
    answer:
      "Permaculture is also a grassroots network on every continent, largely unrecognised by academia, government, and business. Most of its people took a Permaculture Design Course; the curriculum was codified in 1984, and the course works as social glue as much as training, though teachers have localised it widely. Holmgren names three impediments: a reductionist scientific culture wary of holistic inquiry, a consumer culture steered by dysfunctional measures of progress, and elites who lose power when communities become self-reliant. Cheap goods and global markets hide depletion from the comfortable. So the strategy is opportunities rather than obstacles: the skills, self-reliance, and community values that survive affluence. Permaculture has done less through green shopping than by shrinking the production–consumption loop back to the household and local community.",
    tags: ["network", "movement", "spread", "impediments", "obstacles", "consumerism", "essence"],
    related: ["certificate", "invisible", "urban"],
  },
  {
    id: "principles-source",
    category: "Principles",
    principle: false,
    question: "Where do permaculture principles come from?",
    answer:
      "Holmgren argues that general principles can be drawn from studying nature and pre-industrial sustainable societies, then used anywhere to speed up sustainable land use. The design principles rest on systems ecology — especially Howard Odum’s ecological energetics — with help from landscape geography, ethnobiology, and wider systems and design thinking such as the Whole Earth Catalog, Edward de Bono, and cybernetics. The ethics were named later, distilled from the community ethics of older religious cultures, co-operatives, and cultures of place that lived in balance for a long time. Each of his twelve principles is a positive action statement, an icon, and a traditional proverb carrying the cautionary side. They are thinking tools, each a door into systems thinking, and never a substitute for practical experience and technical knowledge.",
    tags: ["origin", "systems ecology", "odum", "icon", "proverb", "cultures of place", "essence"],
    related: ["twelve", "ethics-three", "holmgren-definition"],
  },
];

const STOP = new Set(
  "a an the is are was were be been being what how why when where who whom which do does did doing i you we they it its of to in on for and or with about from at as by my your our their this that these those please tell me can could should would will just into than then so if not no yes hi hello hey thanks thank".split(
    " ",
  ),
);

/** Groups share a meaning so "berm" can find a swale answer. */
const SYNONYM_GROUPS: string[][] = [
  ["swale", "berm", "contour", "infiltration"],
  ["drain", "diversion", "ditch"],
  ["ethics", "ethic", "ethical"],
  ["earth", "earthcare", "soil"],
  ["people", "peoplecare", "client"],
  ["fair", "fairshare", "surplus", "limits"],
  ["zone", "zones", "zoning"],
  ["sector", "sectors", "aspect"],
  ["compost", "mulch", "humus", "worm"],
  ["pest", "ipm", "insect", "aphid"],
  ["tree", "trees", "forest", "windbreak"],
  ["chicken", "chickens", "poultry", "livestock", "animal", "animals"],
  ["water", "tank", "rain", "harvest"],
  ["dam", "pond", "spillway"],
  ["seed", "seeds", "propagation", "graft"],
  ["sun", "solar", "glazing", "passive"],
  ["fire", "bushfire", "wildfire"],
  ["guild", "foodforest", "polyculture", "layer", "layers"],
  ["climate", "tropics", "dryland", "temperate", "melbourne"],
  ["waste", "greywater", "nutrient"],
  ["design", "sadimet", "obredim", "survey"],
  ["principle", "principles", "holmgren"],
  ["pdc", "certificate", "diploma"],
  ["keyline", "yeomans"],
  ["observe", "observation", "indicator"],
  ["yield", "harvest", "food"],
  ["energy", "store", "biomass"],
];

export const categories = [...new Set(knowledge.map((entry) => entry.category))];

const byId = new Map(knowledge.map((entry) => [entry.id, entry]));

export function entryById(id: string) {
  return byId.get(id);
}

/** Module pages still link here with ?topic=m01. Map that to a starting question. */
export const modulePrompts: Record<string, string> = {
  m01: "What does observe and interact mean?",
  m02: "What does catch and store energy mean?",
  m03: "What does obtain a yield mean?",
  m04: "What does apply self-regulation and accept feedback mean?",
  m05: "What does use and value renewable resources mean?",
  m06: "What does produce no waste mean?",
  m07: "What does design from patterns to details mean?",
  m08: "What does integrate rather than segregate mean?",
  m09: "What does use small and slow solutions mean?",
  m10: "What does use and value diversity mean?",
  m11: "What does use edges and value the marginal mean?",
  m12: "What does creatively use and respond to change mean?",
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stem(token: string) {
  if (token.length > 5 && token.endsWith("ing")) return token.slice(0, -3);
  if (token.length > 4 && token.endsWith("ed")) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith("es")) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

function tokenize(value: string) {
  return normalize(value)
    .split(" ")
    .map(stem)
    .filter((token) => token.length > 1 && !STOP.has(token));
}

const synonymOf = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
  const stemmed = group.map(stem);
  const set = new Set(stemmed);
  for (const word of stemmed) synonymOf.set(word, set);
}

function expand(token: string) {
  const family = synonymOf.get(token);
  return family ? new Set(family) : new Set([token]);
}

function editDistance(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = i - 1;
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const saved = row[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + cost);
      previous = saved;
    }
  }
  return row[b.length];
}

function fieldScore(token: string, words: string[], weight: number) {
  const needles = expand(token);
  let best = 0;
  for (const word of words) {
    if (word === token) best = Math.max(best, weight);
    else if (needles.has(word)) best = Math.max(best, weight * 0.45);
    else if (token.length >= 5 && word.length >= 5 && editDistance(token, word) <= (token.length >= 8 ? 2 : 1)) {
      best = Math.max(best, weight * 0.8);
    }
  }
  return best;
}

export type SearchHit = {
  entry: Entry;
  score: number;
};

export function searchKnowledge(query: string): { confident: boolean; hits: SearchHit[] } {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return { confident: false, hits: [] };
  const hits = knowledge
    .map((entry) => {
      let score = 0;
      const questionWords = tokenize(entry.question);
      const tagWords = entry.tags.flatMap((tag) => tokenize(tag));
      const answerWords = tokenize(entry.answer);
      for (const token of queryTokens) {
        score += fieldScore(token, questionWords, 8);
        score += fieldScore(token, tagWords, 5);
        score += fieldScore(token, answerWords, 1.4);
      }
      return { entry, score };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score);
  const top = hits[0]?.score ?? 0;
  const second = hits[1]?.score ?? 0;
  const confident = top >= 7 || (top >= 4 && top >= second + 1.2);
  return { confident, hits };
}

export function suggestionsFor(entry: Entry, limit = 3) {
  const related = entry.related.map((id) => byId.get(id)).filter((item): item is Entry => !!item);
  if (related.length >= limit) return related.slice(0, limit);
  const extra = knowledge.filter((item) => item.category === entry.category && item.id !== entry.id && !related.includes(item));
  return [...related, ...extra].slice(0, limit);
}

export const starterQuestions = [
  "What are the three ethics?",
  "How do permaculture zones work?",
  "What is the difference between a swale and a drain?",
  "Does this course award an official PDC?",
];
