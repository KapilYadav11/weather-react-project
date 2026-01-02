import 'remixicon/fonts/remixicon.css'
const InfoBox = () => {
  let info = {
    feelsLike: 23.41,
    humidity: 31,
    temp: 24.13,
    tempMax: 24.13,
    tempMin: 24.13,
    weather: "clear sky",
  };
  return (
    <div className="flex justify-center mt-8   ">
      <div className="flex  flex-col gap-3">
        <div className="px-14">
          <h1 className="font-bold text-2xl active:scale-95 cursor-pointer transform hover:-translate-y-1 hover:shadow-lg transition-all duration-400 ease-out rounded text-gray-600">Atmos <span className='text-red-400'> Snapshot </span> Hub<span className='hover:bg-orange-200 rounded-2xl hover:scale-125  duration-300 ease-in-out'><i className="ri-sun-line"></i></span></h1>
        </div>
        <div className="h-90 w-90 px-4 py-2 bg-neutral-100 rounded-2xl transform hover:translate-x-2 hover:-translate-y-2 hover:-translate-x-2 hover:translate-y-2 transition-all duration-600 ease-out hover:shadow-xl flex flex-col gap-4 relative group overflow-hidden" >
          <h3 className='font-semibold text-md bg-gradient-to-b from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg'>Feels like:</h3>
          <h3 className='font-semibold text-md'>Humidity</h3>
          <h3 className='font-semibold text-md bg-gradient-to-b from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg'>Temp:</h3>
          <h3 className='font-semibold text-md'>TempMax:</h3>
          <h3 className='font-semibold text-md bg-gradient-to-b from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg'>TempMin:</h3>
          <h3 className='font-semibold text-md'>Weather:</h3>
        </div>
      </div>
    </div>
  );
};

export default InfoBox;
