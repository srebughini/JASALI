interface IGasState {
  getTemperature(): number;

  getPressure(): number;
}

interface IGasSpecie {
  /**
   * Update gas state
   */
  updateGasState(gasState: IGasState): this;

  /**
   * Update mole fraction
   */
  updateMoleFraction(moleFraction: number): this;

  /**
   * Mixture molecular weight and density
   */
  getDensity(): number;

  getMolecularWeight(): number;

  getMolarSpecificHeat(): number;

  getMassSpecificHeat(): number;

  getMolarEnthalpy(): number;

  getMassEnthalpy(): number;

  getMolarEntropy(): number;

  getMassEntropy(): number;

  getMolarInternalEnergy(): number;

  getMassInternalEnergy(): number;

  getMolarGibbsFreeEnergy(): number;

  getMassGibbsFreeEnergy(): number;

  getViscosity(): number;

  getArithmeticMeanGasVelocity(): number;

  getMeanFreePath(): number;

  getDiffusion(): number;

  getThermalConductivity(): number;

  getName(): string;

  getGeometry(): number;

  getLJpotential(): number;

  getLJdiameter(): number;

  getDipole(): number;

  getPolar(): number;

  getCollision(): number;
}

export const Fractions: {
  readonly MOLE: "mole";
  readonly MASS: "mass";
};

type CompositionType = (typeof Fractions)[keyof typeof Fractions];

interface IGasMixtureComposition {
  getCompositionType(): string;

  getMassFraction(): number[];

  getMoleFraction(): number[];

  getNumberOfSpecies(): number;

  /**
   * Resets each species' mole fraction to 1 without changing getMoleFraction().
   * This affects species entropy and Gibbs free energy, and can change the
   * corresponding mixture properties after updateGasState().
   */
  getSpecies(): IGasSpecie[];

  getMolecularWeight(): number;
}

interface IGasMixture extends IGasState, IGasMixtureComposition {
  updateGasState(this: this, gasState: IGasState): this;

  getCompositionType(): CompositionType;

  getSpeciesName(): string[];

  getNumberOfElements(): number;

  getElementsCompositionDictionary(): Record<string, Record<string, number>>;

  getElementsSymbolList(): string[];

  getSpeciesToElementsMatrix(): number[][];

  getSpeciesMolecularWeight(): number[];

  getDensity(): number;

  getMolarSpecificHeat(): number;

  getMassSpecificHeat(): number;

  getSpeciesMolarSpecificHeat(): number[];

  getSpeciesMassSpecificHeat(): number[];

  getMolarEnthalpy(): number;

  getMassEnthalpy(): number;

  getSpeciesMolarEnthalpy(): number[];

  getSpeciesMassEnthalpy(): number[];

  getMolarEntropy(): number;

  getMassEntropy(): number;

  getSpeciesMolarEntropy(): number[];

  getSpeciesMassEntropy(): number[];

  getMolarInternalEnergy(): number;

  getMassInternalEnergy(): number;

  getSpeciesMolarInternalEnergy(): number[];

  getSpeciesMassInternalEnergy(): number[];

  getMolarGibbsFreeEnergy(): number;

  getMassGibbsFreeEnergy(): number;

  getSpeciesMolarGibbsFreeEnergy(): number[];

  getSpeciesMassGibbsFreeEnergy(): number[];

  getViscosity(): number;

  getSpeciesViscosity(): number[];

  getBinaryDiffusion(): number[][];

  getMixtureDiffusion(): number[];

  getSpeciesDiffusion(): number[];

  getThermalConductivity(): number;

  getSpeciesThermalConductivity(): number[];

  getSpeciesArithmeticMeanGasVelocity(): number[];

  getSpeciesMeanFreePath(): number[];

  calculateChemicalEquilibriumTP(iter?: number, tol?: number): number[];
}

interface IChemicalElement {
  id: number;
  symbol: string;
  RCow: number;
  RVdW: number;
  maxBonds: number;
  mass: number;
  name: string;
  posX: number;
  posY: number;
  color: string;
  color2: string;
}

interface IMolecule<Name extends string | undefined = string | undefined> {
  getElementsList(): IChemicalElement[];

  getElementsSymbol(): Name extends string ? string[] : "";

  getNumberOfAtoms(): Name extends string ? number[] : 0;

  getFormula(): string;

  getChemicalName(): string;

  getElementCounterDict(): Record<string, number>;

  getNameFromChemicalName(chemicalName: string): string | undefined;

  getAvailableSpecies(): string[];

  getAvailableSpeciesFormula(): string[];

  getAvailableSpeciesChemicalName(): string[];
}

export class AsaliError extends Error {
  constructor(message: string);
}

export function GasState(values: {
  temperature: number;
  pressure: number;
}): IGasState;

export function GasSpecie(values: {
  name: string;
  gasState: IGasState;
}): IGasSpecie;

export function Molecule(): IMolecule<undefined>;

export function Molecule<Name extends string | undefined>(gasSpecieName: Name): IMolecule<Name>;

// Preserve optional species keys without requiring an index signature.
// Remapping with "as K" checks all properties, so number arrays don't qualify.
export function GasMixture<T extends object & { [K in keyof T as K]: number }>(values: {
  gasState: IGasState;
  mixtureComposition: T;
  compositionType: CompositionType;
}): IGasMixture;
