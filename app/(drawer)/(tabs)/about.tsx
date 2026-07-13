import { Image, StyleSheet, Text, View, ScrollView } from "react-native";

export default function AboutScreen() {
  return (

    <ScrollView 
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Quem Somos?
      </Text>
      <View style={styles.containerImagem}>
        <Image
          source={require("../../../assets/images/quemSomos.jpeg")}
          style={styles.imagem}
        />
      </View>
      <Text style={styles.text}>
          A La Villa da Alegria é administrada por três sócios que compartilham o 
          mesmo objetivo: oferecer um atendimento de qualidade e proporcionar momentos 
          de diversão e alegria para cada cliente. Cada um contribuindo com suas 
          habilidades e experiência, atuando em áreas como atendimento, organização 
          dos eventos e gestão da empresa. Juntos, trabalham com dedicação, 
          responsabilidade e compromisso para garantir que cada festa seja 
          realizada com segurança, qualidade e excelência. A La Villa da 
          Alegria é uma empresa especializada na locação de brinquedos e 
          atrações para festas e eventos, dedicada a transformar momentos 
          especiais em lembranças inesquecíveis. Há 3 anos levando diversão, 
          segurança e entretenimento para crianças e famílias, oferecendo 
          brinquedos de qualidade e um atendimento atencioso em cada etapa.      
        </Text>
      <View style={styles.card}>
        <Text style={styles.subtitle}>Nossa Missão</Text>
        <Text style={styles.textCard}>
          Nossa missão é proporcionar momentos de diversão, segurança e alegria, 
          oferecendo brinquedos e serviços de qualidade para tornar cada festa uma 
          experiência inesquecível para as crianças e suas famílias.
        </Text>

        <Text style={styles.subtitle}>Nossa Visão</Text>
        <Text style={styles.textCard}>
          Ser reconhecida como a principal empresa de locação de brinquedos e 
          entretenimento infantil da região, nos destacando pela excelência no
          atendimento, inovação e compromisso com a satisfação dos nossos clientes.
        </Text>
        <Text style={styles.subtitle}>Nossos Valores</Text>
        <Text style={styles.textCard}>
          Na La Villa da Alegria, acreditamos que a diversão deve caminhar sempre 
          ao lado da segurança e da qualidade. Valorizamos o respeito a honestidade 
          e a transparência em cada atendimento, buscando construir relações de confiança 
          com nossos clientes. 
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#7fb0ff",
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 10,
    marginTop: 5,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A2E",
    textAlign: "left",
    width: "100%",
    marginTop: 15,
    marginBottom: 5,
  },

  containerImagem: {
  width: 220,
  height: 220,
  overflow: "hidden",
  borderRadius: 12,
  marginBottom: 20,
  alignSelf: "center",
  },

  imagem: {
    width: "100%",
    height: 280,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#4A90E2",
  },

  text: {
    fontSize: 16,
    color: "#ffffff",
    marginBottom: 12,
    lineHeight: 24,
    textAlign: "justify",
  },

  textCard: {
    fontSize: 16,
    color: "#000000",
    marginBottom: 12,
    lineHeight: 24,
    textAlign: "justify",
  },

});