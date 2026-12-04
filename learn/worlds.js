// NASA and ESA Data Projects · Learn · compare worlds: what each world is made of, its air, sky, moons and pictures · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Facts for the worlds of the solar system, each with its source (all checked Dec 4, 2026):
//   - LAYERS: Earth (inner core 1,221 km in radius, outer core about 2,300 km thick, mantle about 2,900 km, crust about
//     30 km on land and 5 km under the oceans: NASA, "Earth: Facts"; core radius 3,485 km: NSSDCA Earth Fact Sheet);
//     the Moon (a solid inner core 240 km in radius, a fluid outer core about 90 km thick, a partially molten layer
//     about 150 km thick, a crust about 70 km thick on the near side and 150 km on the far side: NASA, "Moon: Facts");
//     Mercury (a metallic core about 2,074 km in radius, 85 % of the planet's: NASA, "Mercury: Facts"); Mars (core
//     radius 1,830 km, recent results 1,650 to 1,675 km: NSSDCA Mars Fact Sheet). The other worlds' layers have not
//     been measured to a depth, so they are drawn as sketches and marked as such.
//   - AIR: the major gases by volume and the surface pressure, from the NSSDCA Planetary Fact Sheets (Mercury, Venus,
//     Earth, the Moon, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto; the Sun: its photosphere's composition).
//   - SKY: Earth's blue sky; Mars's butterscotch sky by day and blue near the setting Sun (NASA/JPL, Mars Pathfinder
//     and Curiosity, PIA00917); no air, so a black sky by day (Mercury, the Moon); Venus's clouds cover the planet.
//   - MOONS: mean radii and mean distances (semi-major axes) from NASA/JPL Solar System Dynamics, "Planetary Satellite
//     Physical Parameters" and "Planetary Satellite Mean Elements". RINGS: the NSSDCA ring fact sheets (Jupiter,
//     Saturn, Uranus, Neptune), distances from the planet's centre.
//   - PHOTOS: the NASA Image and Video Library (images.nasa.gov), with each picture's own credit.

// [label, outer radius in km (or, for a sketch, a fraction of the radius), colour token]
export const LAYERS = {
  earth: { r: 6371, layers: [['Inner core', 1221, 's1'], ['Outer core', 3485, 's6'], ['Mantle', 6341, 's4'], ['Crust', 6371, 'ink2']],
    note: 'The crust is about 30 km thick on land and 5 km under the oceans, too thin to see at this scale.' },
  moon: { r: 1737.4, layers: [['Inner core', 240, 's1'], ['Outer core (fluid)', 330, 's6'], ['Partly molten layer', 480, 's5'], ['Mantle', 1667, 's4'], ['Crust', 1737.4, 'ink2']],
    note: 'The crust is about 70 km thick on the side facing Earth and 150 km on the far side.' },
  mercury: { r: 2439.7, layers: [['Core (metal)', 2074, 's6'], ['Mantle and crust', 2439.7, 's4']],
    note: 'The core reaches about 85 % of the way to the surface: for its size, the largest of any rocky planet.' },
  mars: { r: 3389.5, layers: [['Core', 1830, 's6'], ['Mantle and crust', 3389.5, 's4']],
    note: 'Core radius 1,830 km in NASA’s fact sheet; recent measurements by the InSight lander suggest 1,650 to 1,675 km.' },
  venus: { sketch: true, layers: [['Core (not yet measured)', 0.5, 's6'], ['Mantle', 0.99, 's4'], ['Crust', 1, 'ink2']],
    note: 'Venus’s layers have not been measured as Earth’s have, from earthquakes, so they are drawn as a sketch.' },
  sun: { sketch: true, layers: [['Core', 0.25, 's1'], ['Radiative zone', 0.7, 's6'], ['Convective zone', 1, 's4']],
    note: 'A sketch: the energy made in the core spreads out as light through the radiative zone, then is carried up by rising gas in the convective zone.' },
  jupiter: { sketch: true, layers: [['Dilute core', 0.4, 's6'], ['Metallic hydrogen', 0.8, 's4'], ['Liquid hydrogen', 0.97, 's2'], ['Gas and clouds', 1, 'ink2']],
    note: 'A sketch: NASA’s Juno found the core is not a sharp ball but spread out (“dilute”). There is no solid surface.' },
  saturn: { sketch: true, layers: [['Core of rock and metal', 0.25, 's6'], ['Metallic hydrogen', 0.55, 's4'], ['Liquid hydrogen', 0.97, 's2'], ['Gas and clouds', 1, 'ink2']],
    note: 'A sketch: the depths of the layers are not known exactly. There is no solid surface.' },
  uranus: { sketch: true, layers: [['Rocky core', 0.2, 's6'], ['Water, methane and ammonia “ices”', 0.75, 's2'], ['Hydrogen, helium and methane gas', 1, 'ink2']],
    note: 'A sketch: most of its mass is a hot, dense fluid of “icy” materials above a small rocky core. There is no solid surface.' },
  neptune: { sketch: true, layers: [['Rocky core', 0.2, 's6'], ['Water, methane and ammonia “ices”', 0.75, 's2'], ['Hydrogen, helium and methane gas', 1, 'ink2']],
    note: 'A sketch: like Uranus, an ice giant. There is no solid surface.' },
  pluto: { sketch: true, layers: [['Rocky core', 0.7, 's6'], ['Water ice', 0.97, 's2'], ['Frozen nitrogen and methane', 1, 'ink2']],
    note: 'A sketch: a rocky core under a thick shell of water ice.' },
};

// the major gases by volume, in % as NASA lists them; bar: surface pressure in bars (null: no surface)
export const AIR = {
  sun: { gases: [['Hydrogen', 90.965], ['Helium', 8.889]], bar: null, what: 'its visible surface' },
  mercury: { none: 'Almost none: a thin “exosphere” of sodium, magnesium, oxygen and other atoms, close to a vacuum.', bar: 5e-15 },
  venus: { gases: [['Carbon dioxide', 96.5], ['Nitrogen', 3.5]], bar: 92 },
  earth: { gases: [['Nitrogen', 78.08], ['Oxygen', 20.95]], bar: 1.014 },
  moon: { none: 'Almost none: a trace of helium, neon, argon and hydrogen, close to a vacuum.', bar: 3e-15 },
  mars: { gases: [['Carbon dioxide', 95.1], ['Nitrogen', 2.59], ['Argon', 1.94]], bar: 0.00636 },
  jupiter: { gases: [['Hydrogen', 89.8], ['Helium', 10.2]], bar: null },
  saturn: { gases: [['Hydrogen', 96.3], ['Helium', 3.25]], bar: null },
  uranus: { gases: [['Hydrogen', 82.5], ['Helium', 15.2], ['Methane', 2.3]], bar: null },
  neptune: { gases: [['Hydrogen', 80.0], ['Helium', 19.0], ['Methane', 1.5]], bar: null },
  pluto: { gases: [['Nitrogen', 99], ['Methane', 0.5]], bar: 0.000013 },
};
export const GAS_COLOUR = { Hydrogen: 's1', Helium: 's6', Nitrogen: 's2', Oxygen: 's3', 'Carbon dioxide': 's4', Methane: 's5', Argon: 'muted' };

export const SKY = {
  mercury: 'Black, even by day: there is no air to scatter the sunlight.',
  venus: 'Overcast, always: thick clouds cover the whole planet and hide the Sun.',
  earth: 'Blue by day: the air scatters blue light more than red.',
  moon: 'Black, even by day: there is no air to scatter the sunlight.',
  mars: 'Butterscotch by day, from the dust in the air; blue around the setting Sun.',
  pluto: 'Almost black: the air is about 1/80,000 as thick as Earth’s.',
};

// moons: [name, mean radius km, mean distance from the planet's centre km]; rings: [name, inner km, outer km]
export const MOONS = {
  earth: { moons: [['The Moon', 1737.4, 384400]] },
  mars: { moons: [['Phobos', 11.08, 9375], ['Deimos', 6.2, 23457]] },
  jupiter: { moons: [['Io', 1821.49, 421800], ['Europa', 1560.8, 671100], ['Ganymede', 2631.2, 1070400], ['Callisto', 2410.3, 1882700]],
    rings: [['Main ring', 123000, 128940]], more: 'the four largest' },
  saturn: { moons: [['Rhea', 763.5, 527200], ['Titan', 2574.76, 1221900], ['Iapetus', 734.3, 3561700]],
    rings: [['Main rings (C, B and A)', 74658, 136780]], more: 'three of the largest' },
  uranus: { moons: [['Miranda', 235.8, 129846], ['Ariel', 578.9, 190929], ['Umbriel', 584.7, 265986], ['Titania', 788.9, 436298], ['Oberon', 761.4, 583511]],
    rings: [['Rings', 41837, 51149]], more: 'the five largest' },
  neptune: { moons: [['Proteus', 208, 117700], ['Triton', 1352.6, 354800]], rings: [['Rings', 41900, 62933]], more: 'the two largest' },
  pluto: { moons: [['Charon', 606, 19600]], more: 'the largest' },
};

// NASA Image and Video Library: [nasa_id, what it shows, credit]
export const PHOTOS = {
  sun: ['PIA26681', 'The Sun on September 10, 2025, from NASA’s Solar Dynamics Observatory', 'NASA/GSFC/Solar Dynamics Observatory'],
  mercury: ['PIA15160', 'Mercury, a global mosaic from NASA’s MESSENGER', 'NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington'],
  venus: ['PIA23791', 'Venus and its clouds, from Mariner 10 in 1974', 'NASA/JPL-Caltech'],
  earth: ['as17-148-22727', 'Earth, from Apollo 17 on its way to the Moon, December 7, 1972', 'NASA'],
  moon: ['GSFC_20171208_Archive_e000868', 'The full Moon', 'NASA Goddard Space Flight Center'],
  mars: ['PIA00407', 'Mars, from the Viking orbiters', 'NASA/JPL/USGS'],
  jupiter: ['PIA02873', 'Jupiter in true colour, from Cassini on December 7, 2000', 'NASA/JPL/University of Arizona'],
  saturn: ['PIA06193', 'Saturn and its rings in natural colour, from Cassini in October 2004', 'NASA/JPL/Space Science Institute'],
  uranus: ['PIA18182', 'Uranus, from Voyager 2 in 1986', 'NASA/JPL-Caltech'],
  neptune: ['PIA01492', 'Neptune and its Great Dark Spot, from Voyager 2 in 1989', 'NASA/JPL'],
  pluto: ['PIA19952', 'Pluto in enhanced colour, from New Horizons on July 14, 2015', 'NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute'],
};
// the files of a picture, as the library lists them (its asset list)
export const photoAssets = (id) => `https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`;
export const photoPage = (id) => `https://images.nasa.gov/details/${encodeURIComponent(id)}`;

// names used in the spacecraft catalogue's timelines, to find the missions that reached each world
// other names a mission may use for an asteroid it visited (DART struck Didymos's moon, Dimorphos)
export const EXTRA_NAMES = { 65803: ['Dimorphos'] };
export const ARRIVE_NAMES = { earth: ['Earth'], sun: ['the Sun', 'Sun'], mercury: ['Mercury'], venus: ['Venus'], moon: ['the Moon', 'Moon', 'lunar'], mars: ['Mars'],
  jupiter: ['Jupiter'], saturn: ['Saturn'], uranus: ['Uranus'], neptune: ['Neptune'], pluto: ['Pluto'] };
