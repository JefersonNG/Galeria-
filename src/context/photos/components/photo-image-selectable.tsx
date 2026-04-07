import { tv } from "tailwind-variants";
import ImagePreview from "../../../components/image-preview";
import InputCheckbox from "../../../components/input-checkbox";
import { useState } from "react";

interface PhotoImagemSelectableProps extends React.ComponentProps<
  typeof ImagePreview
> {
  selected?: boolean;
  onSelectImage?: (selected: boolean) => void;
}

export const photoImageSelectableVariants = tv({
  base: "cursor-pointer rounded-lg relative",
  variants: {
    select: {
      true: "outline-2 outline-accent-brand",
    },
  },
});

export default function PhotoImagemSelectable({
  className,
  selected,
  onSelectImage,
  ...props
}: PhotoImagemSelectableProps) {
  const [isSelected, setIsSelected] = useState(selected);

  function handleSelect() {
    const newValue = !isSelected;
    setIsSelected(newValue);
    onSelectImage?.(newValue);
  }

  return (
    <label
      className={photoImageSelectableVariants({
        className,
        select: isSelected,
      })}
    >
      <InputCheckbox
        size="sm"
        defaultChecked={isSelected}
        onChange={handleSelect}
        className="absolute top-1 left-1"
      />
      <ImagePreview {...props} />
    </label>
  );
}
