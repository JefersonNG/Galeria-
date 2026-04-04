import Button from "../../../components/button";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Album } from "../album";

interface AlbumsFilterProps {
  albums: Album[];
  loading?: boolean;
}

export default function AlbumsFilter({ albums, loading }: AlbumsFilterProps) {
  return (
    <div className="flex items-center gap-3.5 overflow-x-auto">
      <Text variant="heading-small">Álbuns</Text>
      {!loading
        ? albums.length > 0 && (
            <div className="flex gap-3">
              <Button size="sm" className="cursor-pointer">
                Todos
              </Button>
              {albums.map((album) => (
                <Button
                  key={album.id}
                  variant="ghost"
                  size="sm"
                  className="cursor-pointer"
                >
                  {album.title}
                </Button>
              ))}
            </div>
          )
        : Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-7 w-15" />
          ))}
    </div>
  );
}
