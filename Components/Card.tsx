import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

interface FlipCardProps {
  titulo: string;
  altura?: number;
  largura?: number;
  comprimento?: number;
  descricao: string;
  imagem: ImageSourcePropType;
}

export default function FlipCard({
  titulo,
  altura,
  largura,
  comprimento,
  descricao,
  imagem,
}: FlipCardProps) {

  const [virado, setVirado] = useState(false);

  const animacao = useRef(
    new Animated.Value(0)
  ).current;


  const tap = Gesture.Tap()
    .runOnJS(true)
    .onEnd(() => {
      setVirado((estado) => !estado);
    });


  useEffect(() => {
    Animated.timing(animacao, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);


  return (
    <GestureDetector gesture={tap}>
      <Animated.View
        style={[
          styles.card,
          {
            opacity: animacao,
            transform: [
              {
                translateY: animacao.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0],
                }),
              },
            ],
          },
        ]}
      >

        {virado ? (
          <>
            <Text style={styles.titulo}>
              {titulo}
            </Text>

            <Text style={styles.subtitulo}>
              Descrição do Produto:
            </Text>

            {altura && (
              <Text style={styles.texto}>
                Altura: {altura} Metros
              </Text>
            )}

            {largura && (
              <Text style={styles.texto}>
                Largura: {largura} Metros
              </Text>
            )}

            {comprimento && (
              <Text style={styles.texto}>
                Comprimento: {comprimento} Metros
              </Text>
            )}

            <Text style={styles.descricao}>
              {descricao}
            </Text>

            <Text style={styles.rodape}>
              Toque para voltar
            </Text>
          </>

        ) : (

          <>
            <Image
              source={imagem}
              style={styles.imagem}
              resizeMode="cover"
            />

            <Text style={styles.titulo}>
              {titulo}
            </Text>

            <Text style={styles.rodape}>
              Toque para saber mais
            </Text>
          </>

        )}

      </Animated.View>
    </GestureDetector>
  );
}


const styles = StyleSheet.create({

  card: {
    width: 280,
    height: 330,
    backgroundColor: "#d0dff4",
    borderRadius: 20,
    padding: 15,
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 15,
    elevation: 6,
    backfaceVisibility: "hidden",
  },

  imagem: {
    width: "100%",
    height: 200,
    borderRadius: 15,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "left",
    width: "100%",
  },

  texto: {
    fontSize: 16,
    textAlign: "left",
    width: "100%",
  },

  descricao: {
    fontSize: 16,
    textAlign: "left",
    width: "100%",
    lineHeight: 22,
    marginTop: 8,
  },

  rodape: {
    color: "#777",
    fontSize: 14,
  },

});