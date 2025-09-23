import Countries from './components/countries'
import './App.css'
import { Suspense } from 'react'

function App() {

  const countriesApi = fetch('https://openapi.programming-hero.com/api/all')
    .then(res => res.json())
  return (
    <>
      <h1>Show All Countries Name</h1>
      <Suspense fallback={<h3>countries loading....</h3>}>
        <Countries countries = {countriesApi}></Countries>
      </Suspense>
    </>
  )
}

export default App
