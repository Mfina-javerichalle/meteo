import { Text, View } from "react-native";
import { s } from "./Home.style";
import { requestForegroundPermissionsAsync, getCurrentPositionAsync} from "expo-location";
import { useEffect, useState } from "react";
import { MeteoAPI } from "../../api-meteo/meteo.js";
import {ButtonConvert} from "./components/ButtonConvert/ButtonConvert"
import {TemperatureDisplay} from "./components/TemperatureDisplay/TemperatureDisplay"
import InputCity from "./components/InputCity/InputCity"
import {ResultatInput} from "./components/ResultatInput/ResultatInput"

export function Home() {
  const [coords, setCoords] = useState();
  const [weather, setWeather] = useState();
  const [cityInput, setCityInput] = useState("");
  const [cityWeather, setCityWeather] = useState();
  const [searchedCity, setSearchedCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getUserCoords();
  }, []);

  useEffect(() => {
    if (coords) {
      fetchWeather(coords);
    }
  }, [coords]);

  function getUserCoords() {
    requestForegroundPermissionsAsync()
      .then(({ status }) => {
        if (status === "granted") {
          return getCurrentPositionAsync();
        } else {
          setCoords({ lat: "48.85", lng: "2.35" });
          return null;
        }
      })
      .then(location => {
        if (location) {
          setCoords({
            lat: location.coords.latitude,
            lng: location.coords.longitude,
          });
        }
      })
      .catch(error => {
        console.error("Erreur de géolocalisation", error);
        setCoords({ lat: "48.85", lng: "2.35" });
      });
  }

  function fetchWeather(coordinates) {
    MeteoAPI.fetchWeatherFromCoords(coordinates)
      .then(weatherResponse => {
        setWeather(weatherResponse);
      })
      .catch(error => {
        console.error("Erreur lors de la récupération de la météo", error);
      });
  }

  function fetchWeatherByCity(city) {
    setIsLoading(true);
    MeteoAPI.fetchWeatherFromCity(city)
      .then(weatherResponse => {
        setCityWeather(weatherResponse);
        setSearchedCity(city);
        setIsLoading(false);
      })
      .catch(error => {
        console.error("Ville non trouvée", error);
        setCityWeather(null);
        alert("Ville non trouvée. Veuillez vérifier le nom de la ville.");
        setIsLoading(false);
      });
  }

  function handleSearch() {
    if (cityInput.trim()) {
      fetchWeatherByCity(cityInput);
    } else {
      alert("Veuillez entrer un nom de ville");
    }
  }

  return (
    <View style={s.container}>
      <View style={s.workspace}>
        {/* Affichage de la météo actuelle */}
        {weather && (
          <TemperatureDisplay 
            value={weather.current_weather.temperature} 
            unit={weather.current_weather_units.temperature} 
          />
        )}
        
        <InputCity 
          onChangeText={setCityInput} 
          defaultValue={""}
          value={cityInput}
        />
        
        <ButtonConvert onPress={handleSearch} isLoading={isLoading} />
        
        {/* Affichage du résultat de la recherche */}
        {cityWeather && (
          <ResultatInput 
            valueInput={cityWeather.current_weather.temperature} 
            unitInput={cityWeather.current_weather_units.temperature} 
            cityInput={searchedCity} 
          />
        )}
      </View>
    </View>
  );
}