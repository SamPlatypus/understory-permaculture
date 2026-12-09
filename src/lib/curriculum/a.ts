import type { Module } from "./types";

export const modulesA: Module[] = [
  {
    id: "m01",
    n: 1,
    principle: "Observe and interact",
    proverb: "Beauty is in the eye of the beholder",
    summary:
      "The opening sixth of the 72-hour syllabus: what permaculture is, who shaped it, the three ethics as filters, and the discipline of watching a place before you rearrange it.",
    ethicNote:
      "Observation is not neutral. Earth care asks what the land is already doing. People care asks who lives with the consequences. Fair share asks whose surplus, water, and labour the design would quietly spend.",
    mollison:
      "Pairs with Mollison’s attitudinal line: protracted and thoughtful observation rather than protracted and thoughtless labour. Also the start of “work with nature rather than against.”",
    topics: [
      "Introduction and history",
      "Ethics",
      "Prime directive",
      "Reading the landscape",
      "Client interview",
    ],
    exercise:
      "Sit with one real place for twenty minutes — a yard, a verge, a balcony, a park edge. Write what is moving (water, wind, people, animals), what is repeating, and one thing you almost “improved” before you understood it. Name who else uses that place.",
    lessons: [
      {
        id: "m01-l1",
        title: "What the word is for",
        blurb: "History, the Designers’ Manual, and what a PDC actually certifies.",
        ethics: ["earth", "people"],
        topics: ["Introduction and history", "Prime directive"],
        scenes: [
          {
            title: "A designed assembly",
            seconds: 75,
            text: "Permaculture is a design system for assembling landscapes, households, and settlements so they meet human needs while remaining inside the limits of living systems. Bill Mollison and David Holmgren developed it in Tasmania in the 1970s, first as “permanent agriculture,” then, more honestly, as permanent culture. The word is not a style of garden. A food forest can be permaculture. So can a rental kitchen, a water budget, or a neighbourhood orchard — if the relationships were designed.",
          },
          {
            title: "The manual is the spine",
            seconds: 80,
            text: "The internationally taught 72-hour Permaculture Design Certificate follows the territory of Mollison’s Permaculture: A Designers’ Manual (1988): ethics, concepts, methods, pattern, climate, trees, water, soils, earthworks, the classical climates, aquaculture, and the invisible structures of settlements. Teachers vary the order and add their bioregion. They do not throw the spine out. This course uses Holmgren’s twelve principles as the twelve rooms, and checks every room against that Mollison outline plus the PINA core curriculum (2014).",
          },
          {
            title: "What the certificate is",
            seconds: 70,
            text: "A traditional PDC is a minimum of 72 hours of contact with a teacher, ending in a design you present and defend. Understory maps that whole syllabus for self-paced study: lectures, quizzes, a field journal, and a final design record. The record you earn here is a completion certificate for this program. It is not a teacher-awarded, internationally recognised PDC. That distinction is part of the ethics. Do not put a credential on a letterhead that you have not actually been given.",
          },
          {
            title: "The prime directive",
            seconds: 65,
            text: "Mollison’s prime directive, as the British core curriculum still quotes it: “The only ethical decision is to take responsibility for our own existence and that of our children.” It is not a slogan about self-reliance kits. It is a refusal to outsource the consequences of food, water, energy, and waste. Alongside it sit his attitudinal principles: work with nature rather than against it; the problem is the solution; make the least change for the greatest effect; the yield of a system is theoretically unlimited; everything gardens.",
          },
        ],
      },
      {
        id: "m01-l2",
        title: "Three ethics, before techniques",
        blurb: "Earth care, people care, and fair share — including the older wording.",
        ethics: ["earth", "people", "fair"],
        topics: ["Ethics", "Holmgren principles", "Mollison principles"],
        scenes: [
          {
            title: "Earth care",
            seconds: 70,
            text: "Earth care is provision for all life systems to continue and multiply. Soil, water, forests, and the creatures you did not plant are not the backdrop of a human project. A design that produces food by sterilising the soil has failed the first ethic, however impressive the harvest photograph. Holmgren’s twelve principles are strategies for this ethic, not decorations hung on it.",
          },
          {
            title: "People care",
            seconds: 75,
            text: "People care is provision for people to access the resources necessary to their existence. It includes the client, the household, the neighbours downstream, and the people who will maintain the system when the designer has gone home. It is not a promise of convenience. A garden nobody has time to water is a people-care failure. So is a design that only works if unpaid labour appears every Saturday.",
          },
          {
            title: "Fair share, said plainly",
            seconds: 85,
            text: "The third ethic has been worded more than one way, and a careful PDC says so. Mollison taught limits to consumption and to population. Holmgren’s working phrase is fair share: set limits to consumption and redistribute surplus. PINA adds “limits aware.” This course uses fair share as the operational rule — cap consumption, return surplus to earth care and people care — and it refuses the cruel reading that treats other people’s families as a design variable you get to manage. Limits apply first to the designer’s own draw on the world.",
          },
          {
            title: "Filters, not posters",
            seconds: 60,
            text: "Run every later technique through the three ethics before you fall in love with it. A swale that soaks your ridge and dries a neighbour’s spring fails fair share. A greywater scheme that ignores the people who will live with a smell fails people care. A high yield bought with a dead soil fails earth care. Holmgren’s principles and Mollison’s principles correlate; they are not rival churches. You will meet both, in the module where each one actually changes a decision.",
          },
        ],
      },
      {
        id: "m01-l3",
        title: "Reading a place",
        blurb: "Indicators, base-map beginnings, and the client as part of the site.",
        ethics: ["earth", "people"],
        topics: ["Reading the landscape", "Client interview", "Observation"],
        scenes: [
          {
            title: "Indicators, not opinions",
            seconds: 75,
            text: "A landscape is already reporting. Wind-shaped trees, a greener line in a paddock, moss on one side of a trunk, a track animals use at dawn, silt left where water slowed, cracked clay, the plants that volunteered. These are indicators. The proverb — beauty is in the eye of the beholder — cuts two ways. Your taste is not data. And a place others call scruffy may be doing essential work: a weedy edge can be a nursery, a habitat, or a sign of compaction.",
          },
          {
            title: "Stay longer than your idea",
            seconds: 70,
            text: "Mollison recommended a full cycle of seasons where you can have it. Most clients will not give you a year. Then you borrow time: rainfall records, old photographs, neighbours’ memory, the way the house was sited by someone who stayed. Interaction is not passivity. You can dig a small hole, taste the wind at dusk, watch where people actually walk. You do not begin with a species list.",
          },
          {
            title: "People are site data",
            seconds: 70,
            text: "The client interview is observation of people. Ask what they eat, who cooks, how much time exists, what they refuse, who else uses the land, what has already failed. Goals in their words beat goals in yours. People care starts here. A design for an imaginary household — unlimited weekends, unlimited water, unlimited enthusiasm — is fiction.",
          },
          {
            title: "The map starts dirty",
            seconds: 65,
            text: "Begin a base map now and finish it in the patterns module: boundaries, north, a rough scale, water, buildings, big trees, the way in. Mark what you do not know. Unknowns are part of an honest survey. Module 7 turns this sketch into zones, sectors, and a scale of permanence. If you skip the looking, those diagrams will be decorations.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Permaculture, as Mollison and Holmgren framed it in the 1970s, is best described as:",
        choices: [
          "A design system for meeting human needs inside living limits",
          "A fixed list of companion plants",
          "Organic gardening under another name",
          "A certification brand owned by one institute",
        ],
        a: 0,
        why: "The movement begins as a design discipline — permanent agriculture, then permanent culture — not a planting recipe or a trademark.",
      },
      {
        q: "Mollison’s prime directive, as still quoted in core curricula, says the only ethical decision is to:",
        choices: [
          "Maximise yield per square metre",
          "Take responsibility for our own existence and that of our children",
          "Leave every site completely untouched",
          "Adopt one traditional farming system worldwide",
        ],
        a: 1,
        why: "That sentence is the prime directive. It is about responsibility for consequences, not about a single technique.",
      },
      {
        q: "How does this course treat the third ethic?",
        choices: [
          "As a rule for policing other people’s family size",
          "As fair share: limit consumption and return surplus to earth care and people care",
          "As an optional extra after the techniques",
          "As identical to “obtain a yield”",
        ],
        a: 1,
        why: "Mollison, Holmgren, and PINA word the third ethic differently. The working rule here is Holmgren’s fair share, taught with that history in the open, not as control over other families.",
      },
      {
        q: "A traditional Permaculture Design Certificate is built on about:",
        choices: [
          "12 hours of video",
          "72 hours minimum of teacher contact, plus a presented design",
          "A single weekend workshop",
          "Passing a multiple-choice exam only",
        ],
        a: 1,
        why: "The public standard, from Mollison’s curriculum through PINA and the British core curriculum, is a 72-hour course ending in a design project. Quizzes support study; they do not replace the project or a teacher.",
      },
      {
        q: "“Protracted and thoughtful observation” is preferred over:",
        choices: [
          "Talking to the people who live on the site",
          "Protracted and thoughtless labour",
          "Making any map at all",
          "Naming the climate",
        ],
        a: 1,
        why: "That contrast is Mollison’s. Observation includes people and records. It forbids rearranging a site you have not looked at.",
      },
    ],
  },
  {
    id: "m02",
    n: 2,
    principle: "Catch and store energy",
    proverb: "Make hay while the sun shines",
    summary:
      "Energy as income and storage: sunlight, water, biomass, soil carbon, and the climate that decides which stores are real. The water cycle begins here and is detailed again with earthworks.",
    ethicNote:
      "A store that fills your tank by emptying someone else’s is not a yield. Catch what your site is given. Do not capture the whole catchment and call it design.",
    mollison:
      "This is Mollison’s energy cycling: use a resource at its highest useful potential, then let it cascade. Climate sits at the top of Yeomans’ scale of permanence.",
    topics: [
      "Energy cycling",
      "Climate and microclimate",
      "Water harvesting intro",
      "Stores: biomass, thermal mass, tanks",
    ],
    exercise:
      "List every energy store you can already point to on your site (sun on a wall, a tank, a tree, a pantry, a skill). Then name one flow that currently leaves unused — runoff, summer heat, a glut of prunings — and one store that would hold it without taking from a neighbour.",
    lessons: [
      {
        id: "m02-l1",
        title: "Income, stores, and cascades",
        blurb: "Sunlight is the income. Fossil fuel is a savings account spent in a hurry.",
        ethics: ["earth", "fair"],
        topics: ["Energy cycling", "Stores: biomass, thermal mass, tanks"],
        scenes: [
          {
            title: "What counts as energy",
            seconds: 70,
            text: "The sun is the primary income of almost every site you will design. Wind, rain, and the growth of plants are transformations of that income. Fossil fuel is ancient stored sunlight, extraordinarily dense, and easy to waste because the bill arrives late. A permaculture energy audit starts by naming flows and stores, not by shopping for hardware.",
          },
          {
            title: "Stores you can actually keep",
            seconds: 80,
            text: "Classic stores: water held high, biomass in trees and mulch, carbon in soil, heat in thermal mass, food in a pantry, fertility in a compost, seed saved with a name and a year, skill in a person. People care includes the last one. A household that stores only equipment and not knowledge has a brittle store. Make hay while the sun shines is literal: the season offers a surplus, and the design either keeps it or watches it leave.",
          },
          {
            title: "Highest use, then cascade",
            seconds: 75,
            text: "Mollison’s cycling rule: use energy at its highest useful potential, then pass it down. Roof water can be drinking water before it is irrigation, and irrigation before it is a pond, if the quality and the law allow each step. Greywater is a cascade, not a second tap for the salad leaves. Heat from cooking can warm a room before it warms the sky. Each step has to be real, not a diagram you hope someone else will plumb.",
          },
          {
            title: "Fair share of a catchment",
            seconds: 65,
            text: "Storage has a limit. Take the water your roof and your soils can use, design the overflow, and leave the rest of the catchment to the stream, the neighbour, and the life in it. Earth care and fair share meet in that overflow pipe. Hoarding “just in case” until a dam sits illegally above a house is not caution. It is an unpaid risk pushed onto other people.",
          },
        ],
      },
      {
        id: "m02-l2",
        title: "Climate is the regime",
        blurb: "Global pattern, local aspect, and why recipes do not travel.",
        ethics: ["earth"],
        topics: ["Climate and microclimate", "Classical climates preview"],
        scenes: [
          {
            title: "Name the climate before the plant",
            seconds: 70,
            text: "Yeomans put climate first on the scale of permanence because you will not redesign it. You can read it: rainfall amount and season, temperature range, frost, prevailing wind, drought and fire history. Köppen labels are a shared language, not a personality test. Module 10 opens the classical profiles — humid tropics, drylands, temperate, cold. Here you only have to stop importing someone else’s plant list.",
          },
          {
            title: "Microclimate is designable",
            seconds: 80,
            text: "Within one climate you shape microclimates. Aspect and slope decide sun and cold-air drainage. Frost pools at the bottom of a gully. A pale wall reflects light; a dark mass stores heat. Windbreaks, ponds, and paving all move the comfort of a spot by a few degrees and a lot of stress. Those few degrees are often the difference between a fruit set and a failed blossom. Design the microclimate, then choose the plant that likes it.",
          },
          {
            title: "Which way is winter sun",
            seconds: 70,
            text: "Hemisphere is not a detail. In the southern hemisphere the winter sun comes from the north; living spaces and winter gardens want that aspect, with summer shade designed on purpose. In the north it is the south-facing glass that does the same job. Melbourne, as a worked example rather than a universal template, is temperate oceanic — mild, with rain not locked into a single desert downpour or a strictly Mediterranean winter. Copying a dryland village or a tropical food forest onto it without translation is a failure of observation.",
          },
          {
            title: "The season is a store",
            seconds: 60,
            text: "Temperate and cold designs live or die on storage across the lean months. A summer glut that is not dried, cellared, fermented, or fed back to the soil is an energy leak. The hungry gap in spring is a design problem, not a personal failing. Catch the surplus when it is offered.",
          },
        ],
      },
      {
        id: "m02-l3",
        title: "Water as a battery",
        blurb: "Tanks, ground storage, and matching quality to use.",
        ethics: ["earth", "people", "fair"],
        topics: ["Water harvesting intro", "Hydrologic cycle"],
        scenes: [
          {
            title: "The cycle, on one site",
            seconds: 70,
            text: "Rain falls, runs, soaks, evaporates, transpires, and leaves toward the sea. A design intercepts a fair share of that path. The teaching sequence used across PDC water modules is simple: slow it, spread it, sink it, and store some where you can rely on it. Module 11 does the earthworks — swales, keyline, dams — with their failure modes. Do not dig those yet.",
          },
          {
            title: "Tanks are honest",
            seconds: 65,
            text: "A tank stores a known volume, at a known quality, with a known overflow. Size it from rainfall and roof area and from what people actually drink and irrigate, not from a catalogue mood. First-flush and clean gutters are people care. An overflow that dumps against a foundation is a self-inflicted sector.",
          },
          {
            title: "The ground is the larger tank",
            seconds: 70,
            text: "Soil and aquifers hold more than any cylinder, if you give water time to enter and something living to protect the surface. Mulch, organic matter, and contour all serve storage. Compaction and bare summer soil spend the store. This is why soil and water are one conversation even though the syllabus gives them separate days.",
          },
          {
            title: "Quality to use",
            seconds: 65,
            text: "Drinking water, kitchen-garden water, orchard water, and habitat water are not interchangeable. Match quality to use. Do not irrigate salad with untreated greywater. Do not fill a drinking tank from a bitumen apron you have not thought about. The ethics are practical here: earth care in what you release, people care in what you drink, fair share in what you send downhill.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Mollison’s energy-cycling rule says you should:",
        choices: [
          "Spend the densest fuel first so the work feels serious",
          "Use a resource at its highest useful potential, then cascade it",
          "Avoid storage, because storage is hoarding",
          "Generate electricity before you insulate",
        ],
        a: 1,
        why: "Highest use, then a designed cascade. Generation before conservation is the reversal taught against in the appropriate-technology module.",
      },
      {
        q: "On Yeomans’ scale of permanence, the factor you are least able to redesign is:",
        choices: ["Soil texture you can mulch", "Fences", "Climate", "The annual garden"],
        a: 2,
        why: "Climate sits at the top. Soil, famously, sits near the bottom because it can be changed within a human career. That surprise is taught properly in module 7.",
      },
      {
        q: "In the southern hemisphere, winter sun for living spaces comes mainly from the:",
        choices: ["South", "North", "West only", "Overhead at noon in June"],
        a: 1,
        why: "June sun is low and northern in southern Australia. Northern-hemisphere “south-facing glass” advice imported unchanged is a basic error.",
      },
      {
        q: "A roof tank that takes so much of a small spring’s catchment that a downstream household loses its only water fails:",
        choices: [
          "Nothing, if the tank is galvanised",
          "Fair share",
          "The idea of zones",
          "Only the aesthetics of the garden",
        ],
        a: 1,
        why: "Storage is ethical when it is a fair share of the flow. Capturing a whole shared source is not “being prepared.”",
      },
      {
        q: "“Match quality to use” means:",
        choices: [
          "All water on a site should be drinking-grade",
          "Drinking, irrigation, and habitat water are different jobs",
          "Greywater is always safe on salad leaves",
          "Ponds should be filled from the kitchen tap",
        ],
        a: 1,
        why: "PINA’s water goals include matching quality to use. Treating every litre as potable, or every wastewater as harmless, are opposite mistakes.",
      },
    ],
  },
  {
    id: "m03",
    n: 3,
    principle: "Obtain a yield",
    proverb: "You can’t work on an empty stomach",
    summary:
      "Needs-and-yields analysis, the zone 1 garden, and stacked yields from trees, animals, and the household. Surplus is a responsibility, not a score.",
    ethicNote:
      "A yield that arrives by exhausting soil, unpaid people, or a neighbour’s water fails as soon as it succeeds. Fair share begins when the basket is full, not when the design is famous.",
    mollison:
      "“The yield of a system is theoretically unlimited” means functions can be stacked by design and imagination. It is not a permit for extraction. Each element has needs, yields, and behaviours.",
    topics: [
      "Needs and yields",
      "Zone 1 gardens",
      "Home systems",
      "Stacked yield",
      "Season extension",
    ],
    exercise:
      "Pick one element you already have — a chicken, a fruit tree, a balcony pot, a person. List its needs, its yields, and its behaviours, including the inconvenient ones. Connect one yield to another element’s need. Note one surplus and where it should go if it is more than you can use.",
    lessons: [
      {
        id: "m03-l1",
        title: "Needs, yields, behaviours",
        blurb: "The analysis that stops a design being a shopping list.",
        ethics: ["earth", "people", "fair"],
        topics: ["Needs and yields", "Home systems"],
        scenes: [
          {
            title: "Three columns",
            seconds: 75,
            text: "For every element, write needs, yields, and behaviours. A chicken needs food, water, shelter, dust, and protection. It yields eggs, meat, manure, tillage, and insect control. It behaves like a chicken: it scratches seedlings, roosts high, and concentrates fertility where it sleeps. Leave the behaviour column empty and you will be surprised by a ruined bed. The same table works for a tank, a teenager, a fruit tree, or a market stall.",
          },
          {
            title: "Connect, don’t collect",
            seconds: 70,
            text: "A yield that meets nothing’s need is a waste problem in waiting. A need met only by a weekly purchase is a leak. The design is the arrows between boxes. Mollison’s relative location — taught fully in module 8 — starts here: place the element so its ordinary behaviour does useful work.",
          },
          {
            title: "Unlimited, inside ethics",
            seconds: 75,
            text: "“The yield of a system is theoretically unlimited” is one of Mollison’s most misread lines. He meant that good design keeps finding functions — shelter plus fruit plus mulch plus habitat — and that the limit is often the designer’s knowledge. He did not mean the soil has no limit. Earth care is the bound. Stack functions. Do not stack extraction until the store you built in module 2 is gone.",
          },
          {
            title: "Empty stomachs redesign nothing",
            seconds: 60,
            text: "You can’t work on an empty stomach. A beautiful climax forest that feeds nobody for eight years will be abandoned, and then earth care fails with it. Early yields — salads, herbs, eggs, a bean crop, a skill you can trade — keep people inside the project. People care and obtain a yield are the same instruction said twice.",
          },
        ],
      },
      {
        id: "m03-l2",
        title: "The garden at the door",
        blurb: "Zone 1, annuals without apology, and season extension.",
        ethics: ["people", "earth"],
        topics: ["Zone 1 gardens", "Season extension"],
        scenes: [
          {
            title: "Visit frequency is the zone",
            seconds: 65,
            text: "Zone 1 is what you walk past every day: herbs, salad, a few compact fruits, the compost, often the nursery. It is defined by your feet, not by a circle drawn with a compass. If you will not cross the paddock in the rain, that bed is not zone 1, however close it looks on a plan. Full zone theory waits in module 7. The yield starts at the door.",
          },
          {
            title: "Annuals are a tool",
            seconds: 70,
            text: "Perennials are patient. Annuals are how a household eats this month. Both belong. A PDC that sneers at vegetables has forgotten the proverb of this principle. Bed width should match the reach and the time of the people who tend them. A garden sized for a magazine, not for a Tuesday night, is a people-care error.",
          },
          {
            title: "Extend the season on purpose",
            seconds: 70,
            text: "Cloches, shade cloth, a small greenhouse, stored seed of the right maturity, and varieties chosen for your frost date are season extension. They are appropriate technology at the scale of a bed. They do not repeal the climate. In a hot week, shade is as much a yield-protector as a polytunnel is in a cold one.",
          },
          {
            title: "Fertility is part of the yield",
            seconds: 60,
            text: "If the bed’s harvest leaves and nothing returns — compost, mulch, a rest, a green manure — you obtained a yield from a shrinking store. Module 6 is the soil module. Do not wait for it to stop treating fertility as someone else’s truck.",
          },
        ],
      },
      {
        id: "m03-l3",
        title: "Stacks, animals, and surplus",
        blurb: "More than one yield per element, and where the extra goes.",
        ethics: ["fair", "earth", "people"],
        topics: ["Stacked yield", "Animals preview", "Aquaculture preview"],
        scenes: [
          {
            title: "Stack the functions",
            seconds: 70,
            text: "A well-placed deciduous tree can give fruit, summer shade, winter sun, mulch, and a perch for a predator. A pond can give water storage, fish, edge habitat, and reflected light. That is stacking. It is not an excuse to add species until you cannot name their needs. Each extra function has to survive contact with the ethics and with Tuesday.",
          },
          {
            title: "Animals and ponds, lightly",
            seconds: 75,
            text: "Animals are yields and they are impacts. Eggs and manure are real. So are feed imports, fencing, slaughter, and welfare. Aquaculture — fish and water crops — is a full PDC topic and returns in module 8 with guilds and ponds. For now, put them on the needs-and-yields table before you put them on the land. A chicken tractor is a design, not a mood.",
          },
          {
            title: "The household as a producer",
            seconds: 65,
            text: "PINA asks designers to see the home system: the move from a household that only buys toward one that produces food, stores energy, and cycles nutrients. Renters do this in containers, community gardens, and shared kitchens. Ownership of land is not a prerequisite for the ethic. It is one arrangement among several, and module 12 treats the invisible ones.",
          },
          {
            title: "Surplus has an address",
            seconds: 70,
            text: "A glut is the moment fair share becomes physical. Preserve it, trade it, give it, or return it to the soil. Landfill is a design failure you can still taste. So is a market plan that strips the household of food so the design can look productive. Decide the address of surplus before the tree is even planted. You will not make a wise decision in the week the fruit flies arrive.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "A needs-and-yields analysis of an element should include:",
        choices: [
          "Only the harvest you hope to sell",
          "Needs, yields, and behaviours",
          "A Latin name and nothing else",
          "The price of the nearest substitute",
        ],
        a: 1,
        why: "Behaviours — the scratching, the shading, the maintenance — are where designs usually break. Needs and yields alone are a brochure.",
      },
      {
        q: "“The yield of a system is theoretically unlimited” means:",
        choices: [
          "Extraction can increase forever without damaging stores",
          "Design and knowledge can keep stacking functions, inside ethical limits",
          "Every plant should be harvested",
          "Zones are unnecessary if the yield is high",
        ],
        a: 1,
        why: "Mollison is talking about functional stacking and the designer’s imagination. Earth care still bounds the system.",
      },
      {
        q: "Zone 1 is defined by:",
        choices: [
          "A perfect circle around the house",
          "How often people will really visit and tend it",
          "Whatever is most visible from the road",
          "The area you have not designed yet",
        ],
        a: 1,
        why: "Zones are frequencies of attention. They distort around paths, slope, and real lives. The full set is taught in module 7.",
      },
      {
        q: "The proverb of this principle is a warning that:",
        choices: [
          "Beauty matters more than food",
          "People abandon systems that do not feed them",
          "Annual vegetables are unethical",
          "Surplus should be hidden",
        ],
        a: 1,
        why: "“You can’t work on an empty stomach.” Early, real yields keep earth care socially possible.",
      },
      {
        q: "Fair share, once a harvest exceeds the household, asks you to:",
        choices: [
          "Leave the surplus to rot as a symbol",
          "Return it to people, trade, storage, or the soil — not to landfill",
          "Increase consumption until the surplus disappears",
          "Remove the tree so the problem ends",
        ],
        a: 1,
        why: "Redistribute surplus. Waste is the failure mode principle 6 will name directly. The decision is better made before the glut.",
      },
    ],
  },
  {
    id: "m04",
    n: 4,
    principle: "Apply self-regulation and accept feedback",
    proverb: "The sins of the fathers are visited on the children unto the seventh generation",
    summary:
      "Feedback in living systems, the design cycle that includes maintenance, and the ethic of limits. How a designer behaves when the site disagrees.",
    ethicNote:
      "Self-regulation is the ethics turned inward. Earth care through time, people care in how you take criticism, fair share as a limit on your own consumption rather than a speech about other people’s.",
    mollison:
      "SADIMET and OBREDIM both refuse to end at “implementation.” Monitoring is a design phase. “The problem is the solution” begins by reading the feedback honestly.",
    topics: [
      "Feedback loops",
      "SADIMET and OBREDIM",
      "Monitoring",
      "Limits aware",
      "How designers behave",
    ],
    exercise:
      "Name one thing on your site, or in your habits, that is already giving feedback you have been ignoring (a recurring pest, a boggy path, a bill, a tired person). Write the signal, what it might mean, and the smallest change that would answer it. Do not propose a purchase first.",
    lessons: [
      {
        id: "m04-l1",
        title: "Signals, not enemies",
        blurb: "Stabilising and amplifying feedback, and pests as information.",
        ethics: ["earth"],
        topics: ["Feedback loops", "Pests as information"],
        scenes: [
          {
            title: "Two kinds of loop",
            seconds: 75,
            text: "Negative feedback steadies a system: predators respond to prey, a float valve stops a tank, a full stomach ends a meal. Positive feedback amplifies: a small rill captures more water and cuts a gully, bare soil invites weeds that mine what’s left, panic buying strips a shop. Neither word is moral. You need to know which loop you just designed. Many “improvements” are positive feedback with a clean edge.",
          },
          {
            title: "The site talks back",
            seconds: 70,
            text: "Wilting, a smell, a neighbour’s complaint, a crop that fails in the same corner, people who stop showing up to the working bee — these are feedback. Accepting it is the principle. Defending the original drawing is how designs become monuments. The proverb is severe on purpose. Consequences outlive the person who refused the signal.",
          },
          {
            title: "A pest is a sentence",
            seconds: 75,
            text: "Before a spray, read the outbreak. Is the plant stressed by water or soil? Is there habitat for a predator? Did a monoculture offer an endless meal? Integrated pest management, taught properly in module 10, starts with this pause. “The problem is the solution” does not mean you must love the aphid. It means the aphid is telling you about a missing function, and that function may be the yield you actually needed.",
          },
          {
            title: "Design for the correction",
            seconds: 60,
            text: "Leave ways to change your mind: access paths wide enough to work, plantings in stages, water systems with valves, records good enough that someone else can see what you tried. A design that cannot be tweaked will be abandoned or forced. Both are expensive.",
          },
        ],
      },
      {
        id: "m04-l2",
        title: "The cycle does not end at planting day",
        blurb: "SADIMET, OBREDIM, and the professional habit of returning.",
        ethics: ["people"],
        topics: ["SADIMET and OBREDIM", "Monitoring", "How designers behave"],
        scenes: [
          {
            title: "Two mnemonics, one demand",
            seconds: 80,
            text: "SADIMET: Survey, Analysis, Design, Implementation, Maintenance, Evaluation, Tweaking. OBREDIM: Observation, Boundaries, Resources, Evaluation, Design, Implementation, Maintenance. Teachers pick one and sometimes invent a third. The non-negotiable part is that maintenance, evaluation, and a return to observation are inside the process. A course that stops at the master plan has taught a poster.",
          },
          {
            title: "Survey is not a vibe",
            seconds: 65,
            text: "Survey and analysis use the observation of module 1 and the maps of module 7: boundaries, climate, water, soils, sectors, the client’s real week. Evaluation before design — the E in OBREDIM — means you decide what matters and what is constrained before you draw the pretty layer. Boundaries are ethical as well as spatial. Some things are not yours to move.",
          },
          {
            title: "Maintenance is a design product",
            seconds: 70,
            text: "If the system only works while the designer visits, it has no people care. Write the maintenance into the plan: who prunes, who checks the tank screen, who notices the gully starting. “A stitch in time” belongs to principle 6 and it starts in this habit. Small, early corrections are the self-regulation of a settlement.",
          },
          {
            title: "How designers operate",
            seconds: 70,
            text: "The Mollison curriculum includes the conduct of the designer: listen, document, show your reasoning, return, and revise. Do not sell a certainty you do not have, especially in a climate you have not lived in. Fees and scope are an invisible structure — module 12 — but the feedback rule starts now. If the client says the design ignores their time, that is data, not rudeness.",
          },
        ],
      },
      {
        id: "m04-l3",
        title: "Limits, including your own",
        blurb: "Limits-aware ethics, zone 0, and debts that outlive you.",
        ethics: ["fair", "earth", "people"],
        topics: ["Limits aware", "Zone 0", "Third ethic history"],
        scenes: [
          {
            title: "Limits aware",
            seconds: 80,
            text: "PINA states the third ethic as fair share and as limits aware: constraints on consumption, and the older phrase about population. Teach the history without picking up its cruelty. Carrying capacity is a real ecological idea. It is not a licence for a designer to decide who else may have children. The limit you can actually design is consumption — energy, water, stuff, attention — and the return of surplus. Start with the household you control.",
          },
          {
            title: "Zone 0 is the person",
            seconds: 65,
            text: "Many teachers place the self at zone 0, inside the house. Your sleep, your skill, your temper, and your budget are stores. A design that requires a heroic version of you for ten years will fail, and it may take the garden with it. Self-regulation is people care aimed at the designer. Small and slow, in module 9, is the practical form of this admission.",
          },
          {
            title: "Seventh generation",
            seconds: 70,
            text: "The proverb is inherited from a much older teaching about consequences. Plastic in the soil, a dam that will fail, a debt, a poisoned well, a forest you did not replant: these visit people who did not choose them. Earth care is care through time, not a weekend aesthetic. When two options yield the same this year, prefer the one that does not send the bill forward.",
          },
          {
            title: "Records are how feedback survives",
            seconds: 60,
            text: "Write down what you did and what the season did back. A notebook is a renewable technology. The journal in each module of this course is that habit in miniature. The final design record asks you to say how the design will be watched. A system without a witness slowly becomes a rumour.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "A small rill that captures more runoff and cuts a deeper gully is an example of:",
        choices: [
          "Negative feedback restoring balance",
          "Positive feedback amplifying a change",
          "A sector analysis",
          "A zone 5 strategy",
        ],
        a: 1,
        why: "The change strengthens itself. Negative feedback would damp it. Designers need the distinction so they don’t accidentally build the gully.",
      },
      {
        q: "SADIMET insists that after implementation you still:",
        choices: [
          "Stop, because the design is finished",
          "Maintain, evaluate, and tweak",
          "Rebrand the project",
          "Remove all annual plants",
        ],
        a: 1,
        why: "Maintenance, evaluation, and tweaking are part of the cycle. OBREDIM makes the same demand in different letters.",
      },
      {
        q: "The first reading of a pest outbreak in this course is:",
        choices: [
          "Proof that permaculture has failed",
          "Feedback about a missing function, stress, or an easy meal",
          "A reason to abandon observation",
          "A signal to import a new predator with no study",
        ],
        a: 1,
        why: "Pests carry information. Response comes after the reading. Module 10 puts that reading on an IPM ladder so it doesn’t stay as a slogan.",
      },
      {
        q: "“Limits aware,” as PINA uses it, is part of:",
        choices: [
          "The third ethic",
          "A ban on all technology",
          "Zone 5 only",
          "Aquaculture stocking rates only",
        ],
        a: 0,
        why: "Fair share includes limits on consumption. This course teaches that limit as applying to the designer’s own draw, not as authority over other families.",
      },
      {
        q: "The proverb of principle 4 is mainly about:",
        choices: [
          "Harvest timing",
          "Consequences that outlive the designer",
          "Planting in guilds",
          "The beauty of weeds",
        ],
        a: 1,
        why: "The seventh-generation line is Holmgren’s proverb for self-regulation and feedback. It binds earth care to time.",
      },
    ],
  },
];
