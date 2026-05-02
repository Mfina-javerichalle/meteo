import { StyleSheet } from "react-native";

const s = StyleSheet.create({
  container : {
    flex:1,
    padding:20
  
  },
  workspace : {
    height: 450,
    alignItems:"centrer",
    justifyContent: "space-evenly"
    
  },
  meteo_basic: {
    flex: 2,
  },
  searchbar_container: {
    flex: 2,
  },
  meteo_advanced: {
    flex: 1,
  },
});

export { s };
