import Container from "./container";
import LogoIcon from "../assets/icons/LogoPhoto.svg?react";
import { Link, useLocation } from "react-router";
import { cx } from "tailwind-variants";
import Button from "./button";
import PhotosSearch from "./photos-search";
import Divider from "./divider";
import PhotoNewDialog from "../context/photos/components/photo-new-dialog";
import AlbumNewDialog from "../context/albums/components/album-new-dialog";

interface MainHeaderProps extends React.ComponentProps<typeof Container> {}

export default function MainHeader({ className, ...props }: MainHeaderProps) {
  const { pathname } = useLocation();
  return (
    <Container
      as="header"
      className={cx("flex justify-between items-center gap-10 mt-9", className)}
      {...props}
    >
      <Link to="/">
        <LogoIcon className="h-5" />
      </Link>
      {pathname === "/" && (
        <>
          <PhotosSearch />

          <Divider orientation="vertical" className="h-10" />
        </>
      )}
      <div className="flex gap-3 items-center">
        <PhotoNewDialog trigger={<Button>Nova Foto</Button>} />
        <AlbumNewDialog
          trigger={<Button variant="secondary">Criar álbum</Button>}
        />
      </div>
    </Container>
  );
}
