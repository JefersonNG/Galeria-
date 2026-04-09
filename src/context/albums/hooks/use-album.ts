import { toast } from "sonner";
import type { AlbumNewFormSchema } from "../models/schema";
import { api } from "../../../helpers/api";
import { type Album } from "../album";
import { useQueryClient } from "@tanstack/react-query";
import usePhotos from "../../photos/hooks/use-photos";

export default function useAlbum() {
  const queryClient = useQueryClient();
  const { photos } = usePhotos();

  async function createAlbum(payload: AlbumNewFormSchema) {
    try {
      const { data: album } = await api.post<Album>("/albums", {
        title: payload.title,
      });

      if (payload.photosIds && payload.photosIds.length > 0) {
        await Promise.all(
          payload.photosIds.map((photoId) => {
            const albumsIds =
              photos
                .find((photo) => photo.id === photo.id)
                ?.albums.map((album) => album.id) || [];

            return api.put(`/photos/${photoId}/albums`, {
              albumsIds: [...albumsIds, album.id],
            });
          }),
        );
      }

      queryClient.invalidateQueries({ queryKey: ["albums", "photos"] });

      toast.success("Album criado com sucesso");
    } catch (error) {
      toast.error("erro ao criar album");
      throw error;
    }
  }

  return { createAlbum };
}
