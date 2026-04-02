import InputText from "./components/input-text";
import Search from "./assets/icons/search.svg?react";
import InputCheckbox from "./components/input-checkbox";
import InputSingleFile from "./components/input-single-file";

function App() {
  return (
    <main className="p-10 bg-background-primary">
      <InputText icon={Search} />
      <div>
        <InputCheckbox />
      </div>
      <hr />

      <div>
        <InputSingleFile />
      </div>
    </main>
  );
}

export default App;
