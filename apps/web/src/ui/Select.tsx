import { ChevronDown } from "lucide-preact";
import type { JSX } from "preact";
import { useRef, useState } from "preact/hooks";
import { Menu, type MenuAnchor, MenuItem, anchorBelow } from "./Menu";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

/**
 * A dropdown that looks like the rest of the app. The native `<select>` popup
 * is drawn by the OS and cannot be themed, so this is a button that opens the
 * shared `Menu` with one radio item per option.
 */
export function Select<T extends string>({
  label,
  value,
  options,
  disabled,
  onChange,
}: {
  /** Accessible name; the visible text is always the current choice. */
  label: string;
  value: T;
  options: readonly SelectOption<T>[];
  disabled?: boolean;
  onChange: (value: T) => void;
}): JSX.Element {
  const [anchor, setAnchor] = useState<MenuAnchor | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const current = options.find((option) => option.value === value);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${current?.label ?? ""}`}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        disabled={disabled}
        onClick={(event) => setAnchor(anchorBelow(event.currentTarget))}
        class="inline-flex h-[34px] w-full items-center justify-between gap-2.5 rounded-[10px] border border-line bg-surface-2 pl-3 pr-2.5 text-note font-medium text-ink transition hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-60 aria-expanded:bg-surface-3"
      >
        {current?.label}
        <ChevronDown
          class={`size-4 flex-none text-muted transition-transform ${anchor ? "rotate-180" : ""}`}
        />
      </button>
      {anchor && (
        <Menu
          anchor={anchor}
          alignRight
          label={label}
          minWidth={triggerRef.current?.offsetWidth}
          onClose={() => setAnchor(null)}
        >
          {options.map((option) => (
            <MenuItem
              key={option.value}
              selected={option.value === value}
              onClick={() => {
                setAnchor(null);
                if (option.value !== value) onChange(option.value);
              }}
            >
              {option.label}
            </MenuItem>
          ))}
        </Menu>
      )}
    </>
  );
}
