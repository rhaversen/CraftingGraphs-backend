export interface SeedItem {
	name: string
	attributes?: Record<string, string | string[]>
}

export interface SeedBench {
	name: string
	inputs?: { category?: string | null; required?: boolean }[]
}

export interface SeedRecipeSlot {
	item: string
	count: number
}

export interface SeedRecipe {
	bench: string
	inputs: SeedRecipeSlot[]
	outputs: SeedRecipeSlot[]
}

export interface SeedData {
	game: { name: string; link: string; attributeKeys?: string[] }
	items: SeedItem[]
	benches: SeedBench[]
	recipes: SeedRecipe[]
}

export const noMansSkySeed: SeedData = {
	game: {
		name: 'No Man\'s Sky',
		link: 'https://nomanssky.fandom.com/wiki/Resource',
		attributeKeys: ['value']
	},
	items: [
		// Fuel
		{ name: 'Carbon', attributes: { value: '12' } },
		{ name: 'Condensed Carbon', attributes: { value: '24' } },
		{ name: 'Oxygen', attributes: { value: '34' } },
		{ name: 'Hexite', attributes: { value: '654' } },
		// High Energy
		{ name: 'Di-hydrogen', attributes: { value: '34' } },
		{ name: 'Deuterium', attributes: { value: '34' } },
		{ name: 'Tritium', attributes: { value: '6' } },
		// Metallic / Earth
		{ name: 'Ferrite Dust', attributes: { value: '14' } },
		{ name: 'Pure Ferrite', attributes: { value: '28' } },
		{ name: 'Magnetised Ferrite', attributes: { value: '82' } },
		{ name: 'Silicate Powder', attributes: { value: '2' } },
		// Catalytic
		{ name: 'Sodium', attributes: { value: '41' } },
		{ name: 'Sodium Nitrate', attributes: { value: '82' } },
		// Subterranean
		{ name: 'Cobalt', attributes: { value: '76' } },
		{ name: 'Ionised Cobalt', attributes: { value: '162' } },
		// Aquatic
		{ name: 'Salt', attributes: { value: '101' } },
		{ name: 'Chlorine', attributes: { value: '205' } },
		{ name: 'Cyto-Phosphate', attributes: { value: '201' } },
		// Stellar
		{ name: 'Copper', attributes: { value: '41' } },
		{ name: 'Cadmium', attributes: { value: '83' } },
		{ name: 'Emeril', attributes: { value: '114' } },
		{ name: 'Indium', attributes: { value: '132' } },
		{ name: 'Quartzite', attributes: { value: '132' } },
		{ name: 'Chromatic Metal', attributes: { value: '88' } },
		// Activated Stellar
		{ name: 'Activated Copper', attributes: { value: '75' } },
		{ name: 'Activated Cadmium', attributes: { value: '111' } },
		{ name: 'Activated Emeril', attributes: { value: '134' } },
		{ name: 'Activated Indium', attributes: { value: '165' } },
		{ name: 'Activated Quartzite', attributes: { value: '165' } },
		// Localised
		{ name: 'Paraffinium', attributes: { value: '62' } },
		{ name: 'Pyrite', attributes: { value: '62' } },
		{ name: 'Ammonia', attributes: { value: '62' } },
		{ name: 'Uranium', attributes: { value: '62' } },
		{ name: 'Dioxite', attributes: { value: '62' } },
		{ name: 'Phosphorus', attributes: { value: '62' } },
		{ name: 'Basalt', attributes: { value: '62' } },
		{ name: 'Crystallised Helium', attributes: { value: '62' } },
		{ name: 'Lithium', attributes: { value: '62' } },
		{ name: 'Tainted Metal', attributes: { value: '380' } },
		// Harvested
		{ name: 'Mordite', attributes: { value: '40' } },
		// Anomalous
		{ name: 'Pugneum', attributes: { value: '138' } },
		// Asteroid
		{ name: 'Silver', attributes: { value: '186' } },
		{ name: 'Gold', attributes: { value: '353' } },
		{ name: 'Platinum', attributes: { value: '505' } },
		// Gas
		{ name: 'Sulphurine', attributes: { value: '20' } },
		{ name: 'Radon', attributes: { value: '20' } },
		{ name: 'Nitrogen', attributes: { value: '20' } },
		{ name: 'Methane', attributes: { value: '20' } },
		// Agricultural
		{ name: 'Fungal Mould', attributes: { value: '16' } },
		{ name: 'Frost Crystal', attributes: { value: '12' } },
		{ name: 'Gamma Root', attributes: { value: '16' } },
		{ name: 'Cactus Flesh', attributes: { value: '28' } },
		{ name: 'Solanium', attributes: { value: '70' } },
		{ name: 'Star Bulb', attributes: { value: '32' } },
		{ name: 'Marrow Bulb', attributes: { value: '41' } },
		{ name: 'Kelp Sac', attributes: { value: '41' } },
		{ name: 'Faecium', attributes: { value: '30' } },
		// Junk
		{ name: 'Residual Goop', attributes: { value: '20' } },
		{ name: 'Runaway Mould', attributes: { value: '20' } },
		{ name: 'Rusted Metal', attributes: { value: '20' } },
		{ name: 'Living Slime', attributes: { value: '20' } },
		{ name: 'Viscous Fluids', attributes: { value: '20' } },
		// Special
		{ name: 'Somnal Dust', attributes: { value: '1616' } },
		{ name: 'Ancestral Memories', attributes: { value: '1616' } },
		{ name: 'Liquid Sun', attributes: { value: '16' } },
		{ name: 'Nanite Cluster', attributes: { value: '138' } },
		{ name: 'Atlantideum', attributes: { value: '138' } },
		{ name: 'Cursed Dust', attributes: { value: '959' } },
		// Products used in recipes
		{ name: 'Di-hydrogen Jelly', attributes: { value: '50' } },
		{ name: 'Metal Plating', attributes: { value: '500' } },
		{ name: 'Antimatter', attributes: { value: '5500000' } },
		{ name: 'Antimatter Housing', attributes: { value: '35000' } },
		{ name: 'Warp Cell', attributes: { value: '4700000' } },
		{ name: 'Life Support Gel', attributes: { value: '10000' } },
		{ name: 'Starship Launch Fuel', attributes: { value: '467' } },
		{ name: 'Geodesite', attributes: { value: '12000' } },
		{ name: 'Iridesite', attributes: { value: '15000' } },
		{ name: 'Magnetic Resonator', attributes: { value: '20000' } },
		{ name: 'Thermal Inducer', attributes: { value: '12000' } },
		{ name: 'Hot Ice', attributes: { value: '10000' } },
		{ name: 'Fusion Accelerant', attributes: { value: '15000' } },
		{ name: 'Poly Fibre', attributes: { value: '600' } },
		{ name: 'Living Pearl', attributes: { value: '10000' } },
		{ name: 'Glass', attributes: { value: '200' } },
		{ name: 'Grantine', attributes: { value: '800' } },
		{ name: 'Ferrite Dust', attributes: { value: '14' } }
	],
	benches: [
		{ name: 'Portable Refiner', inputs: [{ required: true }] },
		{ name: 'Medium Refiner', inputs: [{ required: true }, { required: true }] },
		{ name: 'Large Refiner', inputs: [{ required: true }, { required: true }, { required: true }] },
		{ name: 'Personal Refiner', inputs: [{ required: true }] },
		{ name: 'Personal Refiner Mk 2', inputs: [{ required: true }] },
		{ name: 'Crafting Table', inputs: [{ required: true }, { required: true }] }
	],
	recipes: [
		// --- Portable Refiner (1-input recipes) ---
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Carbon', count: 2 }],
			outputs: [{ item: 'Condensed Carbon', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Sodium', count: 2 }],
			outputs: [{ item: 'Sodium Nitrate', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Cobalt', count: 2 }],
			outputs: [{ item: 'Ionised Cobalt', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Salt', count: 2 }],
			outputs: [{ item: 'Chlorine', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Ferrite Dust', count: 1 }],
			outputs: [{ item: 'Pure Ferrite', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Pure Ferrite', count: 2 }],
			outputs: [{ item: 'Magnetised Ferrite', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Rusted Metal', count: 1 }],
			outputs: [{ item: 'Ferrite Dust', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Di-hydrogen', count: 30 }],
			outputs: [{ item: 'Di-hydrogen Jelly', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Copper', count: 2 }],
			outputs: [{ item: 'Chromatic Metal', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Cadmium', count: 2 }],
			outputs: [{ item: 'Chromatic Metal', count: 4 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Emeril', count: 2 }],
			outputs: [{ item: 'Chromatic Metal', count: 6 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Indium', count: 2 }],
			outputs: [{ item: 'Chromatic Metal', count: 10 }]
		},
		// --- Medium Refiner (2-input recipes) ---
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Silver', count: 1 }, { item: 'Gold', count: 1 }],
			outputs: [{ item: 'Platinum', count: 1 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 2 }, { item: 'Carbon', count: 2 }],
			outputs: [{ item: 'Condensed Carbon', count: 5 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Sodium', count: 1 }],
			outputs: [{ item: 'Sodium Nitrate', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Cobalt', count: 1 }],
			outputs: [{ item: 'Ionised Cobalt', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Salt', count: 1 }],
			outputs: [{ item: 'Chlorine', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 2 }, { item: 'Chlorine', count: 1 }],
			outputs: [{ item: 'Chlorine', count: 5 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Sodium Nitrate', count: 1 }],
			outputs: [{ item: 'Sodium Nitrate', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Ionised Cobalt', count: 1 }],
			outputs: [{ item: 'Ionised Cobalt', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Copper', count: 1 }],
			outputs: [{ item: 'Copper', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Cadmium', count: 1 }],
			outputs: [{ item: 'Cadmium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Emeril', count: 1 }],
			outputs: [{ item: 'Emeril', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Indium', count: 1 }],
			outputs: [{ item: 'Indium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Ferrite Dust', count: 1 }, { item: 'Pure Ferrite', count: 1 }],
			outputs: [{ item: 'Magnetised Ferrite', count: 1 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Pure Ferrite', count: 40 }, { item: 'Oxygen', count: 20 }],
			outputs: [{ item: 'Metal Plating', count: 1 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chlorine', count: 50 }, { item: 'Oxygen', count: 50 }],
			outputs: [{ item: 'Chlorine', count: 150 }]
		},
		// --- Large Refiner (3-input recipes) ---
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Fungal Mould', count: 1 }, { item: 'Kelp Sac', count: 1 }, { item: 'Condensed Carbon', count: 1 }],
			outputs: [{ item: 'Oxygen', count: 10 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Sodium Nitrate', count: 1 }, { item: 'Cobalt', count: 1 }, { item: 'Oxygen', count: 1 }],
			outputs: [{ item: 'Ionised Cobalt', count: 6 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Gold', count: 1 }, { item: 'Silver', count: 1 }, { item: 'Platinum', count: 1 }],
			outputs: [{ item: 'Geodesite', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Magnetised Ferrite', count: 1 }, { item: 'Gold', count: 1 }, { item: 'Platinum', count: 1 }],
			outputs: [{ item: 'Iridesite', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Ferrite Dust', count: 50 }, { item: 'Cobalt', count: 25 }],
			outputs: [{ item: 'Magnetic Resonator', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Frost Crystal', count: 1 }, { item: 'Dioxite', count: 1 }, { item: 'Salt', count: 1 }],
			outputs: [{ item: 'Hot Ice', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Solanium', count: 1 }, { item: 'Phosphorus', count: 1 }, { item: 'Uranium', count: 1 }],
			outputs: [{ item: 'Fusion Accelerant', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Cactus Flesh', count: 1 }, { item: 'Star Bulb', count: 1 }, { item: 'Pyrite', count: 1 }],
			outputs: [{ item: 'Poly Fibre', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Salt', count: 1 }, { item: 'Pure Ferrite', count: 1 }, { item: 'Frost Crystal', count: 1 }],
			outputs: [{ item: 'Glass', count: 1 }]
		},
		{
			bench: 'Large Refiner',
			inputs: [{ item: 'Glass', count: 1 }, { item: 'Grantine', count: 1 }, { item: 'Ferrite Dust', count: 1 }],
			outputs: [{ item: 'Living Pearl', count: 1 }]
		},
		// --- Crafting Table (product crafting) ---
		{
			bench: 'Crafting Table',
			inputs: [{ item: 'Di-hydrogen', count: 30 }],
			outputs: [{ item: 'Di-hydrogen Jelly', count: 1 }]
		},
		{
			bench: 'Crafting Table',
			inputs: [{ item: 'Metal Plating', count: 1 }, { item: 'Di-hydrogen Jelly', count: 1 }],
			outputs: [{ item: 'Life Support Gel', count: 1 }]
		},
		{
			bench: 'Crafting Table',
			inputs: [{ item: 'Di-hydrogen', count: 20 }, { item: 'Metal Plating', count: 1 }],
			outputs: [{ item: 'Starship Launch Fuel', count: 1 }]
		},
		{
			bench: 'Crafting Table',
			inputs: [{ item: 'Di-hydrogen', count: 25 }],
			outputs: [{ item: 'Di-hydrogen Jelly', count: 1 }]
		},
		{
			bench: 'Crafting Table',
			inputs: [{ item: 'Antimatter Housing', count: 1 }, { item: 'Antimatter', count: 1 }],
			outputs: [{ item: 'Warp Cell', count: 1 }]
		},
		{
			bench: 'Crafting Table',
			inputs: [{ item: 'Oxygen', count: 20 }, { item: 'Metal Plating', count: 1 }],
			outputs: [{ item: 'Antimatter Housing', count: 1 }]
		},
		// --- Junk refining (Portable Refiner) ---
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Residual Goop', count: 1 }],
			outputs: [{ item: 'Runaway Mould', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Runaway Mould', count: 1 }],
			outputs: [{ item: 'Living Slime', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Living Slime', count: 1 }],
			outputs: [{ item: 'Viscous Fluids', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Viscous Fluids', count: 1 }],
			outputs: [{ item: 'Residual Goop', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Rusted Metal', count: 2 }],
			outputs: [{ item: 'Ferrite Dust', count: 1 }]
		},
		// --- Gas extraction (Portable Refiner) ---
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Sulphurine', count: 1 }, { item: 'Carbon', count: 1 }],
			outputs: [{ item: 'Condensed Carbon', count: 1 }]
		},
		// --- Multiplication recipes (Medium Refiner) ---
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Sulphurine', count: 1 }],
			outputs: [{ item: 'Sulphurine', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Radon', count: 1 }],
			outputs: [{ item: 'Radon', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Nitrogen', count: 1 }],
			outputs: [{ item: 'Nitrogen', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Methane', count: 1 }],
			outputs: [{ item: 'Methane', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Mordite', count: 1 }],
			outputs: [{ item: 'Mordite', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Faecium', count: 1 }],
			outputs: [{ item: 'Faecium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Fungal Mould', count: 1 }],
			outputs: [{ item: 'Fungal Mould', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Frost Crystal', count: 1 }],
			outputs: [{ item: 'Frost Crystal', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Gamma Root', count: 1 }],
			outputs: [{ item: 'Gamma Root', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Cactus Flesh', count: 1 }],
			outputs: [{ item: 'Cactus Flesh', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Solanium', count: 1 }],
			outputs: [{ item: 'Solanium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Star Bulb', count: 1 }],
			outputs: [{ item: 'Star Bulb', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Kelp Sac', count: 1 }],
			outputs: [{ item: 'Kelp Sac', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Marrow Bulb', count: 1 }],
			outputs: [{ item: 'Marrow Bulb', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Paraffinium', count: 1 }],
			outputs: [{ item: 'Paraffinium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Pyrite', count: 1 }],
			outputs: [{ item: 'Pyrite', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Ammonia', count: 1 }],
			outputs: [{ item: 'Ammonia', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Uranium', count: 1 }],
			outputs: [{ item: 'Uranium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Dioxite', count: 1 }],
			outputs: [{ item: 'Dioxite', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Phosphorus', count: 1 }],
			outputs: [{ item: 'Phosphorus', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Basalt', count: 1 }],
			outputs: [{ item: 'Basalt', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Silver', count: 1 }],
			outputs: [{ item: 'Silver', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Gold', count: 1 }],
			outputs: [{ item: 'Gold', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Platinum', count: 1 }],
			outputs: [{ item: 'Platinum', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Oxygen', count: 1 }, { item: 'Tritium', count: 1 }],
			outputs: [{ item: 'Tritium', count: 2 }]
		},
		// --- Activated stellar refining (Medium Refiner) ---
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Activated Copper', count: 1 }],
			outputs: [{ item: 'Activated Copper', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Activated Cadmium', count: 1 }],
			outputs: [{ item: 'Activated Cadmium', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Activated Emeril', count: 1 }],
			outputs: [{ item: 'Activated Emeril', count: 2 }]
		},
		{
			bench: 'Medium Refiner',
			inputs: [{ item: 'Chromatic Metal', count: 1 }, { item: 'Activated Indium', count: 1 }],
			outputs: [{ item: 'Activated Indium', count: 2 }]
		},
		// --- Nanite refining (Portable Refiner) ---
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Runaway Mould', count: 5 }],
			outputs: [{ item: 'Nanite Cluster', count: 1 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Pugneum', count: 5 }],
			outputs: [{ item: 'Nanite Cluster', count: 2 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Tainted Metal', count: 1 }],
			outputs: [{ item: 'Nanite Cluster', count: 2 }]
		},
		// --- Deconstructing products back to elements (Portable Refiner) ---
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Geodesite', count: 1 }],
			outputs: [{ item: 'Platinum', count: 250 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Iridesite', count: 1 }],
			outputs: [{ item: 'Platinum', count: 250 }]
		},
		{
			bench: 'Portable Refiner',
			inputs: [{ item: 'Magnetic Resonator', count: 1 }],
			outputs: [{ item: 'Ferrite Dust', count: 150 }]
		}
	]
}
