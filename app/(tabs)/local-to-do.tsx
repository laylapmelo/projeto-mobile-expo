import Button from "@/Components/Button";
import DropdownComponent from "@/Components/Dropdown";

import { doc, getDoc } from "firebase/firestore";

import * as SQLite from "expo-sqlite";

import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { db as firestoreDb } from "../FirebaseConfig";

interface Note {
  id: number;
  title: string;
  createdAt: string;
}

type SQLiteDB = SQLite.SQLiteDatabase | null;

let db: SQLiteDB = null;

async function openDatabase(): Promise<SQLiteDB> {
  try {
    const database = await SQLite.openDatabaseAsync("database");

    db = database;

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `);

    return db;
  } catch (error) {
    console.error("Erro de inicialização do banco:", error);

    db = null;

    return null;
  }
}

export default function LocalToDo() {
  const colors = [
    { label: "Azul", value: "#EAF3FF" },
    { label: "Verde", value: "#EAFAF1" },
    { label: "Roxo", value: "#F3E8FF" },
    { label: "Escuro", value: "#DDE3EE" },
  ];

  const [title, setTitle] = useState<string>("");

  const [notes, setNotes] = useState<Note[]>([]);

  const [loading, setLoading] = useState<boolean>(true);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [editingText, setEditingText] = useState<string>("");

  const [backgroundColor, setBackgroundColor] =
    useState("#F5F7FA");

  useEffect(() => {
    openDatabase()
      .then(() => {
        fetchNotes();

        loadTheme();

        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const loadTheme = async () => {
    try {
      const docRef = doc(
        firestoreDb,
        "settings",
        "backgroundColor"
      );

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setBackgroundColor(docSnap.data().value);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNotes = async () => {
    if (!db) return;

    try {
      const allNotes: Note[] = await db.getAllAsync(
        "SELECT * FROM notes ORDER BY id DESC;"
      );

      setNotes(allNotes);
    } catch (error) {
      console.error("Erro de coleta:", error);
    }
  };

  const addNote = async () => {
    if (!db || !title.trim()) return;

    try {
      const now = new Date().toISOString();

      await db.runAsync(
        "INSERT INTO notes (title, createdAt) VALUES (?, ?);",
        [title.trim(), now]
      );

      setTitle("");

      fetchNotes();
    } catch (error) {
      console.error("Erro ao adicionar:", error);
    }
  };

  const deleteNote = async (id: number) => {
    if (!db) return;

    try {
      await db.runAsync(
        "DELETE FROM notes WHERE id = ?;",
        [id]
      );

      fetchNotes();
    } catch (error) {
      console.error("Erro ao excluir:", error);
    }
  };

  const updateNote = async () => {
    if (
      !db ||
      editingId === null ||
      !editingText.trim()
    )
      return;

    try {
      await db.runAsync(
        "UPDATE notes SET title = ? WHERE id = ?;",
        [editingText.trim(), editingId]
      );

      setEditingId(null);

      setEditingText("");

      fetchNotes();
    } catch (error) {
      console.error("Erro ao atualizar:", error);
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);

    return d.toLocaleString();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />

        <Text style={{ marginTop: 10 }}>
          Carregando banco...
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: backgroundColor },
      ]}
    >
      <Text style={styles.title}>Tarefas Locais</Text>

      <DropdownComponent
        data={colors}
        saveAt="backgroundColor"
        onChoose={(color) =>
          setBackgroundColor(color)
        }
      />

      <TextInput
        placeholder="Escreva uma tarefa..."
        placeholderTextColor="#9AA5B4"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <View style={styles.addButton}>
        <Button
          onPress={addNote}
          theme="primary"
          label="Nova Tarefa"
        />
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item: Note) =>
          item.id.toString()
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
                    <Button
                      onPress={updateNote}
                      theme="green"
                      label="Salvar"
                    />

                    <Button
                      onPress={() => {
                        setEditingId(null);

                        setEditingText("");
                      }}
                      theme="red"
                      label="Cancelar"
                    />
                  </View>
                </>
              ) : (
                <>
                  <Text style={styles.cardTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.cardDate}>
                    {formatDate(item.createdAt)}
                  </Text>

                  <View style={styles.buttonRow}>
                    <Button
                      onPress={() => {
                        setEditingId(item.id);

                        setEditingText(item.title);
                      }}
                      theme="green"
                      label="Editar"
                    />

                    <Button
                      onPress={() =>
                        deleteNote(item.id)
                      }
                      theme="red"
                      label="Excluir"
                    />
                  </View>
                </>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  },

  cardDate: {
    fontSize: 12,
    color: "#9AA5B4",
    marginBottom: 12,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
});