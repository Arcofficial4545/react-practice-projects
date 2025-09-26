import React from 'react';
import { useFieldContext } from "../context/FieldContext";const Label = ({children}) => {
    const id = useFieldContext()
return <label className='text-2xl' htmlFor={id}>{children}</label>; 
}

export default Label;


