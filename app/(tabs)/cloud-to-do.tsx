import Button from "@/Components/Button";
import { getAuth } from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { db } from "../FirebaseConfig";

export default function CloudToDo() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState<any>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>("");
  const auth = getAuth();
  const user = auth.currentUser;
  const todosCollection = collection(db, "todos");

  useEffect(() => {
    fetchNotes();
  }, [user]);

  const fetchNotes = async () => {
    if (user) {
      const q = query(todosCollection, where("userId", "==", user.uid));
      const data = await getDocs(q);
      setNotes(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } else {
      console.log("O usuário não está logado");
    }
  };

  const addNote = async () => {
    if (user) {
      await addDoc(todosCollection, {
        title,
        createdAt: new Date().toISOString(),
        completed: false,
        userId: user.uid,
      });
      setTitle("");
      fetchNotes();
    } else {
      console.log("O usuário não está logado");
    }
  };

  const updateNote = async (id: string) => {
    if (editingId === null || !editingText.trim()) return;
    const todoDoc = doc(db, "todos", id);
    await updateDoc(todoDoc, { title: editingText.trim() });
    setEditingId(null);
    setEditingText("");
    fetchNotes();
  };

  const toggleCompleted = async (id: string, completed: boolean) => {
    const todoDoc = doc(db, "todos", id);
    await updateDoc(todoDoc, { completed: !completed });
    fetchNotes();
  };

  const deleteNote = async (id: string) => {
    const todoDoc = doc(db, "todos", id);
    await deleteDoc(todoDoc);
    fetchNotes();
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Tarefas</Text>

        <TextInput
          placeholder="Escreva uma tarefa..."
          placeholderTextColor="#9AA5B4"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <View style={styles.addButton}>
          <Button onPress={addNote} theme="primary" label="Nova Tarefa" />
        </View>

        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>
          }
          renderItem={({ item }) => {
            const isEditing = editingId === item.id;

            return (
              <View style={styles.card}>
                {isEditing ? (
                  <>
                    <TextInput
                      value={editingText}
                      onChangeText={setEditingText}
                      style={styles.input}
                    />
                    <View style={styles.buttonRow}>
                      <View style={styles.saveButton}>
                        <Button
                          onPress={() => updateNote(item.id)}
                          theme="green"
                          label="Salvar"
                        />
                      </View>
                      <View style={styles.cancelButton}>
                        <Button
                          onPress={() => {
                            setEditingId(null);
                            setEditingText("");
                          }}
                          theme="red"
                          label="Cancelar"
                        />
                      </View>
                    </View>
                  </>
                ) : (
                  <>
                    <View style={styles.cardHeader}>
                      <Pressable
                        style={[
                          styles.checkbox,
                          item.completed && styles.checkboxChecked,
                        ]}
                        onPress={() => toggleCompleted(item.id, item.completed)}
                      >
                        {item.completed && (
                          <Text style={styles.checkboxIcon}>✓</Text>
                        )}
                      </Pressable>
                      <Text
                        style={[
                          styles.cardTitle,
                          item.completed && styles.cardCompleted,
                        ]}
                      >
                        {item.title}
                      </Text>
                    </View>

                    <Text style={styles.cardDate}>
                      {formatDate(item.createdAt)}
                    </Text>

                    <View style={styles.buttonRow}>
                      <View style={styles.editButton}>
                        <Button
                          onPress={() => {
                            setEditingId(item.id);
                            setEditingText(item.title);
                          }}
                          theme="green"
                          label="Editar"
                        />
                      </View>
                      <View style={styles.deleteButton}>
                        <Button
                          onPress={() => deleteNote(item.id)}
                          theme="red"
                          label="Excluir"
                        />
                      </View>
                    </View>
                  </>
                )}
              </View>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  container: {
    padding: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 20,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#DDE3EE",
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#333355",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  addButton: {
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#4A90E2",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A2E",
    marginBottom: 4,
    flex: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#4A90E2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: "#4A90E2",
  },
  checkboxIcon: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 18,
  },
  cardDate: {
    fontSize: 12,
    color: "#9AA5B4",
    marginBottom: 12,
  },
  cardCompleted: {
    textDecorationLine: "line-through",
    color: "#9AA5B4",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 8,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#EAF3FF",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#4A90E2",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#FFF0F0",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E05C5C",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#EAFAF1",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#27AE60",
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#FFF0F0",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E05C5C",
  },
  emptyText: {
    textAlign: "center",
    color: "#9AA5B4",
    fontSize: 15,
    marginTop: 40,
  },
});
