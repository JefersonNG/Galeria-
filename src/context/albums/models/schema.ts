import z from "zod";

export const albumFormSchema = z.object({
  title: z.string().min(1, { message: "campo obrigatório" }).max(255),
  photosIds: z.array(z.string()).optional(),
});

export type AlbumNewFormSchema = z.infer<typeof albumFormSchema>;
