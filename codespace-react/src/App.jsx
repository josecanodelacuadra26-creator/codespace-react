import MostrarOcultar from './components/MostrarOcultar'
import GenerosSelect from './components/GenerosSelect'
import './App.css'

const generos = [
  'Acción',
  'Aventura',
  'Ciencia ficción',
  'Comedia',
  'Drama',
  'Fantasía',
  'Horror',
  'Misterio',
  'Musical',
  'Romance',
  'Suspense',
  'Thriller',
]

function App() {
  return (
    <>
      <h1>Mi app React</h1>
      <GenerosSelect options={generos} />
      <MostrarOcultar />
    </>
  )
}

export default App
