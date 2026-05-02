import { Text } from "react-native";
import { s } from "./TemperatureDisplay.style.js";
export function TemperatureDisplay({value, unit, city}) {
  return (
    <Text style={s.text}>Il fait actuellement {value}{unit} où vous êtes </Text>
  );
}
