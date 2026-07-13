import Button from "@/Components/Button";
import FlipCard from "@/Components/Card";
import CarrosselHome from "@/Components/CarrosselHome";
import { useRef } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {

const scrollViewRef = useRef<ScrollView>(null);

  return (
    <ScrollView
      ref={scrollViewRef}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.text}>🏰 Bem-vindo(a) à LA VILLA DA ALEGRIA, aqui você encontrará a diversão que sua festa precisa!</Text>
      <CarrosselHome />
      <Text style={styles.text}>📌 + de 5 cidades atendidas próximas a Alpinópolis</Text>
      <Text style={styles.text}>😊 Á 3 anos fazendo sua festa mais alegre</Text>
      <Button
        label="Nossos Brinquedos"
        onPress={() => {
          scrollViewRef.current?.scrollTo({
            y: 600,
            animated: true,
          });
        }}
      />      
      </View>
      <View style={styles.section}>
        <FlipCard
          titulo="Tobogã Gigante"
          altura={8}
          largura={6}
          comprimento={10}
          descricao="Ideal para crianças de até 12 anos."
          imagem={require("../../../assets/images/Brinquedos/escorregadorGigante1.jpeg")}
        />

        <FlipCard
          titulo="Pula-Pula"
          altura={2.10}
          largura={2.05}
          descricao="Suporta entre 4 e 6 crianças ao mesmo tempo e possui rede de proteção."
          imagem={require("../../../assets/images/Brinquedos/pulapulaMedio.jpeg")}
        />

        <FlipCard
          titulo="Touro Mecâ  nico"
          altura={3}
          largura={4}
          comprimento={4}
          descricao="Suporta adultos e crianças até 100kg."
          imagem={require("../../../assets/images/Brinquedos/touroMecanico.jpeg")}
        />

        <FlipCard
          titulo="Algodão Doce"
          descricao="Algodão doce saboroso e colorido, ideal para festas infantis. Pode ser feito no copo ou no palito, conforme a preferência do cliente."
          imagem={require("../../../assets/images/Brinquedos/algodaoDoce.jpeg")}
        />

        <FlipCard
          titulo="Robô Tequileiro"
          descricao="Um robô divertido e interativo, perfeito para animar sua festa!"
          imagem={require("../../../assets/images/Brinquedos/roboTequileiro.jpg")}
        />

      </View>
      
    </View>
    </ScrollView>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    backgroundColor: "#7fb0ff",
    paddingTop: 10,
  },

  section: {
    alignItems: "center",
    marginBottom: 30,
  },

  text: {
    color: "#ffffff",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 15,
    fontFamily: "Fredoka_700Bold", //sans-serif-condensed
  },

  title:{
    color: "#ffffff",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 15,
    fontFamily: "Fredoka_700Bold", //sans-serif-condensed
  },

  link: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#342323",
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  },
});
