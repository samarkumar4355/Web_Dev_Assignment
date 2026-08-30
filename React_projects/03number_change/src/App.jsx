import { useState } from "react"

function App() {
  const [number, setNumber] = useState(0)

  return (
    <div className="bg-black h-screen flex flex-col justify-center items-center gap-5">

      <div className="flex justify-center items-center h-60 w-80 bg-red-500 rounded-2xl">
        {number}
      </div>

      <div className="flex gap-5">

      <button
        className="bg-white text-black py-2 px-4 rounded"
        onClick={() => setNumber(number + 1)}
      >
        Increase
      </button>

      <button
        className="bg-white text-black py-2 px-4 rounded"
        onClick={() => setNumber(number - 1)}
      >
        Decrease
      </button>

      </div>

    </div>
  )
}

export default App