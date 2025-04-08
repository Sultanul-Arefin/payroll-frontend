import React from 'react'
import BeatLoader from "react-spinners/BeatLoader";

export default function Loader() {
  return (
    <div className='min-h-[80vh] w-full flex justify-center items-center'>
    <BeatLoader
        color="#000080"
        size={16}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  )
}
