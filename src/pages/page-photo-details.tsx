import Text from "../components/text";
import Container from "../components/container";
import type { Photo } from "../context/photos/photo";
import Skeleton from "../components/skeleton";
import PhotoNavigator from "../context/photos/components/photos-navigation";
import ImagePreview from "../components/image-preview";
import Button from "../components/button";
import AlbumsListSelect from "../context/albums/components/albums-list-select";
import useAlbums from "../context/albums/hooks/use-album";
import usePhotos from "../context/photos/hooks/use-photos";
import { useParams } from "react-router";

export default function PagePhotoDetails() {
  const { albums, isLoadingAlbums } = useAlbums();
  const { photos, isLoadingPhotos } = usePhotos();

  const { id } = useParams();

  const photo = photos.findLast((photo) => photo.id === id) || ({} as Photo);
  console.log(photo);

  return (
    <Container>
      <header className="flex items-center justify-between gap-8 mb-8">
        {!isLoadingPhotos ? (
          <Text as="h2" variant="heading-large">
            {photo?.title}
          </Text>
        ) : (
          <Skeleton className="w-48 h-8" />
        )}
        <PhotoNavigator />
      </header>

      <div className="grid grid-cols-[21rem_1fr] gap-24">
        <div className="flex flex-col gap-3">
          {!isLoadingPhotos && photo ? (
            <ImagePreview
              src={`${import.meta.env.VITE_IMAGES_URL}/${photo.imageId}`}
              title={photo.title}
              imageClassName="h-[21rem]"
            />
          ) : (
            <Skeleton className="h-84" />
          )}
          {!isLoadingPhotos ? (
            <Button className="w-min" variant="destructive">
              Excluir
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
