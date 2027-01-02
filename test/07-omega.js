import { CollisionIntegral22 } from "../src/omega.js"
import { RunAssertForFloat } from "./helpers.js"

describe('CollisionIntegral22', function () {
  it('should return the tabulated value at T* = 25 and dipole = 0.75', function () {
    RunAssertForFloat(CollisionIntegral22(25, 0.75), 0.7211, 6);
  });

  it('should interpolate between the rows at T* = 20 and 25', function () {
    RunAssertForFloat(CollisionIntegral22(22.5, 0.75), 0.7333, 6);
  });

  it('should average the four corners at the center of a cell', function () {
    RunAssertForFloat(CollisionIntegral22(27.5, 0.875), 0.711925, 6);
  });
});
