import { doc, getDoc, setDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { db } from "../app/FirebaseConfig";

type Props = {
  data: { label: string; value: string }[];
  saveAt: string;
  onChoose?: (value: string) => void;
};

export default function DropdownComponent({ data, saveAt, onChoose }: Props) {
  const [value, setValue] = useState("");
  const [isFocus, setIsFocus] = useState(false);

  const update = async (value: string) => {
    try {
      const selectedColorRef = doc(db, "settings", saveAt);
      await setDoc(selectedColorRef, { value }, { merge: true });
      onChoose?.(value);
    } catch (error) {
      console.log("Erro ao salvar cor no Firestore", error);
    }
  };

  const loadSavedValue = async () => {
    try {
      const selectedColorRef = doc(db, "settings", saveAt);
      const selectedColorSnap = await getDoc(selectedColorRef);
      if (selectedColorSnap.exists()) {
        const data = selectedColorSnap.data();
        setValue(data.value ?? "");
      }
    } catch (error) {
      console.log("Erro ao carregar valor do Firestore", error);
    }
  };

  useEffect(() => {
    loadSavedValue();
  }, [saveAt]);

  const renderLabel = () => {
    if (value || isFocus) {
      return <Text style={[styles.label, isFocus && { color: "blue" }]}></Text>;
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {renderLabel()}
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? "Selecione" : "..."}
        searchPlaceholder="Selecione"
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setValue(item.value);
          setIsFocus(false);
          update(item.value);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#25292e",
    padding: 16,
  },
  dropdown: {
    height: 50,
    borderColor: "#25292e",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "#25292e",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    color: "white",
  },
  selectedTextStyle: {
    fontSize: 16,
    color: "white",
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});
