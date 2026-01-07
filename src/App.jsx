import React, { useEffect, useState } from "react";
import Weather from "./Weather";

const App = () => {
  const [city, setCity] = useState("Nairobi");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
   const API_KEY = 'd6fdfd0d85b8db68f7e0c362e5d1c152';

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      setWeatherData(data);
      setLoading(false);
      console.log(data)
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-3xl font-semibold text-center">Loading...</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city) {
      // handle alert
      
    } else {
      fetchData();
      setCity('')
    }
  };

  const currentDate = () => {
    return (new Date().toLocaleDateString('en-us', {
      weekday: 'long',
      month: 'long',
      day: "numeric",
      year: 'numeric'
    }))


  }

  return (
    <section>
      <div className="flex flex-col gap-6 p-8">
        <div className="flex flex-col items-center ">
          <h1 className="text-[30px] font-semibold">Weather App</h1>
          <div className="h-1 w-38 bg-amber-500"></div>
        </div>
        <form action="" onSubmit={handleSubmit}>
          <div className="w-full flex justify-center gap-6 ">
            <input
              className="w-[70%] p-2 border border-gray-300 rounded-lg outline-0"
              type="text"
              placeholder="Enter City Name"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
              }}
            />
            <button className="py-2 px-6 rounded-lg bg-black text-white font-semibold text-[18px] cursor-pointer">
              Search
            </button>
          </div>
        </form>
        {
          weatherData === null ? null : <Weather weatherData={weatherData} currentDate={currentDate} />
        }
      </div>
    </section>
  );
};

export default App;
