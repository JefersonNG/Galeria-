import Text from "../components/text";
import Container from "../components/container";
import Skeleton from "../components/skeleton";
import PhotoNavigator from "../context/photos/components/photos-navigation";
import ImagePreview from "../components/image-preview";
import Button from "../components/button";
import AlbumsListSelect from "../context/albums/components/albums-list-select";
import useAlbums from "../context/albums/hooks/use-albums";
import { useParams } from "react-router";
import usePhoto from "../context/photos/hooks/use-photo";
import { useTransition } from "react";

export default function PagePhotoDetails() {
  const { id } = useParams();
  const { albums, isLoadingAlbums } = useAlbums();

  const { photo, isLoading, previousPhotoId, nextPhotoId, deletePhoto } =
    usePhoto(id);

  const [isDeletingPhoto, setIsDeletingPhoto] = useTransition();

  function handleDeletePhoto() {
    setIsDeletingPhoto(async () => {
      if (id) await deletePhoto(id);
    });
  }

  if ((!photo && !isLoading) || !photo) {
    return <div>Foto nao encontrada</div>;
  }

  return (
    <Container>
      <header className="flex items-center justify-between gap-8 mb-8">
        {!isLoading ? (
          <Text as="h2" variant="heading-large">
            {photo.title}
          </Text>
        ) : (
          <Skeleton className="w-48 h-8" />
        )}
        <PhotoNavigator
          previousPhotoId={previousPhotoId}
          nextPhotoId={nextPhotoId}
        />
      </header>

      <div className="grid grid-cols-[21rem_1fr] gap-24">
        <div className="flex flex-col gap-3">
          {!isLoading ? (
            <ImagePreview
              src={`${import.meta.env.VITE_IMAGES_URL}/${photo.imageId}`}
              title={photo.title}
              imageClassName="h-[21rem]"
            />
          ) : (
            <Skeleton className="h-84" />
          )}
          {!isLoading ? (
            <Button
              onClick={handleDeletePhoto}
              disabled={isDeletingPhoto}
              className="w-min"
              variant="destructive"
            >
              {isDeletingPhoto ? "Deletando" : "Excluir"}
            </Button>
          ) : (
            <Skeleton className="w-20 h-8" />
          )}
        </div>
        <div className="py-3 ">
          <Text as="h3" variant="heading-medium" className="mb-6">
            Álbuns
          </Text>

          <AlbumsListSelect
            loading={isLoadingAlbums}
            photo={photo}
            albums={albums}
          />
        </div>
      </div>
    </Container>
  );
}
