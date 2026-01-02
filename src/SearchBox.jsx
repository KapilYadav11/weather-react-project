import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
const SearchBox = () => {
    const [city, setCity] = useState("")
    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;

    
    const getWeatherInfo = async () => {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}?q=${city}&appid=${import.meta.env.VITE_API_KEY}&units=metric`
    );
    const data = await response.json();
    console.log(data);
    let result = {
      temp: data.main.temp,
      tempMin: data.main.temp_min,
      tempMax: data.main.temp_max,
      humidity: data.main.humidity,
      feelsLike: data.main.feels_like,
      weather: data.weather[0].description
    }
    //console.log(result)
  };

    let handleChange = (e) => {
        setCity(e.target.value)
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(city)
        setCity("")
        getWeatherInfo()
    }

  return (
    
    <div className='flex items-center justify-center gap-6 flex-col'>
        <h3 className='font-bold text-2xl bg-neutral-200 rounded  py-3 px-3 mt-3 mr-15 text-cyan-900'>Search for the weather</h3>
        <form onSubmit={handleSubmit}>
            <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
            <Button variant="contained" type='submit'>Search</Button>
        </form>
    </div>
  )
}

export default SearchBox