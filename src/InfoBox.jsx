import "remixicon/fonts/remixicon.css";
const InfoBox = ({ info }) => {
  
  return (
    <div className="flex justify-center mt-8">
      <div className="flex w-fit h-auto flex-col gap-3 max-w-md">
        <div className="px-14">
          <h1 className="font-bold text-2xl active:scale-95 cursor-pointer transform hover:-translate-y-1 hover:shadow-lg transition-all duration-400 ease-out rounded text-gray-600 group">
            Atmos <span className="text-red-400">Snapshot</span> Hub
            <span className="ml-2 inline-block hover:bg-orange-200 rounded-2xl hover:scale-125 duration-300 ease-in-out group-hover:translate-x-1">
              <i className="ri-sun-line"></i>
            </span>
          </h1>
        </div>
        <div className="w-full flex text-center md:w-96 h-auto min-h-[320px] px-6 py-4 bg-neutral-100 rounded-2xl transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 ease-out flex flex-col gap-3 relative group overflow-hidden">
          <h3 className="font-semibold text-lg bg-gradient-to-r from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg">
            City:{" "}
            <span className="text-black font-bold">
              {info.city }
            </span>
          </h3>

          <h3 className="font-semibold text-lg bg-gradient-to-r from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg">
            Feels like:{" "}
            <span className="text-black font-bold">{info.feelsLike}°C</span>
          </h3>
          <h3 className="font-semibold text-lg">
            Humidity:{" "}
            <span className="text-black font-bold">{info.humidity}%</span>
          </h3>
          <h3 className="font-semibold text-lg bg-gradient-to-r from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg">
            Temp: <span className="text-black font-bold">{info.temp}°C</span>
          </h3>
          <h3 className="font-semibold text-lg">
            TempMax:{" "}
            <span className="text-black font-bold">{info.tempMax}°C</span>
          </h3>
          <h3 className="font-semibold text-lg bg-gradient-to-r from-blue-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg">
            TempMin:{" "}
            <span className="text-black font-bold">{info.tempMin}°C</span>
          </h3>
          <h3 className="font-semibold text-lg">
            Weather:{" "}
            <span className="text-black font-bold">{info.weather}</span>
          </h3>

          <img
            src="https://images.unsplash.com/photo-1722858343990-1604f540c15d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww"
            className="w-full h-32 object-cover rounded-xl shadow-md"
            alt={info.weather}
          />

          <p className="text-sm text-gray-700 leading-relaxed mt-auto pb-2">
            The weather can be described as{" "}
            <span className="font-medium text-gray-900">{info.weather}</span>{" "}
            and feels like {info.feelsLike}°C.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoBox;
