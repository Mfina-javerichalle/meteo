// import { Text, TextInput, View } from "react-native";
// import { s } from "./InputCity.style.js";

// // { defaultValue, onChangeText, unit }
// export default function InputCity({defaultValue, onChangeText}) {
//   return (
//     <View>
//         <TextInput 
//           style={s.input}
//           placeholder="Veuillez entrer le nom d'une Métropole"
//           defaultValue={defaultValue}
//           onChangeText={setTemperatureInput}
//         />
//     </View>
//   );
// }

import { Text, TextInput, View } from "react-native";
import { s } from "./InputCity.style.js";

export default function InputCity({defaultValue, onChangeText, value}) {
  return (
    <View>
        <TextInput 
          style={s.input}
          placeholder="Veuillez entrer le nom d'une Métropole"
          defaultValue={defaultValue}
          onChangeText={onChangeText}
          value={value}
        />
    </View>
  );
}