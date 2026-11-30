export const rsvpConfig = {
  // Set to false to close RSVP submissions immediately, regardless of the deadline.
  acceptingResponses: true,
  deadline: 'August 1, 2027',
  deadlineISO: '2027-08-01',
  timeZone: 'America/New_York',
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
    closed:
      'RSVPs are now closed. You may still look up your submitted response below, but changes cannot be made.',
  },
} as const;

function getDateInTimeZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, part.value]),
  );

  return `${values.year}-${values.month}-${values.day}`;
}

/** Returns whether guests may currently submit or update RSVP responses. */
export function isRsvpOpen(now = new Date()) {
  if (!rsvpConfig.acceptingResponses) {
    return false;
  }

  return getDateInTimeZone(now, rsvpConfig.timeZone) <= rsvpConfig.deadlineISO;
}

export type MealOptionValue = (typeof rsvpConfig.mealOptions)[number]['value'];
export type DietaryRestrictionValue =
  (typeof rsvpConfig.dietaryRestrictions)[number]['value'];
