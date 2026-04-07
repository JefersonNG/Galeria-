import type React from "react";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "../../../components/dialog";
import Button from "../../../components/button";
import InputText from "../../../components/input-text";
import Alert from "../../../components/alert";
import InputSingleFile from "../../../components/input-single-file";
import ImagePreview from "../../../components/image-preview";
import Text from "../../../components/text";
import Skeleton from "../../../components/skeleton";
import { useForm } from "react-hook-form";
import { DialogDescription } from "@radix-ui/react-dialog";
import useAlbums from "../../albums/hooks/use-album";

interface PhotoNewDialogProps {
  trigger: React.ReactNode;
}

export default function PhotoNewDialog({ trigger }: PhotoNewDialogProps) {
  const { albums, isLoadingAlbums } = useAlbums();

  const form = useForm();

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogDescription>Nova Foto</DialogDescription>
        <DialogHeader>Adicionar foto</DialogHeader>

        <DialogBody className="flex flex-col gap-5">
          <InputText placeholder="Adicione um titulo" maxLength={255} />

          <Alert>
            <Text variant="label-medium">
              Tamanho máximo: 50MB. <br /> Voce pode selecionar arquivos em PNG,
              JPG ou JPEG
            </Text>
          </Alert>

          <InputSingleFile
            form={form}
            allowExtension={["png", "jpeg", "jpg"]}
            maxFileSizeMB={50}
            replaceBy={<ImagePreview className="w-full h-56" />}
          />

          <div className="space-y-3">
            <Text variant="label-medium">Selecionar álbuns</Text>
            <div className="flex  flex-wrap gap-3 mt-3">
              {!isLoadingAlbums && albums.length > 0
                ? albums.map((album) => (
                    <Button
                      key={album.id}
                      variant="ghost"
                      size="sm"
                      className="truncate"
                    >
                      {album.title}
                    </Button>
                  ))
                : Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-7 w-15" />
                  ))}
            </div>
          </div>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
          <Button>Adicionar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
