import Textfield from "./components/Textfield";
import Label from "./components/Label";
import Input from "./components/Input";

export default function App() {
  return (
    <>
      <Textfield  >
        <Label>First name</Label>
        <Input placeholder="Enter your first name"/>
      </Textfield>
    </>
  );
}
