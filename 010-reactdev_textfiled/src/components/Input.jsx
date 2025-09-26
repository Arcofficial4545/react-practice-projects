
import React from "react";
import { useFieldContext } from "../context/FieldContext";

export default function Input(props) {
  const id = useFieldContext();
  return <input className='text-white rounded-md border border-gray-300 px-3 py-2 my-9 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'  
  id={id} type="text" {...props}
  
  />;
}
