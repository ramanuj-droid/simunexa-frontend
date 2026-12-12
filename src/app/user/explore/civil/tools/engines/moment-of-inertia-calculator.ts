
export type SectionShape =
  | "rectangle"
  | "circle"
  | "triangle"
  | "hollow-rectangle"
  | "hollow-circle";

export interface MomentOfInertiaInput {
  shape: SectionShape;
  width?: number;
  height?: number;
  diameter?: number;
  innerWidth?: number;
  innerHeight?: number;
  innerDiameter?: number;
}

export interface MomentOfInertiaResult {
  shape: SectionShape;
  area: number;
  ix: number;
  iy: number;
  polarMoment: number;
  radiusOfGyrationX: number;
  radiusOfGyrationY: number;
  formulaX: string;
  formulaY: string;
  assumption: string;
}

export interface MomentOfInertiaResponse {
  success: boolean;
  result?: MomentOfInertiaResult;
  message?: string;
}

const isPositive = (value: number | undefined): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

export function calculateMomentOfInertia(
  input: MomentOfInertiaInput
): MomentOfInertiaResponse {
  const {
    shape,
    width,
    height,
    diameter,
    innerWidth,
    innerHeight,
    innerDiameter,
  } = input;

  let area = 0;
  let ix = 0;
  let iy = 0;
  let formulaX = "";
  let formulaY = "";
  let assumption = "";

  switch (shape) {
    case "rectangle": {
      if (!isPositive(width) || !isPositive(height)) {
        return {
          success: false,
          message: "Enter a valid rectangle width and height.",
        };
      }

      area = width * height;
      ix = (width * Math.pow(height, 3)) / 12;
      iy = (height * Math.pow(width, 3)) / 12;

      formulaX = "Ix = (b × h³) / 12";
      formulaY = "Iy = (h × b³) / 12";
      assumption = "Solid rectangle with centroidal horizontal and vertical axes.";
      break;
    }

    case "circle": {
      if (!isPositive(diameter)) {
        return {
          success: false,
          message: "Enter a valid circle diameter.",
        };
      }

      area = (Math.PI * Math.pow(diameter, 2)) / 4;
      ix = (Math.PI * Math.pow(diameter, 4)) / 64;
      iy = ix;

      formulaX = "Ix = π × d⁴ / 64";
      formulaY = "Iy = π × d⁴ / 64";
      assumption = "Solid circular section. Ix and Iy are equal.";
      break;
    }

    case "triangle": {
      if (!isPositive(width) || !isPositive(height)) {
        return {
          success: false,
          message: "Enter a valid triangle base and height.",
        };
      }

      area = (width * height) / 2;
      ix = (width * Math.pow(height, 3)) / 36;
      iy = (height * Math.pow(width, 3)) / 48;

      formulaX = "Ix = (b × h³) / 36";
      formulaY = "Iy = (h × b³) / 48";

      assumption =
        "Isosceles triangle with a horizontal base. Iy is calculated about its vertical symmetry axis.";
      break;
    }

    case "hollow-rectangle": {
      if (
        !isPositive(width) ||
        !isPositive(height) ||
        !isPositive(innerWidth) ||
        !isPositive(innerHeight)
      ) {
        return {
          success: false,
          message: "Enter valid outer and inner rectangle dimensions.",
        };
      }

      if (innerWidth >= width || innerHeight >= height) {
        return {
          success: false,
          message: "Inner dimensions must be smaller than outer dimensions.",
        };
      }

      area = width * height - innerWidth * innerHeight;

      ix =
        (width * Math.pow(height, 3) -
          innerWidth * Math.pow(innerHeight, 3)) /
        12;

      iy =
        (height * Math.pow(width, 3) -
          innerHeight * Math.pow(innerWidth, 3)) /
        12;

      formulaX = "Ix = (b × h³ − bi × hi³) / 12";
      formulaY = "Iy = (h × b³ − hi × bi³) / 12";
      assumption =
        "Concentric hollow rectangle. Inner and outer rectangles share the same centroid.";
      break;
    }

    case "hollow-circle": {
      if (!isPositive(diameter) || !isPositive(innerDiameter)) {
        return {
          success: false,
          message: "Enter valid outer and inner diameters.",
        };
      }

      if (innerDiameter >= diameter) {
        return {
          success: false,
          message: "Inner diameter must be smaller than outer diameter.",
        };
      }

      area =
        (Math.PI / 4) *
        (Math.pow(diameter, 2) - Math.pow(innerDiameter, 2));

      ix =
        (Math.PI / 64) *
        (Math.pow(diameter, 4) - Math.pow(innerDiameter, 4));

      iy = ix;

      formulaX = "Ix = π × (D⁴ − d⁴) / 64";
      formulaY = "Iy = π × (D⁴ − d⁴) / 64";
      assumption =
        "Concentric hollow circular section. Inner and outer circles share the same centre.";
      break;
    }

    default:
      return {
        success: false,
        message: "Unsupported cross-section shape.",
      };
  }

  if (
    !Number.isFinite(area) ||
    !Number.isFinite(ix) ||
    !Number.isFinite(iy) ||
    area <= 0 ||
    ix <= 0 ||
    iy <= 0
  ) {
    return {
      success: false,
      message: "Unable to calculate the section. Check the input dimensions.",
    };
  }

  const polarMoment = ix + iy;

  return {
    success: true,
    result: {
      shape,
      area,
      ix,
      iy,
      polarMoment,
      radiusOfGyrationX: Math.sqrt(ix / area),
      radiusOfGyrationY: Math.sqrt(iy / area),
      formulaX,
      formulaY,
      assumption,
    },
  };
}
