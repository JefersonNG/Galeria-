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
import { DialogDescription } from "@radix-ui/react-dialog";
import InputText from "../../../components/input-text";
import Text from "../../../components/text";
import SelectCheckboxIllustrationIcon from "../../../assets/icons/ilustration.svg?react";
import Skeleton from "../../../components/skeleton";
import PhotoImagemSelectable from "../../photos/components/photo-image-selectable";
import usePhotos from "../../photos/hooks/use-photos";

interface AlbumNewDialogProps {
  trigger: React.ReactNode;
}

export default function AlbumNewDialog({ trigger }: AlbumNewDialogProps) {
  const { photos, isLoadingPhotos } = usePhotos();

  function handleTogglePhoto(selected: boolean, photoId: string) {
    console.log(photoId);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogDescription>Novo album</DialogDescription>
        <DialogHeader>Criar Album</DialogHeader>
        <DialogBody className="flex flex-col gap-5">
          <InputText placeholder="Adicione um novo titulo" />
          <div className="space-y-3">
            <Text variant="label-medium">Fotos cadastrada</Text>
            <div className="flex flex-wrap gap-3 my-4">
              {!isLoadingPhotos && photos.length <= 0 ? (
                <div className="w-full flex flex-col items-center gap-3">
                  <SelectCheckboxIllustrationIcon />
                  <Text variant="paragraph-large">
                    Nenhuma foto disponível para seleção
                  </Text>
                </div>
              ) : !isLoadingPhotos ? (
                photos.map((photo) => (
                  <PhotoImagemSelectable
                    onSelectImage={(selected) =>
                      handleTogglePhoto(selected, photo.id)
                    }
                    key={photo.id}
                    imageClassName="h-30 w-25"
                    src={`${import.meta.env.VITE_IMAGES_URL}/${photo?.imageId}`}
                    title={photo.title}
                  />
                ))
              ) : (
                Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-30 w-25 rounded-lg" />
                ))
              )}
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
          <Button disabled={isLoadingPhotos}>Criar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
