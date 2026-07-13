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

export default function Agendamento() {
  const auth = getAuth();
  const user = auth.currentUser;

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");
  const [dataEvento, setDataEvento] = useState("");
  const [tipoEvento, setTipoEvento] = useState("");
  const [outroEvento, setOutroEvento] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const [brinquedos, setBrinquedos] = useState<string[]>([]);

  const listaBrinquedos = [
    "Tobogã",
    "Touro Mecânico",
    "Futebol de Sabão",
    "Pula-pula",
  ];

  const selecionarBrinquedo = (nomeBrinquedo: string) => {
    if (brinquedos.includes(nomeBrinquedo)) {
      setBrinquedos(
        brinquedos.filter((item) => item !== nomeBrinquedo)
      );
    } else {
      setBrinquedos([
        ...brinquedos,
        nomeBrinquedo,
      ]);
    }
  };

  const enviarFormulario = async () => {
    if (!user) {
      Alert.alert(
        "Erro",
        "Faça login para solicitar um orçamento."
      );
      return;
    }

    if (
      !nome.trim() ||
      !telefone.trim() ||
      !cidade.trim() ||
      !dataEvento.trim() ||
      !tipoEvento ||
      brinquedos.length === 0
    ) {
      Alert.alert(
        "Campos obrigatórios",
        "Preencha todos os campos obrigatórios."
      );
      return;
    }

    if (
      tipoEvento === "Outro" &&
      !outroEvento.trim()
    ) {
      Alert.alert(
        "Campo obrigatório",
        "Informe qual é o evento."
      );
      return;
    }

    try {
      await addDoc(
        collection(db, "orcamentos"),
        {
          nome,
          telefone,
          cidade,
          dataEvento,

          tipoEvento:
            tipoEvento === "Outro"
              ? outroEvento
              : tipoEvento,

          brinquedos,

          observacoes,

          userId: user.uid,

          createdAt:
            new Date().toISOString(),

            status: "Pendente",
        }
      );

      Alert.alert(
        "Sucesso",
        "Solicitação enviada!"
      );

      setNome("");
      setTelefone("");
      setCidade("");
      setDataEvento("");
      setTipoEvento("");
      setOutroEvento("");
      setObservacoes("");
      setBrinquedos([]);
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível enviar o formulário."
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
          Solicitar Orçamento
        </Text>

        <Text style={styles.label}>
          Nome *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>
          Telefone *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="(35) 99999-9999"
          keyboardType="phone-pad"
          value={telefone}
          onChangeText={setTelefone}
        />

        <Text style={styles.label}>
          Cidade *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Digite sua cidade"
          value={cidade}
          onChangeText={setCidade}
        />

        <Text style={styles.label}>
          Tipo de Evento *
        </Text>

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={tipoEvento}
            onValueChange={(value) =>
              setTipoEvento(value)
            }
          >
            <Picker.Item
              label="Selecione um evento"
              value=""
            />

            <Picker.Item
              label="Aniversário Infantil"
              value="Aniversário Infantil"
            />

            <Picker.Item
              label="Aniversário Adulto"
              value="Aniversário Adulto"
            />

            <Picker.Item
              label="Casamento"
              value="Casamento"
            />

            <Picker.Item
              label="Outro"
              value="Outro"
            />
          </Picker>
        </View>

        {tipoEvento === "Outro" && (
          <TextInput
            style={styles.input}
            placeholder="Informe qual é o evento" 
          />
        )}        
        <Text style={styles.label}>
          Brinquedos Desejados *
        </Text>

        {listaBrinquedos.map((item) => (
          <Pressable
            key={item}
            style={styles.checkboxRow}
            onPress={() =>
              selecionarBrinquedo(item)
            }
          >
            <View
              style={[
                styles.checkbox,
                brinquedos.includes(item) &&
                  styles.checkboxSelected,
              ]}
            >
              {brinquedos.includes(item) && (
                <Text style={styles.check}>
                  ✓
                </Text>
              )}
            </View>

            <Text style={styles.checkboxLabel}>
              {item}
            </Text>
          </Pressable>
        ))}

        <Text style={styles.label}>
          Data do Evento *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ex.: 25/12/2026"
          value={dataEvento}
          onChangeText={setDataEvento}
        />

        <Text style={styles.label}>
          Observações
        </Text>

        <TextInput
          style={[
            styles.input,
            styles.textArea,
          ]}
          placeholder="Descreva detalhes da festa, quantidade de convidados, horário, local..."
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          value={observacoes}
          onChangeText={setObservacoes}
        />

        <View style={styles.buttonContainer}>
          <Button
            label="Enviar Solicitação"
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

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 22,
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

  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  checkboxSelected: {
    backgroundColor: "#4A90E2",
  },

  check: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  checkboxLabel: {
    fontSize: 16,
    color: "#333355",
  },

  textArea: {
    height: 120,
    textAlignVertical: "top",
  },

  buttonContainer: {
    marginTop: 20,
    alignItems: "center",
  },
});
