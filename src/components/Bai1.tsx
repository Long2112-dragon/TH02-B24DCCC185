import { useState } from "react";
import axios from "axios";
import "./Bai1.css";

function Bai1() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const getWeather = async () => {
    if (!city) return alert("Nhập tên thành phố!");
    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      const current = res.data.current_condition[0];
      setWeather({
        temp: current.temp_C,
        desc: current.weatherDesc[0].value,
      });
    } catch {
      alert("Không tìm thấy thành phố!");
      setWeather(null);
    }
  };

  return (
    <div className="bai1-container">
      <h2>🌦️ Bài 1: Ứng dụng Thời tiết</h2>
      <input
        type="text"
        placeholder="Nhập tên thành phố..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Xem</button>

      {weather && (
        <div className="weather-info">
          <p>Nhiệt độ: {weather.temp}°C</p>
          <p>Trạng thái: {weather.desc}</p>
        </div>
      )}
    </div>
  );
}

export default Bai1;
