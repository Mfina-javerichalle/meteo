import { Text, TextInput, View } from "react-native";
import { s } from "./ResultatInput.style.js";

// { defaultValue, onChangeText, unit }
export function ResultatInput({valueInput, unitInput, cityInput}) {
  return (
    <Text style={s.text}>Il fait actuellement {valueInput}{unitInput} à {cityInput} </Text>
  );
}
