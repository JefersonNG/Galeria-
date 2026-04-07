import { cx } from "tailwind-variants";
import Button from "../../../components/button";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Album } from "../album";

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
  return (
    <div
      {...props}
      className={cx("flex items-center gap-3.5 overflow-x-auto", className)}
    >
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
        : Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-7 w-15" />
          ))}
    </div>
  );
}
