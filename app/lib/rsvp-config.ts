export const rsvpConfig = {
  deadline: 'August 1, 2027',
  deadlineISO: '2027-08-01',
  mealOptions: [
    { value: 'herb-roasted-chicken', label: 'Herb Roasted Chicken' },
    { value: 'atlantic-salmon', label: 'Atlantic Salmon' },
    { value: 'filet-mignon', label: 'Filet Mignon' },
    { value: 'seasonal-vegetarian', label: 'Seasonal Vegetarian' },
  ],
  dietaryRestrictions: [
    { value: 'peanuts', label: 'Peanuts' },
    { value: 'shellfish', label: 'Shellfish' },
    { value: 'gluten', label: 'Gluten' },
    { value: 'tree-nuts', label: 'Tree Nuts' },
    { value: 'dairy', label: 'Dairy' },
    { value: 'eggs', label: 'Eggs' },
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'other', label: 'Other' },
  ],
  copy: {
    eyebrow: 'RSVP',
    title: 'We hope you can celebrate with us',
    intro:
      'Search for your name to find your invitation, then respond for each guest in your household.',
    searchPlaceholder: 'Start typing a guest or household name',
    noResults: 'No matching invitations found. Please check the spelling and try again.',
    success: 'Thank you. Your RSVP has been saved.',
  },
} as const;

export type MealOptionValue = (typeof rsvpConfig.mealOptions)[number]['value'];
export type DietaryRestrictionValue =
  (typeof rsvpConfig.dietaryRestrictions)[number]['value'];
