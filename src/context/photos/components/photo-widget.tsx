import ImagePreview from "../../../components/image-preview";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Photo } from "../photo";
import Badge from "../../../components/badge";
import { buttonTextVariants, buttonVariants } from "../../../components/button";
import { Link } from "react-router";

interface PhotoWidgetProps {
  photo: Photo;
  loading?: boolean;
}

export default function PhotoWidget({ photo, loading }: PhotoWidgetProps) {
  return (
    <div className="flex flex-col gap-4">
      {!loading ? (
        <ImagePreview
          src={`${import.meta.env.VITE_IMAGES_URL}/${photo?.imageId}`}
          title={photo.title}
          imageClassName="rounded-lg h-[10.875rem]"
        />
      ) : (
        <Skeleton className="w-full h-43.5 rounded-lg" />
      )}

      <div className="flex flex-col gap-2">
        {!loading ? (
          <Text variant="paragraph-large" className="truncate">
            {photo.title}
          </Text>
        ) : (
          <Skeleton className="w-full h-6" />
        )}
        <div className="flex gap-1 min-h-5.5">
          {!loading ? (
            <>
              {photo.albums.slice(0, 1).map((album) => (
                <Badge className="truncate" size="xs" key={album.id}>
                  {album.title}
                </Badge>
              ))}
              {photo.albums.length > 1 && (
                <Badge size="xs">+ {photo.albums.length - 1}</Badge>
              )}
            </>
          ) : (
            Array.from({ length: 2 }).map((_, index) => (
              <Skeleton key={index} className="w-full h-5 rounded-xs" />
            ))
          )}
        </div>
      </div>
      {!loading ? (
        <Link
          className={buttonVariants({
            variant: "secondary",
            className: "px-2 py-2",
          })}
          to={`/image/${photo.id}`}
        >
          <Text
            className={buttonTextVariants({
              variant: "secondary",
              size: "sm",
            })}
          >
            Detalhes da imagem
          </Text>
        </Link>
      ) : (
        <Skeleton className="w-full h-10" />
      )}
    </div>
  );
}
