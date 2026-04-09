import { toast } from "sonner";
import { api } from "../../../helpers/api";
import { useQueryClient } from "@tanstack/react-query";

export default function usePhotoAlbums() {
  const queryClient = useQueryClient();

  async function managePhotoOnAlbum(photoId: string, albumsIds: string[]) {
    try {
      await api.put(`/photos/${photoId}/albums`, {
        albumsIds,
      });

      queryClient.invalidateQueries({ queryKey: ["photo", photoId, "photos"] });

      toast.success("Atualizado com sucesso");
    } catch (error) {
      toast.error("erro ao gerenciar album da foto");
      throw error;
    }
  }

  return { managePhotoOnAlbum };
}
