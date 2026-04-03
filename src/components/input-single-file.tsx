import { tv, type VariantProps } from "tailwind-variants";
import Icon from "./icon";
import Text, { textVariants } from "./text";
import FileImageIcon from "../assets/icons/image.svg?react";

import UploadFileIcon from "../assets/icons/upload.svg?react";
import { useWatch } from "react-hook-form";
import { useMemo } from "react";

export const inputSingleFileVariants = tv({
  base: "flex flex-col items-center justify-center w-full border border-solid border-border-primary group-hover:border-border-active rounded-lg gap-1 transition",
  variants: {
    size: {
      md: "px-5 py-6",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const inputSingleFileIconVariants = tv({
  base: "fill-placeholder",
  variants: {
    size: {
      md: "w-8 h-8",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface InputSingleFileProps
  extends
    VariantProps<typeof inputSingleFileVariants>,
    Omit<React.ComponentProps<"input">, "size"> {
  error?: React.ReactNode;
  form: any;
  allowExtension: string[];
  maxFileSizeMB: number;
  replaceBy: React.ReactNode;
}

export default function InputSingleFile({
  size,
  error,
  form,
  allowExtension,
  maxFileSizeMB,
  replaceBy,
  ...props
}: InputSingleFileProps) {
  const formValues = useWatch({ control: form.control });

  const name = props.name || "";

  const formFile: File = useMemo(
    () => formValues[name]?.[0],
    [formValues, name],
  );

  const { fileExtension, fileSize } = useMemo(
    () => ({
      fileExtension:
        formFile?.name?.split(".")?.pop()?.toLocaleLowerCase() || "",
      fileSize: formFile?.size || 0,
    }),
    [formFile],
  );

  function isValidExtension() {
    return allowExtension.includes(fileExtension);
  }

  function isValidSize() {
    return fileSize <= maxFileSizeMB * 1024 * 1024;
  }

  function isValidFile() {
    return isValidExtension() && isValidSize();
  }

  return (
    <div>
      {!formFile || !isValidFile() ? (
        <>
          <div className="w-full relative group cursor-pointer">
            <input
              type="file"
              className="absolute top-0 right-0 w-full h-full opacity-0 cursor-pointer"
              {...props}
            />
            <div className={inputSingleFileVariants({ size })}>
              <Icon
                className={inputSingleFileIconVariants({ size })}
                svg={UploadFileIcon}
              />

              <Text
                variant="label-medium"
                className="text-placeholder text-center"
              >
                Arraste o aquivo aqui <br /> ou clique para selecionar
              </Text>
            </div>
          </div>
          <div className="flex flex-col gap-1 mt-1">
            {formFile && !isValidExtension() && (
              <Text className="text-accent-red" variant="label-small">
                Tipo de arquivo invalido
              </Text>
            )}
            {formFile && !isValidSize() && (
              <Text className="text-accent-red" variant="label-small">
                O tamanho do arquivo ultrapassa o máximo
              </Text>
            )}
            {error && (
              <Text className="text-accent-red" variant="label-small">
                {error}
              </Text>
            )}
          </div>
        </>
      ) : (
        <>
          {replaceBy}
          <div className="flex gap-3 items-center border border-solid border-border-primary mt-5 rounded p-3">
            <Icon svg={FileImageIcon} className="fill-white w-6 h-6" />
            <div className="flex flex-col">
              <div className="truncate max-w-80">
                <Text variant="label-medium" className="text-placeholder">
                  {formFile.name}
                </Text>
                <div>
                  <button
                    onClick={() => {
                      form.setValue(name, undefined);
                    }}
                    type="button"
                    className={textVariants({
                      variant: "label-small",
                      className:
                        "text-accent-red cursor-pointer hover:underline",
                    })}
                  >
                    Remover
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
