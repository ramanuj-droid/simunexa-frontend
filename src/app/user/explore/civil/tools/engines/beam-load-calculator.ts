
export interface BeamLoadInput {
  span: number;
  pointLoad: number;
  pointLoadPosition: number;
  udl: number;
}

export interface BeamLoadResult {
  leftReaction: number;
  rightReaction: number;
  totalLoad: number;
  maximumShear: number;
  maximumShearPosition: number;
  maximumMoment: number;
  maximumMomentPosition: number;
  pointLoadMoment: number;
}

export interface BeamCalculationResponse {
  success: boolean;
  error?: string;
  result?: BeamLoadResult;
}

const EPSILON = 1e-9;

const round = (value: number): number =>
  Math.round(value * 10000) / 10000;

export const calculateBeamLoads = (
  input: BeamLoadInput
): BeamCalculationResponse => {
  const { span, pointLoad, pointLoadPosition, udl } = input;

  // Input validation
  if (
    !Number.isFinite(span) ||
    !Number.isFinite(pointLoad) ||
    !Number.isFinite(pointLoadPosition) ||
    !Number.isFinite(udl)
  ) {
    return {
      success: false,
      error: "Please enter valid numerical values.",
    };
  }

  if (span <= 0) {
    return {
      success: false,
      error: "Beam span must be greater than zero.",
    };
  }

  if (pointLoad < 0 || udl < 0) {
    return {
      success: false,
      error: "Loads cannot be negative.",
    };
  }

  if (pointLoadPosition < 0 || pointLoadPosition > span) {
    return {
      success: false,
      error: "Point load position must be within the beam span.",
    };
  }

  if (pointLoad === 0 && udl === 0) {
    return {
      success: false,
      error: "Enter at least one load to calculate beam reactions.",
    };
  }

  // Total loads
  const totalUDL = udl * span;
  const totalLoad = pointLoad + totalUDL;

  // Support reactions
  const momentAboutLeft =
    pointLoad * pointLoadPosition +
    totalUDL * (span / 2);

  const rightReaction = momentAboutLeft / span;
  const leftReaction = totalLoad - rightReaction;

  // Shear force at a given position.
  // At the point load, include/exclude the load using the side argument.
  const shearAt = (
    x: number,
    pointLoadIncluded: boolean
  ): number => {
    let shear = leftReaction - udl * x;

    if (
      pointLoadIncluded &&
      x >= pointLoadPosition
    ) {
      shear -= pointLoad;
    }

    return shear;
  };

  // Maximum absolute shear: inspect both sides of the point load.
  const shearCandidates = [
    { x: 0, included: false },
    { x: span, included: true },
    { x: pointLoadPosition, included: false },
    { x: pointLoadPosition, included: true },
  ];

  let maximumShear = 0;
  let maximumShearPosition = 0;

  shearCandidates.forEach(({ x, included }) => {
    const value = Math.abs(shearAt(x, included));

    if (value > maximumShear) {
      maximumShear = value;
      maximumShearPosition = x;
    }
  });

  // Bending moment at a given position.
  const momentAt = (x: number): number => {
    const pointLoadMoment =
      x >= pointLoadPosition
        ? pointLoad * (x - pointLoadPosition)
        : 0;

    return (
      leftReaction * x -
      (udl * x * x) / 2 -
      pointLoadMoment
    );
  };

  // Find maximum moment by evaluating locations where shear = 0.
  // The beam is divided into two regions around the point load.
  const momentCandidates = [
    0,
    span,
    pointLoadPosition,
  ];

  if (udl > EPSILON) {
    const rootBeforePoint = leftReaction / udl;
    const rootAfterPoint = (leftReaction - pointLoad) / udl;

    if (
      rootBeforePoint >= 0 &&
      rootBeforePoint <= pointLoadPosition &&
      rootBeforePoint <= span
    ) {
      momentCandidates.push(rootBeforePoint);
    }

    if (
      rootAfterPoint >= pointLoadPosition &&
      rootAfterPoint <= span
    ) {
      momentCandidates.push(rootAfterPoint);
    }
  }

  let maximumMoment = 0;
  let maximumMomentPosition = 0;

  momentCandidates.forEach((x) => {
    const value = Math.abs(momentAt(x));

    if (value > maximumMoment) {
      maximumMoment = value;
      maximumMomentPosition = x;
    }
  });

  return {
    success: true,
    result: {
      leftReaction: round(leftReaction),
      rightReaction: round(rightReaction),
      totalLoad: round(totalLoad),
      maximumShear: round(maximumShear),
      maximumShearPosition: round(maximumShearPosition),
      maximumMoment: round(maximumMoment),
      maximumMomentPosition: round(maximumMomentPosition),
      pointLoadMoment: round(momentAt(pointLoadPosition)),
    },
  };
};
