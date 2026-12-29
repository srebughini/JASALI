import { AsaliError, Fractions, GasMixture, GasSpecie, GasState, Molecule } from "jasali"
import type { IGasMixture, IGasMixtureComposition, IGasSpecie, IGasState } from "jasali"
// @ts-expect-error There is no such factory at runtime.
import { GasMixtureComposition } from "jasali"

const gasState: IGasState = GasState({ temperature: 393.15, pressure: 4e5 });
const specie = GasSpecie({ gasState, name: "O2" });
const mole: "mole" = Fractions.MOLE;
const mass: "mass" = Fractions.MASS;
// @ts-expect-error Fractions is frozen.
Fractions.MOLE = "mole";

type Air = { O2: number; N2?: number };
interface AirComposition { O2: number; N2?: number }
const alias: Air = { O2: 1 };
const composition: AirComposition = { O2: 1 };
const record: Record<string, number> = { O2: 1 };
GasMixture({ gasState, mixtureComposition: alias, compositionType: mass });
GasMixture({ gasState, mixtureComposition: composition, compositionType: mole });
const mix = GasMixture({ gasState, mixtureComposition: record, compositionType: "mass" });
// @ts-expect-error A composition type is required.
GasMixture({ gasState, mixtureComposition: record });
// @ts-expect-error Only mole and mass fractions are supported.
GasMixture({ gasState, mixtureComposition: record, compositionType: "volume" });
// @ts-expect-error Fractions must be numbers.
GasMixture({ gasState, mixtureComposition: { O2: "1" }, compositionType: mole });
// @ts-expect-error Fractions must be keyed by species name.
GasMixture({ gasState, mixtureComposition: [1], compositionType: mole });

const updated: IGasSpecie = specie.updateGasState.bind(specie)(gasState);
const adjusted: IGasSpecie = specie.updateMoleFraction.bind(specie)(1);
const refreshed: IGasMixture = mix.updateGasState.bind(mix)(gasState);
declare const tagged: IGasSpecie & { tag: string };
const tag: string = tagged.updateGasState(gasState).updateMoleFraction(1).tag;
const properties: IGasMixtureComposition = mix.updateGasState(gasState);
const kind: "mole" | "mass" = mix.getCompositionType();
const names: string[] = mix.getSpeciesName();
const symbols: string[] = mix.getElementsSymbolList();
const counts: Record<string, Record<string, number>> = mix.getElementsCompositionDictionary();
const matrix: number[][] = mix.getSpeciesToElementsMatrix();
const equilibrium: number[] = mix.calculateChemicalEquilibriumTP(10, 1e-6);
// @ts-expect-error The tolerance must be numeric.
mix.calculateChemicalEquilibriumTP(10, "1e-6");
const scalars: number[] = [
  mix.getTemperature(), mix.getPressure(), mix.getNumberOfSpecies(), mix.getNumberOfElements()
];
const vectors: number[][] = [
  mix.getSpeciesMolecularWeight(), mix.getSpeciesMolarSpecificHeat(), mix.getSpeciesMassSpecificHeat(),
  mix.getSpeciesMolarEnthalpy(), mix.getSpeciesMassEnthalpy(), mix.getSpeciesMolarEntropy(),
  mix.getSpeciesMassEntropy(), mix.getSpeciesMolarInternalEnergy(), mix.getSpeciesMassInternalEnergy(),
  mix.getSpeciesMolarGibbsFreeEnergy(), mix.getSpeciesMassGibbsFreeEnergy(), mix.getSpeciesViscosity(),
  mix.getSpeciesDiffusion(), mix.getSpeciesThermalConductivity(), mix.getSpeciesArithmeticMeanGasVelocity(),
  mix.getSpeciesMeanFreePath()
];

const water = Molecule("H2O");
const elements: string[] = water.getElementsSymbol();
const atoms: number[] = water.getNumberOfAtoms();
const formula: string = water.getFormula();
const chemicalName: string = water.getChemicalName();
const counter: Record<string, number> = water.getElementCounterDict();
const element = water.getElementsList()[0];
const labels: string[] = [element.symbol, element.name, element.color, element.color2];
const values: number[] = [
  element.id, element.RCow, element.RVdW, element.maxBonds, element.mass, element.posX, element.posY
];
const catalog = Molecule();
const empty: "" = catalog.getElementsSymbol();
const zero: 0 = catalog.getNumberOfAtoms();
declare const optionalName: string | undefined;
const possibleAtoms: number[] | 0 = Molecule(optionalName).getNumberOfAtoms();
const lists: string[][] = [
  catalog.getAvailableSpecies(), catalog.getAvailableSpeciesFormula(), catalog.getAvailableSpeciesChemicalName()
];
const name: string | undefined = catalog.getNameFromChemicalName("Water");
// @ts-expect-error A chemical name may be unknown.
const missing: string = catalog.getNameFromChemicalName("unknown");
