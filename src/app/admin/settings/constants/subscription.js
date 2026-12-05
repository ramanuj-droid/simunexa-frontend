export const SUBSCRIPTION_DURATIONS = [
  "Monthly",
  "Quarterly",
  "Half-Yearly",
  "Yearly",
];

export const INITIAL_SUBSCRIPTION_PLANS = [
  {
    id: "1",
    name: "Free",
    duration: "Monthly",
    price: 0,
    description: "Basic access with limited features",
    features: [
      "Access to selected simulations",
      "Limited experiments",
    ],
    isActive: true,
    subscribers: 342,
  },
  {
    id: "2",
    name: "Basic",
    duration: "Monthly",
    price: 299,
    description: "Essential features for individuals",
    features: [
      "Access to all experiments",
      "Standard simulation limits",
    ],
    isActive: true,
    subscribers: 58,
  },
  {
    id: "3",
    name: "Pro",
    duration: "Monthly",
    price: 799,
    description: "Advanced features for professionals",
    features: [
      "Unlimited simulations",
      "Advanced experiments",
      "Priority support",
    ],
    isActive: true,
    subscribers: 38,
  },
  {
    id: "4",
    name: "Enterprise",
    duration: "Yearly",
    price: 7999,
    description: "Full access with team and custom support",
    features: [
      "Unlimited simulations",
      "Team management",
      "Dedicated support",
    ],
    isActive: true,
    subscribers: 12,
  },
];

export const SUBSCRIPTION_ITEMS_PER_PAGE = 5;