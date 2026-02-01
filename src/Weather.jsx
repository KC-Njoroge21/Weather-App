import React from "react";
import { FaTemperatureArrowUp } from "react-icons/fa6";
import { WiHumidity } from "react-icons/wi";
import { MdWindPower } from "react-icons/md";

const Weather = (props) => {
  const { name, timezone, weather, main, sys, wind } = props.weatherData;
  return (
    <section className="w-full flex justify-center">
      <div className=" w-[60%] min-w-75 shadow-lg p-8 flex flex-col gap-5 ">
        <div>
          <h1 className="text-3xl font-semibold text-center">
            {name}, {sys.country}
          </h1>
        </div>
        <div>
          <h1 className="text-center italic font-semibold">
            {props.currentDate()}
          </h1>
        </div>
        <div className="flex justify-around gap-4 items-center ">
          <div className="flex flex-col items-center">
            <h1>Max Temp</h1>
            <h1 className="text-[25px] font-semibold">{main.temp_max} </h1>
          </div>

          <div className="flex flex-col items-center">
            <h1>Temp</h1>
            <h1 className="text-[25px] font-semibold">{main.temp}</h1>
          </div>

          <div className="flex flex-col items-center">
            <h1>Min Temp</h1>
            <h1 className="text-[25px] font-semibold">{main.temp_min}</h1>
          </div>
        </div>
         <div className="flex items-center justify-center text-[18px] font-semibold">
          {weather.map((item) => {
            return <h1>{item.description}</h1>;
          })}
        </div>
        <div className="flex justify-between">
          <div>
          <h1 className="flex items-center text-[20px] font-semibold"><span><WiHumidity size={30} /></span>: {main.humidity}%</h1>
        </div>
        <div>
          <h1 className="flex items-center text-[20px] font-semibold"><span><MdWindPower size={25} /></span>: {wind.speed}</h1>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Weather;
