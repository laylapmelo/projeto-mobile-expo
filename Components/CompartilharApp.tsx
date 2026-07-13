import * as Sharing from "expo-sharing";
import { TouchableOpacity, Text } from "react-native";

export default function CompartilharApp(){

  async function compartilhar(){

    await Sharing.shareAsync(
      "Conheça nosso aplicativo de agendamento!"
    );

  }


  return(
    <TouchableOpacity onPress={compartilhar}>
      <Text>
        Compartilhar aplicativo
      </Text>
    </TouchableOpacity>
  );

}