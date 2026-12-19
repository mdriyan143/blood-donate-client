import { BLOOD_GROUPS, districts, upazilasOf } from "@/lib/constants";
import { Select } from "../ui/field";

export function BloodGroupField({ error, ...props }: { error?: string } & React.ComponentProps<"select">) {
  return (
    <Select label="Blood group" error={error} {...props}>
      <option value="">Select a group</option>
      {BLOOD_GROUPS.map((g) => (
        <option key={g}>{g}</option>
      ))}
    </Select>
  );
}

interface Props {
  district: string;
  districtProps: React.ComponentProps<"select">;
  upazilaProps: React.ComponentProps<"select">;
  errors?: { district?: string; upazila?: string };
  labels?: { district: string; upazila: string };
}

/** District and dependent upazila selects. The caller clears upazila on change. */
export function LocationFields({ district, districtProps, upazilaProps, errors, labels }: Props) {
  return (
    <>
      <Select label={labels?.district ?? "District"} error={errors?.district} {...districtProps}>
        <option value="">Select a district</option>
        {districts.map((d) => (
          <option key={d.name}>{d.name}</option>
        ))}
      </Select>
      <Select label={labels?.upazila ?? "Upazila"} error={errors?.upazila} {...upazilaProps} disabled={upazilaProps.disabled || !district}>
        <option value="">{district ? "Select an upazila" : "Choose a district first"}</option>
        {upazilasOf(district).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </Select>
    </>
  );
}
