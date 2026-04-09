import InputText from "./input-text";
import SearchIcon from "../assets/icons/search.svg?react";
import { useState } from "react";
import { debounce } from "../helpers/utils";
import React from "react";
import usePhotos from "../context/photos/hooks/use-photos";

export default function PhotosSearch() {
  const [inputValue, setInputValue] = useState("");
  const { filters } = usePhotos();

  const debounceSetValue = React.useCallback(
    debounce((value: string) => filters.setQ(value), 400),
    [filters.setQ],
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setInputValue(e.target.value);
    debounceSetValue(value);
  }

  return (
    <InputText
      icon={SearchIcon}
      placeholder="Buscar fotos"
      className="flex-1"
      value={inputValue}
      onChange={(e) => handleChange(e)}
    />
  );
}
