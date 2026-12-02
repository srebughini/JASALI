import {
  GasState,
  GasMixture
} from "../src/jasali.js"
import {
  RoundArray,
  RoundFloat,
  RoundMatrix,
  RunAssertForArray,
  RunAssertForFloat,
  RunAssertForMatrix,
  RunAssertForDictionary
} from "./helpers.js"
import * as assert from 'assert'

let state = GasState({
  temperature: 393.15,
  pressure: 4e05
})

let state_new = GasState({
  temperature: 298.15,
  pressure: 101325
})

let testMixture = {
  "H2": 0.1,
  "O2": 0.2,
  "N2": 0.7
}

let mixture = GasMixture({
  gasState: state,
  mixtureComposition: testMixture,
  compositionType: "mole"
})

describe('GasMixture.getCompositionType()', function () {
  it('should return "mole" when the test mixture is used', function () {
    assert.deepEqual(mixture.getCompositionType(), "mole");
  });
});

describe('GasMixture.getMassFraction()', function () {
  let expected = RoundArray([0.007691028712670252, 0.24416501931761103, 0.7481439519697187])
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getMassFraction(), expected);
  });
});

describe('GasMixture.getMoleFraction()', function () {
  let expected = RoundArray([0.1, 0.2, 0.7])
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getMoleFraction(), expected);
  });
});

describe('GasMixture.getNumberOfSpecies()', function () {
  let expected = 3
  it('should return ' + expected + ' when the test mixture is used', function () {
    assert.deepEqual(mixture.getNumberOfSpecies(), expected);
  });
});

describe('GasMixture.getMolecularWeight()', function () {
  let expected = RoundFloat(26.210798)
  it('should return ' + expected + ' when the specie is hydrogen', function () {
    RunAssertForFloat(mixture.getMolecularWeight(), expected);
  });
});

describe('GasMixture.getSpeciesName()', function () {
  let expected = ["H2", "O2", "N2"]
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getSpeciesName(), expected);
  });
});

describe('GasMixture.getElementsCompositionDictionary()', function () {
  let expected = {
    "H2": {
      "H": 2
    },
    "O2": {
      "O": 2
    },
    "N2": {
      "N": 2
    }
  }
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForDictionary(mixture.getElementsCompositionDictionary(), expected);
  });
});

describe('GasMixture.getNumberOfElements()', function () {
  let expected = 3
  it('should return ' + expected + ' when the test mixture is used', function () {
    assert.deepEqual(mixture.getNumberOfSpecies(), expected);
  });
});

describe('GasMixture.getElementsSymbolList()', function () {
  let expected = ["H", "O", "N"]
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getElementsSymbolList(), expected);
  });
});

describe('GasMixture.getSpeciesToElementsMatrix()', function () {
  let expected = [
    [2, 0, 0],
    [0, 2, 0],
    [0, 0, 2]
  ]
  it('should return ' + expected + ' when the test mixture is used', function () {
    assert.deepEqual(mixture.getSpeciesToElementsMatrix(), expected);
  });
});

describe('GasMixture.getMassFraction()', function () {
  let expected = RoundArray([0.007691028712670252, 0.24416501931761103, 0.7481439519697187])
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getMassFraction(), expected);
  });
});

describe('GasMixture.getMoleFraction()', function () {
  let expected = RoundArray([0.1, 0.2, 0.7])
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getMoleFraction(), expected);
  });
});

describe('GasMixture.getMolecularWeight()', function () {
  let expected = RoundFloat(26.210798)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMolecularWeight(), expected);
  });
});

describe('GasMixture.getDensity()', function () {
  let expected = RoundFloat(3.207538918753929)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getDensity(), expected);
  });
});

describe('GasMixture.getMolarSpecificHeat()', function () {
  let expected = RoundFloat(29393.761533347457)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMolarSpecificHeat(), expected);
  });
});

describe('GasMixture.getMassSpecificHeat()', function () {
  let expected = RoundFloat(1121.4371089864358)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMassSpecificHeat(), expected);
  });
});

describe('GasMixture.getMolarEnthalpy()', function () {
  let expected = RoundFloat(2784533.9583383026)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMolarEnthalpy(), expected);
  });
});

describe('GasMixture.getMassEnthalpy()', function () {
  let expected = RoundFloat(106236.13818771573)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMassEnthalpy(), expected);
  });
});

describe('GasMixture.getMolarEntropy()', function () {
  let expected = RoundFloat(191356.5275571021)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMolarEntropy(), expected);
  });
});

describe('GasMixture.getMassEntropy()', function () {
  let expected = RoundFloat(7300.675376503305)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMassEntropy(), expected);
  });
});

describe('GasMixture.getMolarGibbsFreeEnergy()', function () {
  let expected = RoundFloat(-72447284.85073638)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMolarGibbsFreeEnergy(), expected);
  });
});

describe('GasMixture.getMassGibbsFreeEnergy()', function () {
  let expected = RoundFloat(-2764024.3860845584)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMassGibbsFreeEnergy(), expected);
  });
});

describe('GasMixture.getMolarInternalEnergy()', function () {
  let expected = RoundFloat(-484115.14166169707)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMolarInternalEnergy(), expected);
  });
});

describe('GasMixture.getMassInternalEnergy()', function () {
  let expected = RoundFloat(-18470.06495802595)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getMassInternalEnergy(), expected);
  });
});

describe('GasMixture.getViscosity()', function () {
  let numberOfSignificants = 8
  let expected = RoundFloat(0.000022710191868890118, numberOfSignificants)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getViscosity(), expected, numberOfSignificants);
  });
});

describe('GasMixture.getMixtureDiffusion()', function () {
  let numberOfSignificants = 8
  let expected = RoundArray([0.000034673450119418794, 0.000008829670412225227, 0.000009404100254623969], numberOfSignificants)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(mixture.getMixtureDiffusion(), expected, numberOfSignificants);
  });
  let testMixturePure = {
    "H2":1.0
  }
  let mixturePure = GasMixture({
    gasState: state,
    mixtureComposition: testMixturePure,
    compositionType: "mole"
  });
  let expectedPure = [mixturePure.getBinaryDiffusion()[0][0]];
  it('should return ' + expectedPure + ' when the test mixture is used', function () {
    RunAssertForArray(mixturePure.getMixtureDiffusion(), expectedPure, numberOfSignificants);
  });

});

describe('GasMixture.getBinaryDiffusion()', function () {
  let numberOfSignificants = 8
  let expected = RoundMatrix([
    [
      0.00005806966679370405,
      0.0000323846344785999,
      0.00003119022489297956
    ],
    [
      0.0000323846344785999,
      0.000008489779431583746,
      0.000008483425680119624
    ],
    [
      0.00003119022489297956,
      0.000008483425680119624,
      0.000008468795744001358
    ]
  ], numberOfSignificants)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForMatrix(mixture.getBinaryDiffusion(), expected, numberOfSignificants);
  });
});

describe('GasMixture.getThermalConductivity()', function () {
  let numberOfSignificants = 5
  let expected = RoundFloat(0.043812946989620155, numberOfSignificants)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForFloat(mixture.getThermalConductivity(), expected, numberOfSignificants);
  });
});

describe('GasMixture.updateGasState()', function () {
  let numberOfSignificants = 3
  let expected = RoundArray([298.15, 101325], numberOfSignificants)
  it('should return ' + expected + ' when the test mixture is used', function () {
    mixture.updateGasState(state_new);
    RunAssertForArray([mixture.getTemperature(), mixture.getPressure()], expected, numberOfSignificants);
    mixture.updateGasState(state);
  });
});


describe('GasMixture.calculateChemicalEquilibriumTP()', function () {
  let numberOfSignificants = 4
  let s = GasState({
    temperature: 3000,
    pressure: 4e05
  })

  let m = GasMixture({
    mixtureComposition: {
      "CO": 0.1,
      "CO2": 0.2,
      "O2": 0.7
    },
    gasState: s,
    compositionType: "mole"
  })

  let expected = RoundArray([0.0511194, 0.25659853, 0.6922820184], numberOfSignificants)
  it('should return ' + expected + ' when the test mixture is used', function () {
    RunAssertForArray(m.calculateChemicalEquilibriumTP(), expected, numberOfSignificants);
  });
});

describe('GasMixture.updateGasState() refreshes temperature-dependent properties', function () {
  const composition = { "H2": 0.1, "O2": 0.2, "N2": 0.7 };
  const properties = [
    "getViscosity",
    "getThermalConductivity",
    "getMolarSpecificHeat",
    "getMassSpecificHeat",
    "getMolarEnthalpy",
    "getMassEnthalpy",
    "getMolarEntropy",
    "getMassEntropy",
    "getMolarInternalEnergy",
    "getMolarGibbsFreeEnergy"
  ];

  for (const property of properties) {
    it('should recompute ' + property + ' after changing the gas state', function () {
      const fresh = GasMixture({
        gasState: GasState({ temperature: 1000, pressure: 1e5 }),
        mixtureComposition: composition,
        compositionType: "mole"
      });
      const updated = GasMixture({
        gasState: GasState({ temperature: 393.15, pressure: 4e5 }),
        mixtureComposition: composition,
        compositionType: "mole"
      });
      updated.updateGasState(GasState({ temperature: 1000, pressure: 1e5 }));
      const expected = fresh[property]();
      const actual = updated[property]();
      const relativeError = Math.abs(actual - expected) / (Math.abs(expected) || 1);
      assert.ok(relativeError < 1e-9, property + ': expected ' + expected + ', got ' + actual);
    });
  }
});

describe('GasMixture with mass fractions', function () {
  const makeState = () => GasState({ temperature: 393.15, pressure: 4e5 });
  const mass = (composition) => GasMixture({
    gasState: makeState(),
    mixtureComposition: composition,
    compositionType: "mass"
  });
  const close = (a, b, tolerance) => {
    const relativeError = Math.abs(a - b) / (Math.abs(b) || 1);
    assert.ok(relativeError < tolerance, 'expected ' + b + ', got ' + a);
  };

  it('matches the equivalent mole fractions', function () {
    const mixture = mass({ H2: 0.007691028712670252, O2: 0.24416501931761103, N2: 0.7481439519697187 });
    [0.1, 0.2, 0.7].forEach((expected, i) => close(mixture.getMoleFraction()[i], expected, 1e-12));
    RunAssertForFloat(mixture.getMolecularWeight(), 26.210798, 6);
  });

  it('normalizes mass fractions that do not sum to 1', function () {
    const mixture = mass({ H2: 0.1, O2: 0.2, N2: 0.2 });
    [0.2, 0.4, 0.4].forEach((expected, i) => close(mixture.getMassFraction()[i], expected, 1e-10));
    [0.7874516353450843, 0.0992167207932453, 0.11333164386167018].forEach((expected, i) => close(mixture.getMoleFraction()[i], expected, 1e-10));
    close(mixture.getMolecularWeight(), 7.937040013297244, 1e-10);
    close(mixture.getMassFraction().reduce((a, b) => a + b, 0), 1, 1e-10);
  });

  it('gives the same properties for scaled mass fractions and the matching mole fractions', function () {
    const a = mass({ H2: 0.1, O2: 0.2, N2: 0.2 });
    const b = mass({ H2: 0.2, O2: 0.4, N2: 0.4 });
    const c = GasMixture({
      gasState: makeState(),
      mixtureComposition: { H2: 0.7874516353450843, O2: 0.0992167207932453, N2: 0.11333164386167018 },
      compositionType: "mole"
    });
    ["getViscosity", "getThermalConductivity", "getDensity", "getMolecularWeight", "getMixtureDiffusion"].forEach((property) => {
      if (typeof a[property] !== "function") return;
      const reference = a[property]();
      if (Array.isArray(reference)) {
        reference.forEach((value, i) => {
          close(b[property]()[i], value, 1e-12);
          close(c[property]()[i], value, 1e-12);
        });
      } else {
        close(b[property](), reference, 1e-12);
        close(c[property](), reference, 1e-12);
      }
    });
  });

  it('accepts a zero for one species', function () {
    const mixture = mass({ H2: 0, O2: 0.5, N2: 0.5 });
    close(mixture.getMassFraction().reduce((a, b) => a + b, 0), 1, 1e-12);
  });

  const invalidFinite = "Mass fractions must be finite, non-negative numbers";
  [
    ["a negative value", { H2: -0.1, O2: 0.5, N2: 0.6 }, invalidFinite],
    ["NaN", { H2: NaN, O2: 0.5, N2: 0.5 }, invalidFinite],
    ["Infinity", { H2: Infinity, O2: 0.5, N2: 0.5 }, invalidFinite],
    ["a non-number value", { H2: "0.1", O2: 0.5, N2: 0.5 }, invalidFinite],
    ["an all-zero composition", { H2: 0, O2: 0, N2: 0 }, "Sum of mass fractions must be greater than zero"]
  ].forEach(([name, composition, message]) => {
    it('rejects ' + name + ' with an AsaliError', function () {
      assert.throws(() => mass(composition), (error) => error.name === "AsaliError" && error.message === message);
    });
  });
});
