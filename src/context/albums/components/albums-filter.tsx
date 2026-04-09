import { cx } from "tailwind-variants";
import Button from "../../../components/button";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Album } from "../album";
import usePhotos from "../../photos/hooks/use-photos";

interface AlbumsFilterProps extends React.ComponentProps<"div"> {
  loading?: boolean;
  albums: Album[];
}

export default function AlbumsFilter({
  albums,
  loading,
  className,
  ...props
}: AlbumsFilterProps) {
  const { filters } = usePhotos();

  return (
    <div {...props} className={cx("flex items-center gap-3.5", className)}>
      <Text variant="heading-small">Álbuns</Text>
      {!loading
        ? albums.length > 0 && (
            <div className="flex gap-3 overflow-x-scroll scrollbar-hide max-w-full">
              <Button
                size="sm"
                className="cursor-pointer"
                variant={filters.albumId === null ? "primary" : "ghost"}
                onClick={() => filters.setAlbumId(null)}
              >
                Todos
              </Button>
              {albums.map((album) => (
                <Button
                  key={album.id}
                  variant={filters.albumId === album.id ? "primary" : "ghost"}
                  size="sm"
                  className="cursor-pointer min-w-fit"
                  onClick={() => filters.setAlbumId(album.id)}
                >
                  {album.title}
                </Button>
              ))}
            </div>
          )
        : Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-7 w-15" />
          ))}
    </div>
  );
}
