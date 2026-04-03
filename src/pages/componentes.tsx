import Alert from "../components/alert";
import Badge from "../components/badge";
import ButtonIcon from "../components/button-icon";
import PlusIcon from "../assets/icons/plus.svg?react";
import Button from "../components/button";
import Card from "../components/card";
import Container from "../components/container";
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTrigger,
} from "../components/dialog";
import { Dialog } from "@radix-ui/react-dialog";
import Divider from "../components/divider";
import Icon from "../components/icon";
import ImageFilePreview from "../components/image-file-preview";

import InputCheckbox from "../components/input-checkbox";
import InputSingleFile from "../components/input-single-file";
import { useForm } from "react-hook-form";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";
import Text from "../components/text";

export default function Components() {
  const form = useForm();
  const file = form.watch("file");

  const fileSource = file?.[0] ? URL.createObjectURL(file[0]) : undefined;

  return (
    <div className="w-full h-full bg-background-tertiary p-5">
      <div className=" mb-4">
        <Alert>Alerta Info</Alert>
      </div>
      <div>
        <Badge size="xs">None XS</Badge>
        <Badge size="sm" variant="ghost">
          Ghost sm
        </Badge>
      </div>
      <div className="space-x-2 mb-4">
        <ButtonIcon icon={PlusIcon} />
        <ButtonIcon icon={PlusIcon} handling />
        <ButtonIcon variant="ghost" icon={PlusIcon} />
        <ButtonIcon variant="secondary" icon={PlusIcon} />
        <ButtonIcon disabled icon={PlusIcon} />
      </div>

      <div className=" flex gap-2 mb-4">
        <Button>Entrar</Button>
        <Button disabled>Entrar</Button>
        <Button handling>Entrar</Button>
        <Button variant="destructive">Entrar</Button>
        <Button variant="ghost">Entrar</Button>
        <Button variant="secondary">Entrar</Button>
      </div>

      <div className="space-y-2 mb-4">
        <Card>Teste Card</Card>
        <Card variant="primary">Teste Card</Card>
        <Card size="md">Teste Card</Card>
        <Card size="lg">Teste Card</Card>
      </div>

      <div className="mb-4">
        <Container>Container Teste</Container>
      </div>

      <div className="mb-4">
        <Dialog>
          <DialogOverlay>
            <DialogContent>
              <DialogHeader>Header</DialogHeader>
              <DialogBody>Body</DialogBody>
              <DialogFooter>Footer</DialogFooter>
            </DialogContent>
          </DialogOverlay>
          <DialogTrigger asChild>
            <Button variant="ghost">Abrir Dialog</Button>
          </DialogTrigger>
        </Dialog>
      </div>
      <Divider />

      <div className="mt-4 space-y-2">
        <Icon svg={PlusIcon} />
        <Icon animate svg={PlusIcon} />
      </div>

      <div className="mt-3 space-x-2">
        <InputCheckbox />
        <InputCheckbox size="sm" />
        <InputCheckbox disabled />
      </div>

      <div>
        <InputSingleFile
          allowExtension={["png"]}
          maxFileSizeMB={50}
          replaceBy={<ImageFilePreview src={fileSource} alt="Imagem upload" />}
          {...form.register("file")}
          form={form}
        />
      </div>

      <div className="mb-4 mt-4">
        <InputText placeholder="Teste Input" />
        <InputText disabled placeholder="Teste Input" />
        <InputText icon={PlusIcon} disabled placeholder="Teste Input" />
      </div>

      <div className="space-y-2 mb-3">
        <Skeleton rounded="full" className="h-6 w-6" />
        <Skeleton rounded="sm" className="h-6 w-10" />
        <Skeleton rounded="lg" className="h-6 w-full" />
      </div>

      <div className="space-y-2">
        <Text as="h2">Heading-Medium</Text>
        <Text as="h1" variant="heading-large">
          Heading-Large
        </Text>
        <Text as="h1" variant="heading-small">
          Heading-Small
        </Text>
        <Text as="div" variant="label-medium">
          Label-Medium
        </Text>
        <Text as="p" variant="label-small">
          Label-Small
        </Text>
        <Text as="p" variant="paragraph-large">
          Paragraph-Large
        </Text>
        <Text as="p" variant="paragraph-medium">
          Paragraph-Medium
        </Text>
        <Text as="p" variant="paragraph-small">
          Paragraph-Small
        </Text>
      </div>
    </div>
  );
}
