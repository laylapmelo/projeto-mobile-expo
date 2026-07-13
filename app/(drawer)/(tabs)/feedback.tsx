import Button from "@/Components/Button";
import { Picker } from "@react-native-picker/picker";
import { getAuth } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import React, { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { db } from "../../FirebaseConfig";

export default function Feedback() {
  const auth = getAuth();
  const user = auth.currentUser;
const [categoria, setCategoria] = useState("");
const [satisfacao, setSatisfacao] = useState("");
const [comentario, setComentario] = useState("");
const [melhoria, setMelhoria] = useState("");
const [recomendaria, setRecomendaria] = useState("");

const categorias = [
  "Atendimento",
  "Brinquedos",
  "Organização do evento",
  "Equipe",
  "Pontualidade",
  "Preço",
  "Experiência geral",
];


const emojis = [
  "😡",
  "😕",
  "😐",
  "🙂",
  "😍",
];


const enviarFormulario = async () => {

  if (!user) {
    Alert.alert(
      "Erro",
      "Faça login para enviar um feedback."
    );
    return;
  }


  if(
    !categoria ||
    !satisfacao ||
    !comentario.trim()
  ){
    Alert.alert(
      "Campos obrigatórios",
      "Preencha os campos necessários."
    );
    return;
  }


  try{

    await addDoc(
      collection(db,"feedbacks"),
      {
        categoria,
        satisfacao,
        comentario,
        melhoria,
        recomendaria,
        userId:user.uid,
        createdAt:new Date().toISOString()
      }
    );


    Alert.alert(
      "Obrigado!",
      "Seu feedback foi enviado."
    );


    setCategoria("");
    setSatisfacao("");
    setComentario("");
    setMelhoria("");
    setRecomendaria("");


  }catch(error){

    console.log(error);

    Alert.alert(
      "Erro",
      "Não foi possível enviar."
    );
  }

};

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

    <View style={styles.card}>

    <Text style={styles.title}>
      Avalie sua experiência 💙
    </Text>

    <Text style={styles.label}>
      O que você gostaria de avaliar?
    </Text>

    <View style={styles.pickerContainer}>

    <Picker
    selectedValue={categoria}
    onValueChange={(value)=>setCategoria(value)}
    >

    <Picker.Item
    label="Selecione"
    value=""
    />

    {categorias.map(item=>(
    <Picker.Item
    key={item}
    label={item}
    value={item}
    />
    ))}

    </Picker>

    </View>

    <Text style={styles.label}>
    Como foi sua experiência?
    </Text>

    <View style={styles.emojis}>

    {emojis.map(item=>(

    <Pressable
    key={item}
    onPress={()=>setSatisfacao(item)}
    >

    <Text style={{
    fontSize:35,
    opacity:satisfacao===item?1:0.5
    }}>
    {item}
    </Text>

    </Pressable>

    ))}

    </View>

    <Text style={styles.label}>
    Envie seu feedback
    </Text>

    <TextInput

    style={[
    styles.input,
    styles.textArea
    ]}

    placeholder="Conte como foi sua experiência..."

    multiline

    value={comentario}

    onChangeText={setComentario}

    />

    <Text style={styles.label}>
    O que podemos melhorar?
    </Text>


    <TextInput

    style={[
    styles.input,
    styles.textArea
    ]}

    placeholder="Deixe sua sugestão..."

    multiline

    value={melhoria}

    onChangeText={setMelhoria}

    />

    <Text style={styles.label}>
    Você contrataria novamente?
    </Text>

    <View style={styles.recomendacao}>

    {["Sim","Talvez","Não"].map(item=>(

    <Pressable
    key={item}
    onPress={()=>setRecomendaria(item)}
    style={{
    padding:10,
    borderRadius:10,
    backgroundColor:
    recomendaria===item
    ?
    "#4A90E2"
    :
    "#DDD"
    }}
    >

    <Text>
    {item}
    </Text>

    </Pressable>

    ))}


    </View>

        <View style={styles.buttonContainer}>
          <Button
            label="Enviar Feedback"
            onPress={enviarFormulario}
          />
        </View>
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({  
  container: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#7FB0FF",
  },

  emojis:{
  flexDirection:"row",
  justifyContent:"space-around",
  marginVertical:15,
},

recomendacao:{
  flexDirection:"row",
  justifyContent:"space-around",
  marginBottom:20,
},

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 22,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#214067",
    textAlign: "center",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#214067",
    marginTop: 12,
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DDE3EE",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333355",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,

    marginBottom: 10,
  },

  pickerContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#DDE3EE",
    marginBottom: 12,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },

  textArea: {
    height: 120,
    textAlignVertical: "top",
  },

  buttonContainer:{
    marginTop:20,
    alignItems:"center",
  },
});
