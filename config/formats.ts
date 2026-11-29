// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts
/*
If you want to add custom formats, create a file in this folder named: "custom-formats.ts"

Paste the following code into the file and add your desired formats and their sections between the brackets:
--------------------------------------------------------------------------------
// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts

export const Formats: FormatList = [
];
--------------------------------------------------------------------------------

If you specify a section that already exists, your format will be added to the bottom of that section.
New sections will be added to the bottom of the specified column.
The column value will be ignored for repeat sections.
*/

export const Formats: import('../sim/dex-formats').FormatList = [

	// Añil
	///////////////////////////////////////////////////////////////////

	{
		section: "Formato oficial",
	},
	{
		name: "Torneo",
		section: "Formato oficial",
		mod: 'gen9',
		ruleset: ['Team Preview', 'Terastal Clause', 'HP Percentage Mod', 'Cancel Mod', 'Sleep Clause Mod', 'Adjust Level Down = 50', 'Force Open Team Sheets'],
		onValidateTeam(team) {
			// Esto aprueba el equipo entero ignorando legalidad, movimientos, habilidades u objetos
			return [];
		},
	},
	{
		name: "Torneo dobles",
		section: "Formato oficial",
		mod: 'gen9',
		gameType: 'doubles',
		ruleset: ['Team Preview', 'Terastal Clause', 'HP Percentage Mod', 'Cancel Mod', 'Sleep Clause Mod', 'Adjust Level Down = 50', 'Picked Team Size = 4', 'VGC Timer', 'Force Open Team Sheets'],
		onValidateTeam(team) {
			const restrictedTags = new Set([
				'Restricted Legendary',
				'Sub-Legendary',
				'Mythical',
				'Paradox',
			]);
			const pseudoLegendaries = new Set([
				'dragonite', 'tyranitar', 'salamence', 'metagross', 'garchomp',
				'hydreigon', 'goodra', 'kommoo', 'dragapult', 'baxcalibur', 'archaludon',
			]);

			let cuentaLegendarios = 0;
			const nombresLegendarios: string[] = [];
			let cuentaMasDe600 = 0;
			const nombresMasDe600: string[] = [];
			const nombresItems: string[] = [];

			for (const set of team) {
				const species = this.dex.species.get(set.species);
				const baseSpecies = this.dex.species.get(species.baseSpecies);
				const item = this.dex.items.get(set.item);

				const hasLegendaryTag =
					species.tags.some(tag => restrictedTags.has(tag)) ||
					baseSpecies.tags.some(tag => restrictedTags.has(tag));

				const isPseudo =
					pseudoLegendaries.has(species.id) ||
					pseudoLegendaries.has(baseSpecies.id);

				const statCount = species.bst;

				nombresItems.push(item.name);

				if (hasLegendaryTag || isPseudo) {
					cuentaLegendarios++;
					nombresLegendarios.push(species.name);
				}

				if (statCount > 600) {
					cuentaMasDe600++;
					nombresMasDe600.push(species.name);
				}
			}

			const arrayProblemas: string[] = [];

			if (cuentaLegendarios > 3) {
				arrayProblemas.push(
					`Solo puedes llevar 3 legendarios o pseudos en el equipo.`,
					`(Ahora mismo llevas ${cuentaLegendarios}: ${nombresLegendarios.join(', ')})`,
				);
			}
			if (cuentaMasDe600 > 1) {
				arrayProblemas.push(
					`No se pueden llevar bichos con mas de 600 de estadistica.`,
					`(Ahora mismo llevas estos: ${nombresMasDe600.join(', ')})`
				);
			}
			// si hay items duplicados
			if (new Set(nombresItems).size !== nombresItems.length) {
				arrayProblemas.push(
					`Tienes items duplicados, estos: ${[...new Set(nombresItems.filter((item, i) => nombresItems.indexOf(item) !== i))]}`
				);
			}
			return arrayProblemas;
		},
	},
	{
		section: "S/V Singles",
	},
	{
		name: "[Gen 9] Random Battle",
		desc: `Randomized teams of Pok&eacute;mon with sets that are generated to be competitively viable.`,
		mod: 'gen9',
		team: 'random',
		bestOfDefault: true,
		ruleset: ['PotD', 'Obtainable', 'Species Clause', 'HP Percentage Mod', 'Cancel Mod', 'Sleep Clause Mod', 'Illusion Level Mod'],
	},
];
