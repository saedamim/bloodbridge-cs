export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

/** Red cell compatibility: every antigen the donor has, the recipient must have. */
export function canDonate(donor: BloodGroup, recipient: BloodGroup): boolean {
  const antigens = (group: BloodGroup) => [
    ...group.replace(/[+\-O]/g, ""),
    ...(group.endsWith("+") ? ["Rh"] : []),
  ];
  const has = antigens(recipient);
  return antigens(donor).every((antigen) => has.includes(antigen));
}
