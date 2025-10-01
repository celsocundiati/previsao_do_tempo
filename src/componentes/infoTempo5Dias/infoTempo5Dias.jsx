import "./infoTempo5Dias.css"

function Infotempo5dias({ tempo5Dias }) {

    let dailyForecast = {

    }

    for(let forecast of tempo5Dias.list){
        const data = new Date(forecast.dt * 1000).toLocaleDateString()

        if(!dailyForecast[data]){
            dailyForecast[data] = forecast
        }
    }

    const cincoDias = Object.values(dailyForecast).slice(1, 6)
    console.log(cincoDias)
    console.log(cincoDias.length)

    function convertData(data){
        const novaData = new Date(data.dt * 1000).toLocaleDateString('pt-BR', {weekday:'long', day:'2-digit'})

        return novaData
    }

    return(
        <div className="tempoConteiner">
            <h3>Previsão Próximos Dias</h3>
            
            <div className="listaDias">

                { cincoDias.map( forecast => (
                    <div key={forecast.dt} className="box">

                        <div className="listaItem">
                            <p className="dia">{convertData(forecast)}</p>
                            <img src={`http://openweathermap.org/img/wn/${forecast.weather[0].icon}.png`} alt="Ícone do tempo" />
                            <p className="desc">{forecast.weather[0].description}</p>
                            <p className="#">{Math.round(forecast.main.temp_min)}°C min / {Math.round(forecast.main.temp_min)}°C max</p>
                        </div> 
                
                    </div>
                ))
                }

            </div>
        </div>
    )

}

export default Infotempo5dias