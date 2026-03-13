import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='text-red-500 text-3xl font-bold p-5'>desarrollo de software</h1>
      <button className='bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={() => setCount((count) => count + 1)}>button click {count}</button>
      <p className='text-gray-500 text-lg bg-red-200 p-4'>Bienvenido a mi pagina, esto solo es una prueba
        para usar tailwind con vite, espero que funcione correctamente y pueda seguir aprendiendo sobre el desarrollo de software
      </p>
      <footer className='bg-gray-800 text-white text-center p-4'>
        <p>&copy; 2026 Mi pagina web de desarrollo. Todos los derechos reservados.</p>
      </footer>
    </>
  )
}

export default App
