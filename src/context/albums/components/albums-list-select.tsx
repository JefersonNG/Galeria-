import Divider from "../../../components/divider";
import InputCheckbox from "../../../components/input-checkbox";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Photo } from "../../photos/photo";
import type { Album } from "../album";

interface AlbumsListSelectProps {
  loading?: boolean;
  albums: Album[];
  photo: Photo;
}
export default function AlbumsListSelect({
  loading,
  albums,
  photo,
}: AlbumsListSelectProps) {
  function isChecked(albumId: string) {
    return photo?.albums?.some((album) => album.id === albumId);
  }

  function handlePhotoOnAlbums(albumId: string) {
    let albumsIds = [];

    if (isChecked(albumId)) {
      albumsIds = photo.albums
        .filter((album) => album.id !== albumId)
        .map((album) => album.id);
    } else {
      albumsIds = [...photo.albums.map((album) => album.id), albumId];
    }

    console.log(albumsIds);
  }

  return (
    <ul className="flex flex-col gap-4">
      {!loading && albums.length > 0
        ? albums.map((album, index) => (
            <li key={`${album.id}-${index}`}>
              <div className="flex items-center justify-between gap-1">
                <Text variant="paragraph-large" className="truncate">
                  {album.title}
                </Text>
                <InputCheckbox
                  defaultChecked={isChecked(album.id)}
                  onClick={() => handlePhotoOnAlbums(album.id)}
                />
              </div>
              {index !== albums.length - 1 && <Divider className="mt-4" />}
            </li>
          ))
        : Array.from({ length: 3 }).map((_, index) => (
            <Skeleton className="h-6" key={index} />
          ))}
    </ul>
  );
}
