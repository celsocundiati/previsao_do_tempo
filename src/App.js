import {useState, useRef} from 'react';
import axios from "axios"
import './App.css';
import Infotempo from './componentes/infoTempo/infoTempo';
import Infotempo5dias from './componentes/infoTempo5Dias/infoTempo5Dias';

function App() {

  const [tempo, setTempo] = useState()
  const [tempo5Dias, setTempo5Dias] = useState()

  const inputRef = useRef()
  
  async function pesquisarCidade(){
    console.log(inputRef.current.value)

    const cidade = inputRef.current.value
    const passe = "5dc924f31c3476cbb11dc529fb1ecf2e"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${passe}&lang=pt_br&units=metric`
    const url5Dias = `https://api.openweathermap.org/data/2.5/forecast?q=${cidade}&appid=${passe}&lang=pt_br&units=metric`
    
    try {
      const apiInfo = await axios.get(url)
      const apiInfo5Dias = await axios.get(url5Dias)

      setTempo(apiInfo.data)
      setTempo5Dias(apiInfo5Dias.data)

      console.log(apiInfo)
      console.log(apiInfo5Dias)

    } catch (error) {
      console.log("Cidade inválida")
      alert("Cidade não encontrada. Verifique o nome digitado.")
    }


  }

  return (
    <div className="conteiner">

      <h1>Eng° Celso Huma, Previsão
        do Tempo</h1>
      <input ref={inputRef} type='text' placeholder='Digite a cidade' autoFocus/>
      <button onClick={pesquisarCidade}>Buscar</button>

      {
        tempo && tempo.weather && tempo5Dias ? (
          <>
            <Infotempo tempo={tempo} />
            <Infotempo5dias tempo5Dias={tempo5Dias} />
          </>

        ) : (
          <p className='fraseAlerta'>Digite uma cidade e clique em Buscar</p>
        )
      }

    </div>

  );
}

export default App;
