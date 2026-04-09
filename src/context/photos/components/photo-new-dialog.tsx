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
import useAlbums from "../../albums/hooks/use-albums";
import {
  photosNewFormSchema,
  type PhotoNewFormSchema,
} from "../schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, useTransition } from "react";
import usePhoto from "../hooks/use-photo";

interface PhotoNewDialogProps {
  trigger: React.ReactNode;
}

export default function PhotoNewDialog({ trigger }: PhotoNewDialogProps) {
  const { albums, isLoadingAlbums } = useAlbums();
  const [openModal, setOpenModal] = useState(false);

  const form = useForm<PhotoNewFormSchema>({
    resolver: zodResolver(photosNewFormSchema),
  });

  const file = form.watch("file");

  const fileSource = file?.[0] ? URL.createObjectURL(file[0]) : undefined;

  const albumsIds = form.watch("albumsId");

  const { createPhoto } = usePhoto();
  const [isCreatingPhoto, setIsCreatingPhoto] = useTransition();

  useEffect(() => {
    if (!openModal) {
      form.reset();
    }
  }, [openModal, form]);

  function handleToggleAlbum(albumId: string) {
    const albumsIds = form.getValues("albumsId") || [];
    const albumsSet = new Set(albumsIds);

    if (albumsSet.has(albumId)) {
      albumsSet.delete(albumId);
    } else {
      albumsSet.add(albumId);
    }

    form.setValue("albumsId", Array.from(albumsSet));
  }

  function handleSubmit(payload: PhotoNewFormSchema) {
    setIsCreatingPhoto(async () => {
      await createPhoto(payload);

      setOpenModal(false);
    });
  }

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogDescription>Nova Foto</DialogDescription>
          <DialogHeader>Adicionar foto</DialogHeader>

          <DialogBody className="flex flex-col gap-5">
            <InputText
              error={form.formState.errors.title?.message}
              placeholder="Adicione um titulo"
              maxLength={255}
              {...form.register("title")}
            />

            <Alert>
              <Text variant="label-medium">
                Tamanho máximo: 50MB. <br /> Voce pode selecionar arquivos em
                PNG, JPG ou JPEG
              </Text>
            </Alert>
            <InputSingleFile
              form={form}
              allowExtension={["png", "jpeg", "jpg"]}
              maxFileSizeMB={50}
              replaceBy={
                <ImagePreview src={fileSource} className="w-full h-56" />
              }
              error={form.formState.errors.file?.message}
              {...form.register("file")}
            />

            <div className="space-y-3">
              <Text variant="label-medium">Selecionar álbuns</Text>
              <div className="flex  flex-wrap gap-3 mt-3">
                {!isLoadingAlbums && albums.length > 0 ? (
                  albums.map((album) => (
                    <Button
                      key={album.id}
                      variant={
                        albumsIds?.includes(album.id) ? "primary" : "ghost"
                      }
                      size="sm"
                      className="truncate"
                      onClick={() => handleToggleAlbum(album.id)}
                    >
                      {album.title}
                    </Button>
                  ))
                ) : !isLoadingAlbums && albums ? (
                  <div>Nenhum album encontrado</div>
                ) : (
                  Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-7 w-15" />
                  ))
                )}
              </div>
            </div>
          </DialogBody>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary" disabled={isCreatingPhoto}>
                Cancelar
              </Button>
            </DialogClose>
            <Button
              disabled={isCreatingPhoto}
              handling={isCreatingPhoto}
              type="submit"
            >
              {isCreatingPhoto ? "Adicionando..." : "Adicionar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
