import { useState, type ReactNode } from "react";

const assetPathPrefix = "/assets";
const checkmark = `${assetPathPrefix}/c349c2d569fa8b45.svg`;

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
};

export function Checkbox({
  checked,
  onChange,
  children,
  id,
  required,
  disabled,
  name,
}: CheckboxProps) {
  const [checkmarkFailed, setCheckmarkFailed] = useState(false);

  return (
    <label
      htmlFor={id}
      className={`flex min-h-11 items-center gap-3 text-midnight text-sm ${
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
      }`}
    >
      <span className="relative size-6 shrink-0">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          required={required}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="peer absolute inset-0 size-6 cursor-inherit opacity-0 forced-colors:opacity-100"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none grid size-6 place-items-center rounded-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary forced-colors:hidden ${
            checked ? "border-2 border-primary bg-primary" : "border border-info bg-white"
          }`}
        >
          {checked && (checkmarkFailed ? (
            <span className="text-white">✓</span>
          ) : (
            <img
              src={checkmark}
              alt=""
              width={18}
              height={18}
              onError={() => setCheckmarkFailed(true)}
            />
          ))}
        </span>
      </span>
      <span>{children}</span>
    </label>
  );
}
