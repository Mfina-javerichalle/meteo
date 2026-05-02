import { Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { s } from "./ButtonConvert.style.js";

export function ButtonConvert({ onPress, isLoading }) {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={s.button}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text style={s.text}>
          Afficher la météo
        </Text>
      )}
    </TouchableOpacity>
  );
}