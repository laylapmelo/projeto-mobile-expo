import Button from "@/Components/Button";
import { Link, Stack, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
    <Stack.Screen options={{title: "Opa! Página não encontrada!"}}/>
      <View style= {styles.container}>
        <Text style ={styles.text}>Ops, esta página não pôde ser encontrada!</Text>
        <Link href={"/"} style = {styles.link}>
          Retornar para página inicial
        </Link>
        
        <Button 
          label="Voltar a página inicial"
          onPress={() => router.replace("/")}
        />
        {/* a pagina de pesquisa ainda não foi implementada, então o botão abaixo está comentado
        <Button
          label="Pesquisar"
          onPress={() => router.push("/search")}
        />*/}
        <Button
          label="Voltar a página anterior"
          onPress={() => router.back()}
        />  
      </View>
  </>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:"#a5c9f4",
  },

  text:{
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 15,
  },

  link: {
    fontSize: 16,
    textDecorationLine: "underline",
    color:"#EAF4FF",
    marginBottom: 30,
  }

});
