import InputText from "./components/input-text";
import Search from "./assets/icons/search.svg?react";
import InputCheckbox from "./components/input-checkbox";
import InputSingleFile from "./components/input-single-file";

import { useForm } from "react-hook-form";
import ImageFilePreview from "./components/image-file-preview";

function App() {
  const form = useForm();
  const file = form.watch("file");

  const fileSource = file?.[0] ? URL.createObjectURL(file[0]) : undefined;

  return (
    <main className="p-10 bg-background-primary">
      <InputText icon={Search} />
      <div>
        <InputCheckbox />
      </div>
      <hr />

      <div>
        <InputSingleFile
          form={form}
          allowExtension={["png", "jpg", "jpeg", "webp"]}
          maxFileSizeMB={50}
          replaceBy={<ImageFilePreview src={fileSource} alt="Imagem upload" />}
          {...form.register("file")}
        />
      </div>
    </main>
  );
}

export default App;
