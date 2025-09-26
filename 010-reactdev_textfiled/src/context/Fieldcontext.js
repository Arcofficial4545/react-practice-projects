import { createContext, useContext } from "react";

const FieldContext = createContext();

export function useFieldContext() {
  return useContext(FieldContext);
}

export default FieldContext;
