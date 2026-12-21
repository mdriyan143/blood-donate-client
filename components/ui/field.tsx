import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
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

export function Input({ label, error, hint, className, type, ...props }: FieldProps & React.ComponentProps<"input">) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  return (
    <Wrapper {...{ id, label, error, hint, className }}>
      <div className="relative">
        <input
          id={id}
          type={isPassword && shown ? "text" : type}
          className={cn(control, "h-11", isPassword && "pr-11")}
          {...describe(id, error, hint)}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown((v) => !v)}
            aria-label={shown ? "Hide password" : "Show password"}
            aria-pressed={shown}
            className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-r-[10px] text-ink-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cell"
          >
            {shown ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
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
