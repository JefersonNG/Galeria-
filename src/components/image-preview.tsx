import { tv } from "tailwind-variants";

export const imagePreviewVariants = tv({
  base: "rounded-lg overflow-hidden",
});

export const imagePreviewImageVariants = tv({
  base: "w-full h-full object-cover",
});

interface ImageFilePreviewVariants extends React.ComponentProps<"img"> {
  imageClassName?: string;
}

export default function ImagePreview({
  className,
  imageClassName,
  ...props
}: ImageFilePreviewVariants) {
  return (
    <div className={imagePreviewVariants({ className })}>
      <img
        className={imagePreviewImageVariants({ className: imageClassName })}
        {...props}
      />
    </div>
  );
}
