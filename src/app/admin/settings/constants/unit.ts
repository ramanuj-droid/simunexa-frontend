
export const UNIT_ITEMS_PER_PAGE = 5;

export const UNIT_CATEGORIES = [
  "Length",
  "Mass",
  "Time",
  "Temperature",
  "Area",
  "Volume",
  "Velocity",
  "Acceleration",
  "Force",
  "Pressure",
  "Energy",
  "Power",
  "Voltage",
  "Current",
  "Resistance",
  "Frequency",
  "Other",
] as const;

export type UnitCategory = (typeof UNIT_CATEGORIES)[number];

export interface Unit {
  id: string;
  name: string;
  symbol: string;
  category: UnitCategory;
  description: string;
  isActive: boolean;
}

export type UnitFormData = Omit<Unit, "id">;

export const INITIAL_UNITS: Unit[] = [
  {
    id: "unit-1",
    name: "Meter",
    symbol: "m",
    category: "Length",
    description: "SI base unit of length",
    isActive: true,
  },
  {
    id: "unit-2",
    name: "Kilometer",
    symbol: "km",
    category: "Length",
    description: "One thousand meters",
    isActive: true,
  },
  {
    id: "unit-3",
    name: "Centimeter",
    symbol: "cm",
    category: "Length",
    description: "One hundredth of a meter",
    isActive: true,
  },
  {
    id: "unit-4",
    name: "Kilogram",
    symbol: "kg",
    category: "Mass",
    description: "SI base unit of mass",
    isActive: true,
  },
  {
    id: "unit-5",
    name: "Gram",
    symbol: "g",
    category: "Mass",
    description: "One thousandth of a kilogram",
    isActive: true,
  },
  {
    id: "unit-6",
    name: "Second",
    symbol: "s",
    category: "Time",
    description: "SI base unit of time",
    isActive: true,
  },
  {
    id: "unit-7",
    name: "Kelvin",
    symbol: "K",
    category: "Temperature",
    description: "SI base unit of thermodynamic temperature",
    isActive: true,
  },
  {
    id: "unit-8",
    name: "Newton",
    symbol: "N",
    category: "Force",
    description: "SI derived unit of force",
    isActive: true,
  },
  {
    id: "unit-9",
    name: "Pascal",
    symbol: "Pa",
    category: "Pressure",
    description: "SI derived unit of pressure",
    isActive: true,
  },
  {
    id: "unit-10",
    name: "Joule",
    symbol: "J",
    category: "Energy",
    description: "SI derived unit of energy",
    isActive: true,
  },
  {
    id: "unit-11",
    name: "Watt",
    symbol: "W",
    category: "Power",
    description: "SI derived unit of power",
    isActive: true,
  },
  {
    id: "unit-12",
    name: "Volt",
    symbol: "V",
    category: "Voltage",
    description: "SI derived unit of electric potential",
    isActive: true,
  },
  {
    id: "unit-13",
    name: "Ampere",
    symbol: "A",
    category: "Current",
    description: "SI base unit of electric current",
    isActive: true,
  },
  {
    id: "unit-14",
    name: "Ohm",
    symbol: "Ω",
    category: "Resistance",
    description: "SI derived unit of electrical resistance",
    isActive: false,
  },
  {
    id: "unit-15",
    name: "Hertz",
    symbol: "Hz",
    category: "Frequency",
    description: "SI derived unit of frequency",
    isActive: true,
  },
];
