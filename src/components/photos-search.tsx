import InputText from "./input-text";
import SearchIcon from "../assets/icons/search.svg?react";
import { useState } from "react";
import { debounce } from "../helpers/utils";
import React from "react";

export default function PhotosSearch() {
  const [inputValue, setInputValue] = useState("");

  const debounceSetValue = React.useCallback(
    debounce(
      (value: string) => console.log(`Valor com debounce ${value}`),
      200,
    ),
    [],
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    console.log("campo de texto", value);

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
