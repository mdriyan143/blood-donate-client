import { BLOOD_GROUPS, type BloodGroup } from "./constants";

/** Red cell compatibility: a recipient can take cells that carry no antigen they lack. */
export function canDonate(donor: BloodGroup, recipient: BloodGroup): boolean {
  const antigens = (group: BloodGroup) => {
    const abo = group.slice(0, -1).replace("O", "");
    return [...abo, ...(group.endsWith("+") ? ["Rh"] : [])];
  };
  const tolerated = new Set(antigens(recipient));
  // "AB" splits into the A and B antigens; "Rh" was added as one item above.
  return antigens(donor).every((a) => tolerated.has(a));
}

export const recipientsOf = (group: BloodGroup) => BLOOD_GROUPS.filter((r) => canDonate(group, r));
export const donorsFor = (group: BloodGroup) => BLOOD_GROUPS.filter((d) => canDonate(d, group));
