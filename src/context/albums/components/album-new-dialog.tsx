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
import { useForm } from "react-hook-form";
import { albumFormSchema, type AlbumNewFormSchema } from "../models/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, useTransition } from "react";
import useAlbum from "../hooks/use-album";

interface AlbumNewDialogProps {
  trigger: React.ReactNode;
}

export default function AlbumNewDialog({ trigger }: AlbumNewDialogProps) {
  const { photos, isLoadingPhotos } = usePhotos();
  const [modalOpen, setModalOpen] = useState(false);

  const { createAlbum } = useAlbum();
  const [isCreating, setIsCreating] = useTransition();

  const form = useForm<AlbumNewFormSchema>({
    resolver: zodResolver(albumFormSchema),
  });

  useEffect(() => {
    if (!modalOpen) {
      form.reset();
    }
  }, [modalOpen, form]);

  function handleTogglePhoto(selected: boolean, photoId: string) {
    const photosIds = form.getValues("photosIds") || [];

    let newValuePhotos = [];

    if (selected) {
      newValuePhotos = [...photosIds, photoId];
    } else {
      newValuePhotos = photosIds.filter((id) => id !== photoId);
    }

    form.setValue("photosIds", newValuePhotos);
  }

  function handleSubmit(payload: AlbumNewFormSchema) {
    setIsCreating(async () => {
      await createAlbum(payload);
      setModalOpen(false);
    });
  }

  return (
    <Dialog open={modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogDescription>Novo album</DialogDescription>
          <DialogHeader>Criar Album</DialogHeader>
          <DialogBody className="flex flex-col gap-5">
            <InputText
              placeholder="Adicione um novo titulo"
              error={form.formState.errors.title?.message}
              {...form.register("title")}
            />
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
              <Button disabled={isCreating} variant="secondary">
                Cancelar
              </Button>
            </DialogClose>
            <Button
              type="submit"
              handling={isCreating}
              disabled={isLoadingPhotos || isCreating}
            >
              {isCreating ? "Criando..." : "Criar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
