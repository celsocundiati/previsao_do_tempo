import "./infoTempo.css"

function Infotempo({ tempo }) {

    return(
        <div className="tempoConteiner">
            <h2>{tempo.name}</h2>

            <div className="tempoInfo">
                <img src={`http://openweathermap.org/img/wn/${tempo.weather[0].icon}.png`} alt="Ícone do tempo" />
                <p className="temperatura">{Math.round(tempo.main.temp)} °C</p>
            </div> 

            <p className="descricao">{tempo.weather[0].description}</p>

            <div className="detalhes">
                <p>Sensação Térmica:{Math.round(tempo.main.feels_like)}</p>
                <p>Umidade:{tempo.main.humidity}</p>
                <p>Pressão:{tempo.main.pressure}</p>
            </div>
            
        </div>
    )

}

export default Infotempo