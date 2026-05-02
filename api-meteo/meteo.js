
export class MeteoAPI {
  static fetchWeatherFromCoords(coords) {
    return fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&daily=weathercode,temperature_2m_max,sunrise,sunset,windspeed_10m_max&timezone=auto&current_weather=true`
    )
      .then(response => response.json())
      .then(data => data);
  }

  // Nouvelle fonction pour chercher la météo par nom de ville
  static fetchWeatherFromCity(city) {
    // 1. D'abord, récupère les coordonnées de la ville
    return fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`
    )
      .then(response => response.json())
      .then(geoData => {
        if (!geoData.results || geoData.results.length === 0) {
          throw new Error("Ville non trouvée");
        }
        
        const { latitude, longitude, name } = geoData.results[0];
        
        // 2. Ensuite, récupère la météo pour ces coordonnées
        return this.fetchWeatherFromCoords({ 
          lat: latitude, 
          lng: longitude 
        }).then(weatherData => {
          // 3. Ajoute le nom de la ville aux données météo
          weatherData.city_name = name;
          return weatherData;
        });
      });
  }
}