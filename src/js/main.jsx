import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'
import Home from './components/Home';
let timer = 0
let decena = 0
let centena = 0
let uniMillar = 0
let decMillar = 0
let cenMillar =0

const root = ReactDOM.createRoot(document.getElementById('root'))

setInterval(() => {
  if(timer == 10) {
    decena++
    timer = 0
  }

  if (decena == 10) {
    centena++
    decena = 0
  }

  if (centena == 10) {
    uniMillar++
    centena = 0
  }

  if (uniMillar == 10) {
     decMillar++
     uniMillar = 0
  }


// components


root.render(
  <React.StrictMode>
    <Home timer={timer} decena={decena} centena={centena} uniMillar={uniMillar} decMillar={decMillar} cenMillar={cenMillar} />
  </React.StrictMode>,
)
timer++

}, 1000)
