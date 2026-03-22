import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  unit?: string;
  placeholder?: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
}

export function InputField({
  id,
  label,
  value,
  unit,
  placeholder,
  error,
  onChange,
  type = "number",
}: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
      >
        {label}
      </Label>
      <div className="relative flex items-center">
        <Input
          id={id}
          data-ocid={`${id}.input`}
          type={type}
          value={value}
          placeholder={placeholder ?? "0"}
          onChange={(e) => onChange(e.target.value)}
          className={[
            "bg-muted/50 border-border text-foreground placeholder:text-muted-foreground/50",
            "focus-visible:ring-1 focus-visible:ring-teal focus-visible:border-teal",
            unit ? "pr-14" : "",
            error ? "border-destructive" : "",
          ].join(" ")}
        />
        {unit && (
          <span className="absolute right-3 text-xs text-muted-foreground font-medium pointer-events-none">
            {unit}
          </span>
        )}
      </div>
      {error && (
        <p data-ocid={`${id}.error_state`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
