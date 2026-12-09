import type { Module } from "./types";

export const modulesB: Module[] = [
  {
    id: "m05",
    n: 5,
    principle: "Use and value renewable resources and services",
    proverb: "Let nature take its course",
    summary:
      "Trees and their energy transactions, biological resources before fossil ones, and appropriate technology — including the passive-solar house as a service the sun already offers.",
    ethicNote:
      "Renewable is not automatically kind. A living system can be overworked. Earth care includes the tree and the animal. People care includes whoever must keep the technology running.",
    mollison:
      "Directly from the Designers’ Manual chapter on trees, and from the principle “use biological resources.” Appropriate technology is its own week in the 72-hour outline.",
    topics: [
      "Trees and energy transactions",
      "Biological resources",
      "Appropriate technology",
      "Passive solar and buildings",
      "Windbreaks",
    ],
    exercise:
      "Choose one job currently done by a fossil or imported input (mowing, fertility, summer cooling, a plastic mulch). Describe a renewable service that could do part of that job, what it needs from you, and where it would fail if you neglected it.",
    lessons: [
      {
        id: "m05-l1",
        title: "Trees and their energy transactions",
        blurb: "Mollison’s account of what a tree is doing besides standing there.",
        ethics: ["earth", "people"],
        topics: ["Trees and energy transactions", "Windbreaks"],
        scenes: [
          {
            title: "More than timber and fruit",
            seconds: 80,
            text: "In the Designers’ Manual, trees are energy systems. They lift nutrients from deep profiles, drop mulch, shelter stock and houses, slow wind, condense moisture, store carbon, and feed people and other species. A windbreak is not a decoration on the boundary. It is a response to a wind sector, and its height, porosity, and orientation decide whether you create shelter or a turbulent mess. Placement comes before the catalogue.",
          },
          {
            title: "Let nature take its course — with a designer still present",
            seconds: 75,
            text: "The proverb is easy to misuse. It does not mean abandon pruning, husbandry, or fire safety and call the neglect “natural.” It means prefer processes that keep going with sunlight and living cycles, instead of processes that stop the moment a delivery fails. You still design the conditions. A pioneer tree that shades out a garden you need is nature taking a course you failed to aim.",
          },
          {
            title: "The wrong tree is still wrong",
            seconds: 65,
            text: "A renewable resource in the wrong place spends more than it stores: a thirsty tree over a small tank, a dense evergreen on the winter-sun side, a brittle species in a wind sector, a weed of national significance planted because a forum liked the photo. Earth care is specific. Local advice and local law outrank a general lecture.",
          },
          {
            title: "Forests are infrastructures",
            seconds: 65,
            text: "Shelterbelts, woodlots, orchards, and zone 5 are different agreements with trees. One you harvest on a rotation. One you visit for fruit. One you mostly leave, because it is the teacher and the reservoir of species. Name the agreement. “Plant more trees” is not yet a design.",
          },
        ],
      },
      {
        id: "m05-l2",
        title: "Biological resources",
        blurb: "Living services, and the duty not to exhaust them.",
        ethics: ["earth", "people"],
        topics: ["Biological resources", "Nitrogen fixers", "Animal services"],
        scenes: [
          {
            title: "Life does work",
            seconds: 70,
            text: "Nitrogen-fixing plants, deep-rooted miners, predatory insects, grazing animals used as mowers, ducks on slugs, fungi breaking wood: these are biological resources. Mollison preferred them to constant fossil inputs because they reproduce and they fit the energy income of the site. They are not free. Each has needs you must actually meet.",
          },
          {
            title: "Transition, not pretence",
            seconds: 65,
            text: "A sheet of plastic, a bag of fertiliser, or imported feed may be a bridge. The design should say so, and say what replaces them. A permanent dependence dressed up as permaculture is just an ordinary farm with better language. Self-regulation means you notice the bridge is still there five years on.",
          },
          {
            title: "Animals are not tools with heartbeats",
            seconds: 75,
            text: "Using a chicken or a goat as a service is legitimate design and a serious duty. Food, water, shade, health, the chance to behave like that animal, and a plan for when you are away — that is people-care’s logic extended to creatures you made dependent. Overstocking a paddock until it is dust fails earth care even if the animals are “natural.” Module 8 integrates them. The ethic is already in force.",
          },
          {
            title: "Services you cannot see",
            seconds: 60,
            text: "Pollinators, soil organisms, and the predators that only show up if the edge exists are renewable services you do not own. Designing habitat for them is how you “use” them without a cage. If the only flowers on the site are the crop you harvest entirely, you have fired your own workforce.",
          },
        ],
      },
      {
        id: "m05-l3",
        title: "Appropriate technology and the house",
        blurb: "Conserve first. Then generate. Site the building as if the sun were a colleague.",
        ethics: ["people", "earth", "fair"],
        topics: ["Appropriate technology", "Passive solar and buildings"],
        scenes: [
          {
            title: "The order of operations",
            seconds: 70,
            text: "Appropriate technology, in the PDC sense, fits the energy you will really have, the skill on site, and the repair parts you can get. Holmgren’s future-scenarios teaching is the context: don’t design a life that only works in an endless surplus of cheap fuel. The order is stubborn. Reduce the demand — insulation, orientation, behaviour — before you add generation. A larger panel on a leaky room is a sales pitch.",
          },
          {
            title: "Sun as a building service",
            seconds: 80,
            text: "Passive solar is renewable and it has no inverter to fail. Glaze toward the winter sun — north in the southern hemisphere, south in the northern — and shade the high summer sun with eaves, vines, or a veranda sized for your latitude. Thermal mass belongs where the winter sun can strike it, not buried behind a curtain. Cross-ventilation is the summer half of the same design. These are Designers’ Manual and PINA built-environment basics.",
          },
          {
            title: "Materials, codes, and maintenance",
            seconds: 70,
            text: "Earth, straw, timber, brick, and reused steel are choices, not moral ranks. Judge them by climate, skill, fire, pests, local code, and who will maintain them. A natural-building costume that rots in a wet temperate winter fails people care. So does a sealed box that cannot be repaired. Urban retrofits — curtains, sealing, shade, a smaller heated room — often beat a new dream house. The least change for the greatest effect lives here too.",
          },
          {
            title: "Generation at the right scale",
            seconds: 65,
            text: "Solar, wind, and micro-hydro are appropriate where the resource is real and the demand has already been cut. A hydro scheme on a creek you do not legally or ethically control is not renewable design; it is a taking. Fair share applies to streams and to grids. Store modestly, know how to turn things off, and keep a non-electric way to cook and to fetch water. Resilience is a second path, not a bigger battery alone.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "In Mollison’s teaching, a tree’s “energy transactions” include:",
        choices: [
          "Only the fruit you pick",
          "Shelter, mulch, nutrient lift, wind, and moisture, among others",
          "Nothing, if it is not a nitrogen fixer",
          "Only the carbon credit on a spreadsheet",
        ],
        a: 1,
        why: "The Designers’ Manual treats trees as active energy systems. Fruit is one yield among functions.",
      },
      {
        q: "“Let nature take its course” in this principle does not mean:",
        choices: [
          "Prefer living cycles over constant fossil inputs",
          "Abandon husbandry, pruning, and safety and call the neglect natural",
          "Design conditions in which renewable processes can continue",
          "Notice when a living system is being overworked",
        ],
        a: 1,
        why: "The proverb values renewable processes. It is not an excuse to neglect duty of care or fire and food safety.",
      },
      {
        q: "Appropriate technology starts by:",
        choices: [
          "Buying the largest generator you can finance",
          "Reducing demand before adding renewable generation",
          "Refusing every modern material",
          "Ignoring building codes",
        ],
        a: 1,
        why: "Conservation first, then generation fitted to real energy, skill, and repair. That is the PDC order.",
      },
      {
        q: "Passive solar glazing in southern Australia should favour:",
        choices: [
          "The south, copied from northern-hemisphere plans",
          "The north, with summer shade designed in",
          "Only west-facing glass",
          "No glass, because glass is never appropriate",
        ],
        a: 1,
        why: "Winter sun is northern in the southern hemisphere. Eaves or vines handle the high summer sun. Hemisphere errors are among the most common imported mistakes.",
      },
      {
        q: "A biological resource such as a grazing animal or a nitrogen fixer:",
        choices: [
          "Needs nothing from the designer because it is natural",
          "Still has needs, limits, and a duty of care",
          "Is always better than any tool, in every climate",
          "Replaces the ethics",
        ],
        a: 1,
        why: "Renewable services are real and they can be exhausted. Earth care and animal husbandry do not switch off because the input is alive.",
      },
    ],
  },
  {
    id: "m06",
    n: 6,
    principle: "Produce no waste",
    proverb: "A stitch in time saves nine",
    summary:
      "Soil as a living system, compost and mulch, and the closing of nutrient loops — including greywater and human nutrients, taught with law and public health in the room.",
    ethicNote:
      "Waste is a resource with no destination, or a harm with no owner. Earth care wants the nutrient back in the soil. People care wants that return to be safe. Fair share refuses to dump the residue on a poorer place.",
    mollison:
      "The Manual’s soils chapter, plus the recycling and bioremediation topics in every serious 72-hour outline. “Waste not, want not” sits beside the proverb.",
    topics: [
      "Soil biology and texture",
      "Compost and mulch",
      "Nutrient cycles",
      "Greywater",
      "Human nutrients and bioremediation",
    ],
    exercise:
      "Track one day’s “waste” from your household: food scraps, water, packaging, prunings if you have them. For each, write the current destination and a destination that would cycle it safely. If the law or the plumbing blocks you, write that constraint down. It is part of the design, not an embarrassment.",
    lessons: [
      {
        id: "m06-l1",
        title: "Soil is not a medium",
        blurb: "Texture, structure, life, and the tests you can do with a jar and your eyes.",
        ethics: ["earth"],
        topics: ["Soil biology and texture", "Soil testing"],
        scenes: [
          {
            title: "Four ingredients and a crowd",
            seconds: 75,
            text: "Soil is minerals, air, water, organic matter, and an enormous living workforce. Plants do not eat bags; they eat a relationship. The soil food web — bacteria, fungi, protozoa, arthropods, worms — is now standard in PDC soil days even though the phrase is newer than Mollison’s book. You do not need to memorise every guild of microbe. You need to stop treating soil as inert dirt that holds plants upright.",
          },
          {
            title: "Texture and structure",
            seconds: 75,
            text: "Texture is the mix of sand, silt, and clay. It changes very slowly. Structure is how particles aggregate, and it changes with roots, organic matter, compaction, and tillage. A clay can be well structured and kind. A sand can hold little and still grow a forest if the organic cycle is intact. The jar test — soil and water, shaken, settled — gives you a field reading of texture. Drainage holes and plant indicators tell you more than a gadget bought in a panic.",
          },
          {
            title: "pH is a dial, not the dashboard",
            seconds: 60,
            text: "Acidity and alkalinity affect nutrient availability. Test before you lime or sulphur, and don’t lime by rumour from another district. Many “deficiencies” are water, compaction, or a missing organic cycle. Minerals matter, especially on old leached soils, and they are a precise question — not a monthly shopping ritual.",
          },
          {
            title: "Repair is mostly cover and roots",
            seconds: 65,
            text: "Bare soil oxidises, erodes, and starves the workforce. Cover it: living plants, mulch, or both. Minimise tillage that you cannot justify. Compaction from a single wet-season driving line can undo a year of compost. A stitch in time: repair a tracking problem when it is a path, not when it is a gully. That proverb is maintenance as waste-prevention.",
          },
        ],
      },
      {
        id: "m06-l2",
        title: "Compost, mulch, and chop-and-drop",
        blurb: "Several tools, not one true method.",
        ethics: ["earth", "fair"],
        topics: ["Compost and mulch", "Sheet mulch"],
        scenes: [
          {
            title: "Hot, cold, and worm",
            seconds: 70,
            text: "Hot composting is a managed heat cycle that suits some weeds, manures, and a gardener who will turn. Cold composting is a pile that time finishes. Worm composting handles kitchen scraps in a small space. They are tools. A PDC graduate should be able to say which one fits the volume, the climate, and the people — not recite a single recipe as doctrine.",
          },
          {
            title: "Sheet mulch",
            seconds: 70,
            text: "Sheet mulch smothers a lawn or a weedy bed with a biodegradable barrier, a nitrogen source, and a carbon blanket, then keeps it wet enough to become soil. Keep it off trunks and woody stems. Don’t use it as a reason to import contaminated fill or dyed wood waste you cannot identify. In dry climates a thick mulch is water conservation. In slug-heavy wet springs it can be a hostel. Observe, then adjust. Feedback still applies.",
          },
          {
            title: "Chop and drop",
            seconds: 60,
            text: "Around perennials, prunings of leaves and soft stems can fall as mulch where the plant grew. That is a short nutrient cycle and it saves carting. Woody disease, thorny bramble you are trying to defeat, and seed heads of a weed you cannot afford are not “drop.” Discrimination is the skill. Waste-not is not carelessness.",
          },
          {
            title: "Waste not, want not",
            seconds: 60,
            text: "Holmgren pairs “a stitch in time saves nine” with “waste not, want not.” The second proverb is about abundance. When the season is fat it is easy to squander prunings, water, and food, and hard later. Fair share of a glut includes the compost bay, not only the gift basket. Store fertility while it is offered, the same way module 2 stored water.",
          },
        ],
      },
      {
        id: "m06-l3",
        title: "Close the loop without harming anyone",
        blurb: "Greywater, human nutrients, and materials that have a next life.",
        ethics: ["people", "earth", "fair"],
        topics: ["Greywater", "Human nutrients and bioremediation", "Nutrient cycles"],
        scenes: [
          {
            title: "Name the output",
            seconds: 65,
            text: "Every household exports nutrients and contamination. A design either chooses the destination or inherits the sewer, the truck, and the landfill. Producing no waste does not mean producing nothing. It means every output is an input somewhere honest: soil, industry, or a treatment system that can actually cope.",
          },
          {
            title: "Greywater",
            seconds: 75,
            text: "Water from showers and laundry can irrigate suitable perennials if soaps are chosen, storage is avoided (it turns septic), and contact with edible leaves is prevented. Kitchens are greasier and riskier. Many places regulate or prohibit greywater reuse. The design names the local rule. People care includes the person who will service the diverter and the neighbour who shares the groundwater. A sketched reed bed you will never maintain is not a closed loop. It is a smell with a Latin name.",
          },
          {
            title: "Human nutrients, said carefully",
            seconds: 85,
            text: "The 72-hour curriculum includes the cycling of human waste. It has to, because those nutrients came from the soil. It also includes pathogens, parasites, pharmaceuticals, and law. A responsible design uses an approved system, or exports to one, or — where it is legal and the operator is trained — a composting process with real time and temperature barriers between faeces and food. This course will not give you a construction recipe. Improvised sanitation fails earth care and people care at once. If you remember one sentence: containment, time, and the regulation are the design. Heroics are not.",
          },
          {
            title: "Bioremediation and honest materials",
            seconds: 65,
            text: "Some plants and microbes can help lock or break contaminants. They are not a magic rinse for a toxic site, and harvesting them can concentrate the poison. Know what is in the soil before you grow food on an old industrial pad or a painted-timber bed. Cradle-to-cradle thinking asks, of every material you bring in, whether it can return to biology or to industry. If the answer is “neither,” you have designed a future waste. Fair share means that waste should not be someone else’s estuary.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Soil texture differs from soil structure because texture is:",
        choices: [
          "The living community, and structure is the pH",
          "The proportion of sand, silt, and clay, while structure is how particles aggregate",
          "Always changed by one season of compost",
          "Irrelevant if you add fertiliser",
        ],
        a: 1,
        why: "Texture is the mineral particle mix and barely moves. Structure is aggregation, and management changes it. PDC soil days insist on the distinction.",
      },
      {
        q: "Holmgren’s proverbs for “produce no waste” include:",
        choices: [
          "“You can’t work on an empty stomach”",
          "“A stitch in time saves nine” and “waste not, want not”",
          "“Can’t see the forest for the trees”",
          "“Make hay while the sun shines” only",
        ],
        a: 1,
        why: "Timely maintenance prevents waste, and abundance is when waste is easiest. The other lines belong to other principles.",
      },
      {
        q: "A sound greywater design:",
        choices: [
          "Stores laundry water for a month, then waters lettuce",
          "Matches quality to use, avoids edible-leaf contact, and follows local law",
          "Is always illegal, so the topic is skipped in a PDC",
          "Replaces the need to know anything about soaps",
        ],
        a: 1,
        why: "The topic is in the curriculum. The constraints — quality, contact, maintenance, and regulation — are the content, not an afterthought.",
      },
      {
        q: "Why does this course refuse a backyard recipe for human waste?",
        choices: [
          "Because nutrient cycling is not part of a PDC",
          "Because pathogens, time, and the law make improvisation a people-care failure",
          "Because compost is unrelated to soil",
          "Because tanks already solve sanitation",
        ],
        a: 1,
        why: "The syllabus includes the topic. Teaching it responsibly means the barriers — containment, time and temperature, regulation — not a DIY build guide.",
      },
      {
        q: "Sheet mulch should not:",
        choices: [
          "Use a biodegradable barrier and a carbon blanket",
          "Be piled against woody trunks",
          "Be kept moist enough to break down",
          "Be adjusted if slugs or dryness say so",
        ],
        a: 1,
        why: "Mulch against trunks holds moisture and pests against bark. The rest are ordinary good practice, plus the feedback rule.",
      },
    ],
  },
  {
    id: "m07",
    n: 7,
    principle: "Design from patterns to details",
    proverb: "Can’t see the forest for the trees",
    summary:
      "The densest design-methods module: pattern literacy, zones and sectors, Yeomans’ scale of permanence, and the path from base map to a master plan.",
    ethicNote:
      "Pattern is where people care gets drawn: access for real bodies, a garden at the door, a sector that carries fire or flood toward a house. Details chosen too soon usually serve the drawing, not the household.",
    mollison:
      "Designers’ Manual chapters on methods and on pattern. Zones, sectors, and relative location are Mollison’s efficient energy planning. The scale of permanence is P. A. Yeomans’.",
    topics: [
      "Pattern literacy",
      "Zones and sectors",
      "Scale of permanence",
      "Base mapping",
      "Design by exclusion",
    ],
    exercise:
      "On a rough base map of your place, mark north, one winter-sun sector, one wind or fire or flood sector, and a distorted zone 1 based on where you actually walk. List three details — species, fittings, furniture — you are not allowed to choose until those patterns are honest.",
    lessons: [
      {
        id: "m07-l1",
        title: "Pattern before the catalogue",
        blurb: "Orders in nature, and why the species list is a late document.",
        ethics: ["earth"],
        topics: ["Pattern literacy"],
        scenes: [
          {
            title: "Form has a job",
            seconds: 70,
            text: "Branching moves a resource from a trunk to many tips, or gathers many tips into a trunk: trees, rivers, lungs, paths from a kitchen door. Spirals pack a long edge into a short space. Nets catch and share. Lobes increase edge. Scatters spread risk. A PDC pattern day trains the eye to ask what job a form is doing, so you can borrow the form when you have the same job. That is “design from patterns to details.”",
          },
          {
            title: "The forest, then the trees",
            seconds: 65,
            text: "The proverb is the failure mode. Designers who begin with a hundred varieties cannot say where water sits, where fire comes from, or where the cook will actually walk. The catalogue is a detail. It belongs after the pattern of sun, water, access, and attention. You will still choose species. You will choose them last.",
          },
          {
            title: "Pattern is not mystique",
            seconds: 60,
            text: "You do not need a sacred geometry kit. You need to recognise orders and test them. A spiral herb bed increases edge and reach. It is not more ethical than a straight bed that a tired person can hoe. If the pattern fights the maintainer, people care wins. Pretty orders that fail Tuesday are details pretending to be wisdom.",
          },
          {
            title: "Edges are a pattern",
            seconds: 55,
            text: "The richness of boundaries is principle 11, and it is visible already: the fern and the creek rhyme because flow makes similar forms at different scales. Note it. Do not dig the pond yet. When you do, you will borrow the lobe on purpose, and you will also know when a clean, mown edge is the pattern that stops a fire.",
          },
        ],
      },
      {
        id: "m07-l2",
        title: "Zones, sectors, permanence",
        blurb: "The three overlays every PDC design is expected to show.",
        ethics: ["people", "earth"],
        topics: ["Zones and sectors", "Scale of permanence"],
        scenes: [
          {
            title: "Zones 0 to 5",
            seconds: 85,
            text: "Zone 0 is the house, and for many teachers the person. Zone 1 is visited daily. Zone 2 is the intensive orchard, small stock, and nursery edge. Zone 3 is broader farm crop and pasture. Zone 4 is managed harvest of timber, forage, and wild yield. Zone 5 is the wild system you visit to learn, not to remodel. These are frequencies of your attention. They are not perfect circles. Slope, water, a public path, or a neighbour’s gate will distort them. Draw the distortion.",
          },
          {
            title: "Sectors are energies you do not own",
            seconds: 75,
            text: "Sectors arrive from outside: summer and winter sun, hot wind, cold wind, fire, flood, noise, view, wildlife, pollution, a pleasant breeze. You admit, deflect, or screen them. You do not schedule them. A sector analysis is a set of arrows on the map. The winter-sun arrow decides glass and the kitchen garden. The fire arrow decides what you refuse to plant against the eaves. Ignoring a sector is how details become liabilities.",
          },
          {
            title: "Yeomans’ scale",
            seconds: 80,
            text: "P. A. Yeomans ordered factors from hardest to change to easiest: climate, landform, water, roads and access, trees, buildings, subdivision fences, soil. Soil last shocks people who think fertility is the permanent truth and climate a mood. You design in that order as far as you can. Don’t site a house (less permanent) in a frost pocket or a flood line (landform and water) and then “fix” it with plants. Later teachers add social factors. Say so if you use an extended list. The classic eight are the PDC baseline.",
          },
          {
            title: "Energy planning",
            seconds: 60,
            text: "Mollison called zones and sectors efficient energy planning. Put the things you need often where your body already goes. Put the things that suffer from a sector behind a pattern that answers it — a deciduous edge for sun, a porous windbreak for wind, a clean belt for fire. Relative location, next module, is this same idea at the scale of two elements instead of the whole map.",
          },
        ],
      },
      {
        id: "m07-l3",
        title: "From survey to master plan",
        blurb: "Base maps, overlays, exclusion, and a document someone else can keep.",
        ethics: ["people", "fair"],
        topics: ["Base mapping", "Design by exclusion", "Documentation"],
        scenes: [
          {
            title: "A base map tells the truth you have",
            seconds: 70,
            text: "Boundaries, north, scale, contours if you can get them, buildings, big trees, water, access, legal easements. Mark confidence. A dashed line is more professional than a confident fiction. Public data, a phone’s GPS trace, pacing, and a hose on a known length are all legitimate tools. The skill is the honesty of the drawing, not the software.",
          },
          {
            title: "Overlays, then bubbles",
            seconds: 65,
            text: "Trace sectors, zones, slope, and wet lines on layers. Where the constraints stack, the remaining space is your design. Bubble diagrams — “orchard,” “quiet sit,” “work yard” — come before benches and cultivars. This is concept design. Detail design is a later sheet. Clients understand bubbles. They get lost in a thicket of Latin names, and then they cannot consent. People care is legibility.",
          },
          {
            title: "Design by exclusion",
            seconds: 70,
            text: "Ask where an element must not go. No tank on a rotten stand. No chicken house upwind of the kitchen in a hot climate. No food bed in the flood debris line or on unknown fill. No only-exit through a fire sector. Exclusion is faster and safer than inspiration. What remains is often small, and small is a gift. It is the least change for the greatest effect, discovered by subtraction.",
          },
          {
            title: "If it is not written, it is not shared",
            seconds: 65,
            text: "A design that lives in one head fails fair share and fails succession. Document the brief in the client’s words, the analysis, the stages, and the maintenance. Graphical clarity is a PDC learning goal in the PINA list, not an artistic extra. You will assemble exactly this packet in module 12. Practise the ugly first draft now, while the stakes are a journal rather than a fee.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Zones in a permaculture plan are primarily:",
        choices: [
          "Perfect circles of equal width",
          "Bands of how often the place is visited and tended",
          "Soil types",
          "Council zoning codes",
        ],
        a: 1,
        why: "Zone is frequency of attention, from the house and daily garden out to the wild teacher. Real maps distort them.",
      },
      {
        q: "A sector is:",
        choices: [
          "A bed you plant in rows",
          "An incoming wild energy such as sun, wind, fire, or flood",
          "Another word for zone 3",
          "The nursery",
        ],
        a: 1,
        why: "Sectors move through the site whether you design or not. The design admits, deflects, or screens them.",
      },
      {
        q: "On the classic Yeomans scale, soil ranks as:",
        choices: [
          "The most permanent factor",
          "Among the least permanent, because it can be changed",
          "Identical to climate",
          "More permanent than landform",
        ],
        a: 1,
        why: "Climate and landform lead. Soil is last of the classic eight. That is the surprise the scale is for.",
      },
      {
        q: "“Can’t see the forest for the trees” warns the designer against:",
        choices: [
          "Drawing a base map",
          "Starting with details and species before the governing pattern",
          "Using zones",
          "Talking to the client",
        ],
        a: 1,
        why: "Pattern first. The catalogue is late. The proverb is Holmgren’s for this principle.",
      },
      {
        q: "Design by exclusion means:",
        choices: [
          "Refusing to design for people",
          "Ruling out where an element must not go before choosing details",
          "Excluding zone 5 from every map",
          "Using only one species",
        ],
        a: 1,
        why: "Constraints — flood, fire, law, smell, time — remove options. What remains is the honest site.",
      },
    ],
  },
  {
    id: "m08",
    n: 8,
    principle: "Integrate rather than segregate",
    proverb: "Many hands make light work",
    summary:
      "Relative location, guilds and food-forest layers, and animals and aquaculture placed so each element’s ordinary behaviour does useful work.",
    ethicNote:
      "Integration fails when one element’s yield is another’s misery: stock in a mud paddock, a pond that drowns a neighbour, a guild copied from a climate that does not live here. Many hands, not many victims.",
    mollison:
      "Relative location; each element many functions; each important function supported by many elements. Guilds, food forests, animals, and aquaculture are the cultivated-ecology chapters of the syllabus.",
    topics: [
      "Relative location",
      "Guilds and food forests",
      "Stacked functions",
      "Animals in systems",
      "Aquaculture",
    ],
    exercise:
      "Design a tiny guild around one real central element you could actually tend — a fruit tree, a tomato bed, a pond barrel. Name at least three relationships (not just three species). Say what fails if one relationship is removed. Note one animal or wildlife function, even if the “animal” is a pollinator you do not keep.",
    lessons: [
      {
        id: "m08-l1",
        title: "Relative location",
        blurb: "The design is the relationship, not the inventory.",
        ethics: ["people", "earth"],
        topics: ["Relative location", "Stacked functions"],
        scenes: [
          {
            title: "Placement is the design",
            seconds: 75,
            text: "Mollison argued that the core of practical design is relative location. A compost heap far from the kitchen will not be fed. A herb bed by the door will. A windbreak on the wrong side is a sculpture. Components are placed so that the needs of one are met by the yields of another, and so that your walking does the carrying. Many hands make light work is this idea said as a proverb: connected elements share the labour that a segregated layout dumps on a person.",
          },
          {
            title: "Many functions",
            seconds: 65,
            text: "Each element should perform several functions, or you are keeping a specialist that does one job at a high cost. A fence might trellis, shelter, and bound the goat. A path might harvest water, give access, and act as a fire break. If you cannot name a second function, ask whether the element is in the right place or whether it should exist.",
          },
          {
            title: "Many supports",
            seconds: 70,
            text: "Each important function should be supported by many elements. Water for the garden might come from a tank, from mulch, and from contour, not from a single pump. Food might come from annuals, a tree, and a preserved store. This is redundancy. It is diversity used on purpose, which module 10 will expand. One beautiful point of failure is not elegance. It is a risk you exported to your future self.",
          },
          {
            title: "Segregation has a few honest uses",
            seconds: 60,
            text: "Integrate rather than segregate is not “never separate.” A propagating bench needs distance from chickens. A toilet needs distance from a well, by law and by sense. A fire-clear zone is a deliberate non-guild. The principle attacks the habit of separating everything by default — orchard here, animals far away, water in a pipe that never meets a plant — until the only connector left is your unpaid labour.",
          },
        ],
      },
      {
        id: "m08-l2",
        title: "Guilds and layered forests",
        blurb: "Relationships around a centre, not a copied plant list.",
        ethics: ["earth", "fair"],
        topics: ["Guilds and food forests", "Plant layers"],
        scenes: [
          {
            title: "A guild is a set of deals",
            seconds: 75,
            text: "A guild is an assembly around a central element, often a fruit tree, in which each member meets a need: mulch, nitrogen, insect habitat, ground cover, a climber that uses the light the tree does not, a root that opens soil. It is not a list you paste from another continent. If you cannot say the deal each species is making, you have a collection. Collections are fine in a botanic garden. They are not a design.",
          },
          {
            title: "The layers",
            seconds: 70,
            text: "The common teaching stack is canopy, low-tree layer, shrub, herbaceous, groundcover, root, and vine. Fungi are often added as an eighth layer. If the site has water, an aquatic layer belongs in the conversation. You will not fill every layer on day one. Succession, in the next module, is how a forest arrives. Planting a climax picture into bare, compacted ground and calling it a food forest is a category error.",
          },
          {
            title: "Climate writes the cast",
            seconds: 65,
            text: "A tropical polyculture under a closed canopy is the right pattern in a humid tropical profile and a mould factory in a cold wet one. Dryland trees may need more distance so they do not mine each other’s water. Temperate guilds often use deciduous leaves as part of the sun calendar. The pattern — stacked needs and yields — travels. The species mostly do not. Fair share includes not spreading a plant that will become somebody else’s weed.",
          },
          {
            title: "Annual polycultures are the same idea",
            seconds: 55,
            text: "Three sisters and their many cousins are guilds on a faster clock. Interplanting works when timing, root depth, and harvest don’t sabotage each other. Companion-planting charts that promise pest miracles without mechanism are not science. Prefer a reason you can observe: shade, a scent that confuses, a flower that feeds a wasp, a root that occupies a different layer.",
          },
        ],
      },
      {
        id: "m08-l3",
        title: "Animals, ponds, and wildlife",
        blurb: "Integration with creatures you keep and creatures you don’t.",
        ethics: ["earth", "people"],
        topics: ["Animals in systems", "Aquaculture", "Wildlife habitat"],
        scenes: [
          {
            title: "Stock are elements with impact",
            seconds: 80,
            text: "PINA’s animal goals are modest and serious: know needs and yields, choose breeds for the climate, and understand impact. Chickens till, manure, and eat insects, and they will strip a seedling bed if the timing is wrong. Ducks may take slugs and also puddle an edge into mud. Goats are browsers and will redesign your orchard if the fence is a suggestion. Rotational movement — animals on, plants recover — is the pattern that keeps integration from becoming a sacrifice paddock. Welfare is not optional colour. A hungry, thirsty, shade-less animal is a failed element.",
          },
          {
            title: "The pond as a farm with height",
            seconds: 75,
            text: "Aquaculture in a PDC is ecology first. A pond has surface, edge, and depth, and different species use different layers. Limit factors — oxygen, temperature, food, shelter, waste — decide stocking more honestly than hope. Chinampas, the cultivated wetland beds of Mesoamerica, are the classic example of agriculture integrated with water. Modern aquaponics can be appropriate where energy, skill, and backup systems are honest, and pretentious where they are not. A barrel of stressed fish is not a yield. It is a welfare problem with a pump.",
          },
          {
            title: "Wildlife you do not own",
            seconds: 65,
            text: "Integration includes the hawk, the skink, the native bee, and the bird that plants your zone 5. Habitat — water, cover, a season of flowers, a corridor — invites them. Module 10 puts this on the pest-management ladder. Earth care means the design feeds more than the household. Leave some fruit. That is fair share with other species.",
          },
          {
            title: "Don’t integrate by accident",
            seconds: 60,
            text: "A leaking septic integrated with a well is not a guild. Chemicals integrated with a compost are not a cycle. Check the harmful relationships with the same care as the helpful ones. Design by exclusion still stands. Many hands make light work only when the hands are not undoing each other.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Mollison’s “relative location” means:",
        choices: [
          "Every element should sit in its own fenced specialty",
          "Place elements so their needs, yields, and your walking connect",
          "The most expensive element goes at the front",
          "Zone 5 should be beside the kitchen",
        ],
        a: 1,
        why: "The relationship is the design. Segregated layouts dump the connecting labour onto people.",
      },
      {
        q: "“Each important function is supported by many elements” is a call for:",
        choices: [
          "Redundancy of critical supports",
          "As many fountains as possible",
          "One perfect device per job",
          "Removing animals from all designs",
        ],
        a: 0,
        why: "Water, food, and fertility should not depend on a single point of failure. That is integration serving resilience.",
      },
      {
        q: "A guild is:",
        choices: [
          "Any three plants from a social-media chart",
          "A set of functional relationships around a central element",
          "A legal association of designers",
          "Only possible in the tropics",
        ],
        a: 1,
        why: "If you cannot name the deal each member makes, it is a collection. Species lists do not travel intact across climates.",
      },
      {
        q: "The usual seven vegetation layers in a food-forest teaching stack include:",
        choices: [
          "Canopy, low tree, shrub, herb, groundcover, root, and vine",
          "Only canopy and lawn",
          "Seed, seedling, sapling, and log",
          "Zone 1 through zone 5 plus two sectors",
        ],
        a: 0,
        why: "Those seven are the common stack. Fungi are often taught as an eighth. You do not fill them all on day one.",
      },
      {
        q: "A PDC-level reading of chickens in an orchard is:",
        choices: [
          "Always beneficial, so timing does not matter",
          "A real integration of tillage, manure, and insects, with real damage if access is wrong",
          "Forbidden, because animals and trees must be segregated",
          "Only relevant in aquaculture",
        ],
        a: 1,
        why: "Integration includes impact. Needs, yields, behaviours — the behaviour column is why orchards and chickens need a schedule.",
      },
    ],
  },
];
