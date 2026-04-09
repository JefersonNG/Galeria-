import Icon from "./icon";
import CheckedIcon from "../assets/icons/check.svg?react";
import { tv, type VariantProps } from "tailwind-variants";

export const InputCheckboxWrapVariants = tv({
  base: "inline-flex items-center justify-center relative group",
  variants: {
    disabled: {
      true: "pointer-events-none opacity-80",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

//inline-flex ele fica flex mas nao ocupa todo espaço de width
// justify-center para centralizar horizontal X

export const inputCheckboxVariants = tv({
  base: "appearance-none peer flex items-center justify-center cursor-pointer transition overflow-hidden",
  variants: {
    variant: {
      default:
        "border-2 border-solid border-border-primary hover:border-border-active checked:border-accent-brand checked:bg-accent-brand group-hover:checked:border-accent-brand-light group-hover:checked:bg-accent-brand-light",
    },
    size: {
      sm: "w-3 h-3 rounded-sm",
      md: "w-5 h-5 rounded-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

// label criar campo para conter checkbox e estiliza o checkbox para receber click

export const inputCheckedIconVariants = tv({
  base: "absolute top-1/2 -translate-y-1/2 hidden peer-checked:block fill-white cursor-pointer",
  variants: {
    size: {
      sm: "w-3 h-3 left-px",
      md: "w-4 h-4 left-0.5",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
// manter icon absolute no meio usar => absolute top-1/2 e -translate-y-1/2
// porque peer, significa par quando par estiver checked vai aparecer icon

interface InputCheckboxProps
  extends
    VariantProps<typeof inputCheckboxVariants>,
    Omit<React.ComponentProps<"input">, "size"> {}

export default function InputCheckbox({
  variant,
  disabled,
  size,
  className,
  ...props
}: InputCheckboxProps) {
  return (
    <label className={InputCheckboxWrapVariants({ className, disabled })}>
      <input
        className={inputCheckboxVariants({ variant, size })}
        type="checkbox"
        {...props}
      />
      <Icon className={inputCheckedIconVariants({ size })} svg={CheckedIcon} />
    </label>
  );
}
