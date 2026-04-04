import Skeleton from "../../components/skeleton";
import Text from "../../components/text";
import type { Photo } from "../photos/photo";
import PhotoWidget from "./photo-widget";

interface PhotoListProps {
  photos: Photo[];
  loading?: boolean;
}

export default function PhotoList({ photos, loading }: PhotoListProps) {
  return (
    <>
      <Text className="flex items-center justify-end gap-1 text-accent-span mb-4">
        Total: {!loading ? photos.length : <Skeleton className="h-6 w-6" />}
      </Text>

      {!loading && photos.length === 0 ? (
        <div className="w-full h-full flex justify-center items-center">
          <Text variant="paragraph-large">Nenhuma foto encontrada </Text>
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-9">
          {!loading &&
            photos.length > 0 &&
            photos.map((photo) => (
              <PhotoWidget key={photo.id} loading={loading} photo={photo} />
            ))}
          {loading &&
            Array.from({ length: 10 }).map((_, index) => (
              <PhotoWidget key={index} loading={loading} photo={{} as Photo} />
            ))}
        </div>
      )}
    </>
  );
}
