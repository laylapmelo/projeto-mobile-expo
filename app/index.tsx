import { router } from "expo-router";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc
} from "firebase/firestore";
import React, { useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "./FirebaseConfig";

export default function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signIn = async () => {

  try {

    const resultado = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );


    const uid = resultado.user.uid;


    const usuarioRef = doc(
      db,
      "usuarios",
      uid
    );


    const usuarioSnap = await getDoc(usuarioRef);



    if(usuarioSnap.exists()){

      const dados = usuarioSnap.data();



      if(dados.tipo === "admin"){

        router.replace("/(drawer)/admin");


      }else{

        router.replace("/(drawer)/(tabs)");

      }


    }else{

      Alert.alert(
        "Erro",
        "Usuário sem perfil cadastrado."
      );

    }



  } catch(error:any){

    Alert.alert(
      "Erro",
      error.message
    );

  }

};
  const signUp = async () => {
  try {

    const resultado = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );


    const uid = resultado.user.uid;


    await setDoc(
      doc(db, "usuarios", uid),
      {
        email: email,
        tipo: "cliente",
      }
    );


    router.replace("/(drawer)/(tabs)");


  } catch (error:any) {

    console.log(error);

    Alert.alert(
      "Falha ao criar conta",
      error.message
    );

  }
};

 return (
  <SafeAreaView style={styles.container}>

    <View style={styles.card}>

      <Image
        source={require("../assets/images/logo.jpg")}
        style={styles.logo}
      />

      <Text style={styles.title}>
        Login
      </Text>

      <TextInput
        style={styles.textInput}
        placeholder="email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.textInput}
        placeholder="senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={signIn}
      >
        <Text style={styles.buttonText}>
          Logar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={signUp}
      >
        <Text style={styles.buttonText}>
          Criar conta
        </Text>
      </TouchableOpacity>

    </View>

  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#7FB0FF",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  textInput: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  secondaryButton: {
    backgroundColor: "#34C759",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  card: {
  backgroundColor: "#fff",
  borderRadius: 20,
  padding: 25,
  paddingTop: 70,
  width: "90%",
  alignSelf: "center",

  elevation: 5,
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 10,
  zIndex: 1,
},

logo: {
  width: 110,
  height: 110,
  borderRadius: 55,

  position: "absolute",
  top: -55,
  alignSelf: "center",

  borderWidth: 4,
  borderColor: "#fff",

  zIndex: 10,
},

});
