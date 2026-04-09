import { QueryClient, useQuery } from "@tanstack/react-query";
import { api, fetcher } from "../../../helpers/api";
import type { Photo } from "../photo";
import type { PhotoNewFormSchema } from "../schemas/schemas";
import { toast } from "sonner";
import { useNavigate } from "react-router";

interface PhotoDetailsProps extends Photo {
  nextPhotoId?: string;
  previousPhotoId?: string;
}

export default function usePhoto(id?: string) {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery<PhotoDetailsProps>({
    queryKey: ["photo", id],
    queryFn: () => fetcher(`/photos/${id}`),
    enabled: !!id,
  });

  const queryClient = new QueryClient();

  async function createPhoto(payload: PhotoNewFormSchema) {
    try {
      const { data: photo } = await api.post<Photo>("/photos", {
        title: payload.title,
      });

      await api.post(
        `/photos/${photo.id}/image`,
        {
          file: payload.file[0],
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (payload.albumsId && payload.albumsId?.length > 0) {
        await api.put(`/photos/${photo.id}/albums`, {
          albumsIds: payload.albumsId,
        });
      }

      queryClient.invalidateQueries({ queryKey: ["photos"] });

      toast.success("Foto criada com sucesso");
    } catch (error) {
      toast.error("Error ao criar foto");
      throw error;
    }
  }

  async function deletePhoto(photoId: string) {
    try {
      await api.delete(`/photos/${photoId}`);

      toast.success("Foto deletada com sucesso");

      navigate("/");
    } catch (error) {
      toast.error("Nao foi possível excluir");
      throw error;
    }
  }

  return {
    photo: data,
    nextPhotoId: data?.nextPhotoId,
    previousPhotoId: data?.previousPhotoId,
    isLoading,
    createPhoto,
    deletePhoto,
  };
}
