import { useId } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-[10px] border border-line bg-white px-3.5 text-[15px] text-ink placeholder:text-ink-soft/70 aria-invalid:border-cell [&[readonly]]:bg-saline [&[readonly]]:text-ink-soft disabled:bg-saline disabled:text-ink-soft";

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
}

function Wrapper({ id, label, error, hint, className, children }: FieldProps & { id: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-note`} role="alert" className="text-sm text-cell">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-note`} className="text-sm text-ink-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

const describe = (id: string, error?: string, hint?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error || hint ? `${id}-note` : undefined,
});

export function Input({ label, error, hint, className, ...props }: FieldProps & React.ComponentProps<"input">) {
  const id = useId();
  return (
    <Wrapper {...{ id, label, error, hint, className }}>
      <input id={id} className={cn(control, "h-11")} {...describe(id, error, hint)} {...props} />
    </Wrapper>
  );
}

export function Textarea({ label, error, hint, className, ...props }: FieldProps & React.ComponentProps<"textarea">) {
  const id = useId();
  return (
    <Wrapper {...{ id, label, error, hint, className }}>
      <textarea id={id} rows={4} className={cn(control, "py-2.5")} {...describe(id, error, hint)} {...props} />
    </Wrapper>
  );
}

export function Select({ label, error, hint, className, children, ...props }: FieldProps & React.ComponentProps<"select">) {
  const id = useId();
  return (
    <Wrapper {...{ id, label, error, hint, className }}>
      <select id={id} className={cn(control, "h-11 cursor-pointer disabled:cursor-default")} {...describe(id, error, hint)} {...props}>
        {children}
      </select>
    </Wrapper>
  );
}
