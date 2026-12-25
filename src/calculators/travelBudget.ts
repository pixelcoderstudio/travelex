export type BudgetInputs = {
  travelers: number;
  days: number;
  accommodation: number;
  food: number;
  transport: number;
  activities: number;
  additional: number;
};
export const defaultBudget: BudgetInputs = {
  travelers: 2,
  days: 7,
  accommodation: 150,
  food: 45,
  transport: 25,
  activities: 40,
  additional: 200,
};
export const budgetColors = [
  "#123B50",
  "#3AAFA9",
  "#F28B72",
  "#B9CFC7",
  "#C7AD86",
];

export function calculateBudget(input: BudgetInputs) {
  const nights = Math.max(0, input.days - 1);
  const breakdown = [
    {
      name: "Accommodation",
      value: input.accommodation * nights,
      detail: `${nights} nights  x  shared nightly budget`,
    },
    {
      name: "Food & dining",
      value: input.food * input.days * input.travelers,
      detail: `${input.days} days  x  ${input.travelers} travelers`,
    },
    {
      name: "Transport",
      value: input.transport * input.days * input.travelers,
      detail: "Daily local transport per traveler",
    },
    {
      name: "Activities",
      value: input.activities * input.days * input.travelers,
      detail: "Daily experiences per traveler",
    },
    {
      name: "Additional expenses",
      value: input.additional,
      detail: "One-off budget for the whole trip",
    },
  ].map((entry, i) => ({ ...entry, fill: budgetColors[i] }));
  const total = breakdown.reduce((sum, item) => sum + item.value, 0);
  return {
    nights,
    breakdown,
    total,
    perPerson: total / Math.max(1, input.travelers),
    perDay: total / Math.max(1, input.days),
  };
}
