export type StandardRow = {
  group: string;
  topic: string;
  modules: string[];
  source: string;
};

export const standards: StandardRow[] = [
  {
    group: "Foundations",
    topic: "Introduction: what permaculture is, and the Mollison–Holmgren history",
    modules: ["m01"],
    source: "Mollison 72-hour · Designers’ Manual ch. 1",
  },
  {
    group: "Foundations",
    topic: "Prime directive and attitudinal principles",
    modules: ["m01", "m09"],
    source: "Mollison · British core curriculum",
  },
  {
    group: "Foundations",
    topic: "Ethics: earth care, people care, fair share / limits aware",
    modules: ["m01", "m04", "m12"],
    source: "Mollison · Holmgren · PINA 2014",
  },
  {
    group: "Foundations",
    topic: "Holmgren’s twelve principles",
    modules: ["m01", "m02", "m03", "m04", "m05", "m06", "m07", "m08", "m09", "m10", "m11", "m12"],
    source: "Holmgren 2002 · PINA correlation",
  },
  {
    group: "Foundations",
    topic: "Mollison principles: relative location, multiple functions, multiple supports, energy cycling",
    modules: ["m02", "m03", "m08"],
    source: "Designers’ Manual · PINA",
  },
  {
    group: "Foundations",
    topic: "Natural systems, ecology, and feedback",
    modules: ["m02", "m04"],
    source: "Mollison 72-hour · PINA local ecosystem",
  },
  {
    group: "Foundations",
    topic: "Reading the landscape and protracted observation",
    modules: ["m01"],
    source: "PINA · Mollison",
  },
  {
    group: "Method",
    topic: "Patterns in design",
    modules: ["m07", "m11"],
    source: "Designers’ Manual ch. 4 · PEC outline",
  },
  {
    group: "Method",
    topic: "Design process: SADIMET, OBREDIM, monitoring",
    modules: ["m04", "m07"],
    source: "PINA design methods",
  },
  {
    group: "Method",
    topic: "Zones, sectors, and efficient energy planning",
    modules: ["m07", "m03"],
    source: "Mollison · PINA",
  },
  {
    group: "Method",
    topic: "Yeomans scale of permanence",
    modules: ["m02", "m07"],
    source: "Yeomans · PINA",
  },
  {
    group: "Method",
    topic: "Base mapping, overlays, and design by exclusion",
    modules: ["m01", "m07"],
    source: "PINA design methods",
  },
  {
    group: "Method",
    topic: "Client interview and goals",
    modules: ["m01", "m07"],
    source: "PINA · how designers operate",
  },
  {
    group: "Climate",
    topic: "Climate, microclimate, and hemisphere",
    modules: ["m02", "m05"],
    source: "Designers’ Manual ch. 5 · PINA",
  },
  {
    group: "Climate",
    topic: "Classical profiles: humid tropics, drylands, temperate, cold",
    modules: ["m10"],
    source: "Designers’ Manual ch. 10–12 · PEC",
  },
  {
    group: "Water and earth",
    topic: "Hydrologic cycle, harvesting, and tanks",
    modules: ["m02", "m11"],
    source: "Designers’ Manual ch. 7 · PINA water",
  },
  {
    group: "Water and earth",
    topic: "Earthworks: swales, keyline, dams and spillways",
    modules: ["m09", "m11"],
    source: "Designers’ Manual ch. 9 · PINA earthworks",
  },
  {
    group: "Soil",
    topic: "Soils: biology, texture, structure, fertility",
    modules: ["m06"],
    source: "Designers’ Manual ch. 8 · PINA",
  },
  {
    group: "Soil",
    topic: "Compost, mulch, and recycling of organic matter",
    modules: ["m06"],
    source: "PEC recycling · British core curriculum",
  },
  {
    group: "Soil",
    topic: "Greywater, human nutrients, and bioremediation",
    modules: ["m06"],
    source: "PINA waste · PEC recycling",
  },
  {
    group: "Living systems",
    topic: "Trees and their energy transactions; windbreaks",
    modules: ["m05", "m08"],
    source: "Designers’ Manual ch. 6",
  },
  {
    group: "Living systems",
    topic: "Gardens, yields, and the home system",
    modules: ["m03", "m09"],
    source: "PINA home system and cultivated ecologies",
  },
  {
    group: "Living systems",
    topic: "Guilds, food forests, and polyculture",
    modules: ["m08"],
    source: "PINA · Mollison cultivated ecology",
  },
  {
    group: "Living systems",
    topic: "Seed saving, nurseries, and propagation",
    modules: ["m09"],
    source: "PEC seed saving · PINA",
  },
  {
    group: "Living systems",
    topic: "Animals in integrated systems",
    modules: ["m03", "m08"],
    source: "PINA animals",
  },
  {
    group: "Living systems",
    topic: "Aquaculture and cultivated water",
    modules: ["m08"],
    source: "Designers’ Manual ch. 13 · PEC",
  },
  {
    group: "Living systems",
    topic: "Wildlife management and natural pest control",
    modules: ["m10", "m04"],
    source: "PEC wildlife · PINA IPM",
  },
  {
    group: "Energy and buildings",
    topic: "Biological resources and renewable services",
    modules: ["m05"],
    source: "Mollison · Holmgren principle 5",
  },
  {
    group: "Energy and buildings",
    topic: "Appropriate technology and energy-conserving design",
    modules: ["m05"],
    source: "PEC appropriate technology · PINA",
  },
  {
    group: "Energy and buildings",
    topic: "Houses, passive solar, and the built environment",
    modules: ["m05", "m12"],
    source: "PEC houses · PINA built environment",
  },
  {
    group: "Settlement",
    topic: "Design for catastrophe and preparedness",
    modules: ["m12", "m11"],
    source: "PEC · PINA design for catastrophe",
  },
  {
    group: "Settlement",
    topic: "Village development, urban pattern, and community",
    modules: ["m11", "m12"],
    source: "PEC village · PINA urban",
  },
  {
    group: "Settlement",
    topic: "Invisible structures: tenure, economy, decisions",
    modules: ["m12"],
    source: "Designers’ Manual ch. 14 · PEC",
  },
  {
    group: "Settlement",
    topic: "How permaculture designers operate",
    modules: ["m04", "m12"],
    source: "PEC outline · PINA documentation",
  },
  {
    group: "Assessment",
    topic: "Final design project",
    modules: ["m07", "m12"],
    source: "Mollison 72-hour · PINA · PEC",
  },
];

export const standardSources = [
  {
    name: "Bill Mollison, Permaculture: A Designers’ Manual (1988)",
    detail: "The spine of the 72-hour course: ethics through invisible structures. Teachers vary sequence and bioregion; they do not discard the chapters.",
  },
  {
    name: "Public 72-hour topic list",
    detail:
      "The outline still published by courses that follow Mollison: introduction, ethics, natural systems, recycling, soils, water, forests, houses, aquaculture, wildlife, village, patterns, catastrophe, seed and nursery, appropriate technology, the designer’s practice, classical landscapes, invisible structures, and a final design.",
  },
  {
    name: "PINA core curriculum (August 2014)",
    detail:
      "Permaculture Institute of North America. Adds explicit learning goals: Holmgren correlated with Mollison, Yeomans’ scale, IPM, propagation, and a documented site design.",
  },
  {
    name: "David Holmgren, Principles & Pathways Beyond Sustainability (2002)",
    detail:
      "The twelve principles and the ethics wording used as the rooms of this course. Proverbs are the traditional lines Holmgren attached, not a replacement for the Manual.",
  },
];
