import z from "zod";

export const photosNewFormSchema = z.object({
  title: z.string().min(1, { message: "Campo obrigatório" }).max(255),
  file: z
    .instanceof(FileList)
    .refine((file) => file.length > 0, "Campo Obrigatório"),
  albumsId: z.array(z.string().min(1)).optional(),
});

export type PhotoNewFormSchema = z.infer<typeof photosNewFormSchema>;
