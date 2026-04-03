import InputText from "./components/input-text";
import Search from "./assets/icons/search.svg?react";
import InputCheckbox from "./components/input-checkbox";
import InputSingleFile from "./components/input-single-file";

import { useForm } from "react-hook-form";
import ImageFilePreview from "./components/image-file-preview";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "./components/dialog";
import { DialogContent } from "./components/dialog";

import Button from "./components/button";
import Text from "./components/text";
import { DialogClose } from "@radix-ui/react-dialog";

function App() {
  const form = useForm();
  const file = form.watch("file");

  const fileSource = file?.[0] ? URL.createObjectURL(file[0]) : undefined;

  return (
    <main className="flex flex-col p-10 bg-background-primary h-screen">
      <InputText icon={Search} />
      <div>
        <InputCheckbox />
      </div>
      <hr />

      <div></div>
      <div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>abrir modal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Adicionar foto</DialogHeader>
            <DialogBody>
              <InputText placeholder="Adicione um título" className="mb-4" />

              <Text
                as="div"
                variant="label-small"
                className="text-accent-paragraph mb-4 bg-background-secondary p-4 rounded"
              >
                Tamanho máximo: 50MB. <br />
                Voce pode selecionar arquivos em PNG, JPG, JPEG ou WEBP
              </Text>

              <InputSingleFile
                form={form}
                allowExtension={["png", "jpg", "jpeg", "webp"]}
                maxFileSizeMB={50}
                replaceBy={
                  <ImageFilePreview src={fileSource} alt="Imagem upload" />
                }
                {...form.register("file")}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancelar</Button>
              </DialogClose>
              <Button>Adicionar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}

export default App;
