import { tv, type VariantProps } from "tailwind-variants";
import type IconProps from "./icon";
import Icon from "./icon";
import Text from "./text";

export const inputTextContainerVariants = tv({
  base: "flex flex-col gap-1",
});

export const inputTextWrapVariants = tv({
  base: "border border-solid border-border-primary focus:border-border-active bg-transparent rounded flex items-center gap-3",
  variants: {
    size: {
      md: "h-10 p-3",
    },
    disabled: {
      true: "point-events-none",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
  },
});

export const inputTextVariants = tv({
  base: "bg-transparent outline-none placeholder:text-placeholder text-accent-paragraph flex-1",
});

export const InputTextIcon = tv({
  base: "fill-placeholder",
  variants: {
    size: {
      md: "w-6 h-6",
    },
  },

  defaultVariants: {
    size: "md",
  },
});

interface InputTextProps
  extends
    VariantProps<typeof inputTextWrapVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  icon?: React.ComponentProps<typeof IconProps>["svg"];
  error?: React.ReactNode;
}

export default function InputText({
  size,
  disabled,
  className,
  icon,
  error,
  ...props
}: InputTextProps) {
  return (
    <div className={inputTextContainerVariants({ className })}>
      <div className={inputTextWrapVariants({ size, disabled })}>
        {icon && <Icon className={InputTextIcon({ size })} svg={icon} />}
        <input
          className={inputTextVariants()}
          disabled={disabled as boolean}
          {...props}
        />
      </div>
      <Text variant="label-small" className="text-accent-red">
        {error}
      </Text>
    </div>
  );
}
