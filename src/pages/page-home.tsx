import Container from "../components/container";
import AlbumsFilter from "../context/albums/components/albums-filter";

import PhotoList from "../context/components/photos-list";

export default function PageHome() {
  return (
    <Container>
      <AlbumsFilter
        albums={[
          { id: "12", title: "Album - 1" },
          { id: "123", title: "Album - 2" },
          { id: "1234", title: "Album - 3" },
        ]}
      />
      <PhotoList
        photos={[
          {
            id: "1234",
            title: "Primeira foto",
            imageId: "pordosol.png",
            albums: [
              { id: "1234", title: "Album - 1" },
              { id: "1234", title: "Album - 2" },
              { id: "1234", title: "Album - 3" },
            ],
          },
          {
            id: "12",
            title: "Primeira foto",
            imageId: "pordosol.png",
            albums: [
              { id: "1234", title: "Album - 1" },
              { id: "1234", title: "Album - 2" },
              { id: "1234", title: "Album - 3" },
            ],
          },
        ]}
      />
    </Container>
  );
}
