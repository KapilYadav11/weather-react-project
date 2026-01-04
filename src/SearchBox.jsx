import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';


const SearchBox = ({ updateInfo }) => {
    const [city, setCity] = useState("")
    const [error, setError] = useState(false)
    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;

    
    const getWeatherInfo = async () => {
    
      const response = await fetch(
      `${import.meta.env.VITE_API_URL}?q=${city}&appid=${import.meta.env.VITE_API_KEY}&units=metric`
    );
    const data = await response.json();
     if (data.cod !== 200) {
    throw new Error("City not found");
  }
    console.log(data);
    let result = {
      city:city,
      temp: data.main.temp,
      tempMin: data.main.temp_min,
      tempMax: data.main.temp_max,
      humidity: data.main.humidity,
      feelsLike: data.main.feels_like,
      weather: data.weather[0].description
    }
    console.log(result)
    return result 
 
  }

  ;

    let handleChange = (e) => {
        setCity(e.target.value)
    }

    let handleSubmit = async(e) => {
       try {
         e.preventDefault()
        console.log(city)
        setCity("")
      let newInfo =  await getWeatherInfo()
      updateInfo(newInfo)
        
       } catch (err) {
        setError(true)
        
       }
    }
  

  return (
    
    <div className='flex items-center justify-center gap-6 flex-col'>
        <h3 className='font-bold text-2xl bg-neutral-200 rounded  py-3 px-3 mt-3 mr-15 text-cyan-900'>Search for the weather</h3>
        <form onSubmit={handleSubmit}>
            <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
            <Button variant="contained" type='submit'>Search</Button>
           {error && <p className="text-red-500">No such place exists</p>}

        </form>
    </div>
  )

}

export default SearchBox