export const AGENT_PRICING = {
  trial: {
    priceMad: 0,
    durationDays: 7,
    prospectLimit: 30,
    propertyLimit: 5,
  },
  subscription: {
    referencePriceMad: 350,
    startingPriceMad: 250,
    monthlyProspectLimit: 100,
  },
} as const;
