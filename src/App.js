import { useState } from "react";
import "./App.css";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [error, seterror] = useState("");
  const apiKey = "8d70be3dd2320d447aa1d863927ba3cb";

  const getWeather = () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
      .then((res) => {
        if (res.ok) {
          seterror("");
          return res.json();
        } else {
          seterror("City not found");
          return null;
        }
      })
      .then((data) => setWeather(data));
  };

  return (
    <>
      <div className="body">
        <div className="container">
          <div className="main">
            
              <h1 >🌤 Weather App</h1>
              <div className="inputdata">
               <Form.Control type="text" placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)} size="md"/>
              <Button variant="warning" onClick={getWeather} size="md">Get weather</Button>
              </div>
             
              {weather && (
                <div style={{ marginTop: "20px" }}>
                  <h2>
                    {weather.name} , {weather.sys.country}
                  </h2>
                  <p  style={{fontSize:"50px"}}>🌡 {weather.main.temp}°C</p>
                  <p  style={{color:"red"}}>💨 {weather.wind.speed} m/s</p>
                  <p>☁ {weather.weather[0].description} </p>
                </div>
              )}

              <p style={{ color: "red", marginTop: "20px" }}>{error}</p>
          
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
