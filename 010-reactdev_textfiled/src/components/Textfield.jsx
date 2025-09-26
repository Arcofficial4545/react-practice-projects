import React ,{useId} from 'react'
import FieldContext from "../context/FieldContext";
const Textfield = ({children}) => {
    const id = useId();

  return (
     <FieldContext.Provider value={id}>
      <div className="flex flex-col justify-center items-center min-h-screen bg-amber-400">
        <div className='flex flex-col justify-center items-center text-white bg-amber-950 shadow-2xl w-1/2 h-80'>
        {children}

        </div>
      </div>
    </FieldContext.Provider>
  )
}

export default Textfield
