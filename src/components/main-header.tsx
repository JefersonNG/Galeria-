import Container from "./container";
import LogoIcon from "../assets/icons/LogoPhoto.svg?react";
import { Link } from "react-router";
import { cx } from "tailwind-variants";
import Button from "./button";
import PhotosSearch from "./photos-search";
import Divider from "./divider";

interface MainHeaderProps extends React.ComponentProps<typeof Container> {}

export default function MainHeader({ className, ...props }: MainHeaderProps) {
  return (
    <Container
      as="header"
      className={cx("flex justify-between items-center gap-10 mt-9", className)}
      {...props}
    >
      <Link to="/">
        <LogoIcon className="h-5" />
      </Link>

      <PhotosSearch />
      <Divider orientation="vertical" className="h-10" />

      <div className="flex gap-3 items-center">
        <Button>Nova Foto</Button>
        <Button variant="secondary">Criar álbum</Button>
      </div>
    </Container>
  );
}
