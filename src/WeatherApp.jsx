import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'

const WeatherApp = () => {

    const [weatherInfo, setWeatherInfo] = useState( {
    city: "Bhopal",
    feelsLike: 23.41,
    humidity: 31,
    temp: 24.13,
    tempMax: 24.13,
    tempMin: 24.13,
    weather: "clear sky",
  });

  let updateInfo =(newInfo) =>{
    setWeatherInfo(newInfo)
  }


  return (
    <div className='text-center'>
       
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo} />
    </div>
  )
}

export default WeatherApp