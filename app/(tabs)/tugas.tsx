import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Appbar,
  Button,
  Surface,
  TextInput,
  Dialog,
  Portal,
  Text,
  Menu,
} from "react-native-paper";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Student = {
  id: string;
  name: string;
  kelas: string;
  jurusan: string;
};

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);

  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");

  const [kelasMenu, setKelasMenu] = useState(false);
  const [jurusanMenu, setJurusanMenu] = useState(false);

  const [visible, setVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [editName, setEditName] = useState("");
  const [editKelas, setEditKelas] = useState("");
  const [editJurusan, setEditJurusan] = useState("");

  const [editKelasMenu, setEditKelasMenu] = useState(false);
  const [editJurusanMenu, setEditJurusanMenu] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    const data = await AsyncStorage.getItem("students");
    if (data) setStudents(JSON.parse(data));
  }

  async function saveStorage(data: Student[]) {
    setStudents(data);
    await AsyncStorage.setItem("students", JSON.stringify(data));
  }

  async function addStudent() {
    if (!name || !kelas || !jurusan) return;

    const newStudent: Student = {
      id: Date.now().toString(),
      name,
      kelas,
      jurusan,
    };

    await saveStorage([newStudent, ...students]);

    setName("");
    setKelas("");
    setJurusan("");
  }

  async function deleteStudent(id: string) {
    const updated = students.filter((s) => s.id !== id);
    await saveStorage(updated);
  }

  function openEdit(s: Student) {
    setEditId(s.id);
    setEditName(s.name);
    setEditKelas(s.kelas);
    setEditJurusan(s.jurusan);
    setVisible(true);
  }

  async function saveEdit() {
    if (!editId) return;

    const updated = students.map((s) =>
      s.id === editId
        ? {
            ...s,
            name: editName,
            kelas: editKelas,
            jurusan: editJurusan,
          }
        : s
    );

    await saveStorage(updated);
    setVisible(false);
    setEditId(null);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <Appbar.Header>
        <Appbar.Content title="Data Siswa" />
      </Appbar.Header>

      <View style={{ flex: 1, padding: 16, gap: 12 }}>
        <Surface style={{ padding: 16, borderRadius: 12, backgroundColor: "white" }}>
          <TextInput
            label="Nama"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={{ marginBottom: 8 }}
          />


          <Menu
            visible={kelasMenu}
            onDismiss={() => setKelasMenu(false)}
            anchor={
              <Button mode="outlined" onPress={() => setKelasMenu(true)} style={{ marginBottom: 8 }}>
                {kelas || "Pilih Kelas"}
              </Button>
            }
          >
            <Menu.Item onPress={() => { setKelas("X"); setKelasMenu(false); }} title="X" />
            <Menu.Item onPress={() => { setKelas("XI"); setKelasMenu(false); }} title="XI" />
            <Menu.Item onPress={() => { setKelas("XII"); setKelasMenu(false); }} title="XII" />
          </Menu>


          <Menu
            visible={jurusanMenu}
            onDismiss={() => setJurusanMenu(false)}
            anchor={
              <Button mode="outlined" onPress={() => setJurusanMenu(true)} style={{ marginBottom: 8 }}>
                {jurusan || "Pilih Jurusan"}
              </Button>
            }
          >
            <Menu.Item onPress={() => { setJurusan("RPL"); setJurusanMenu(false); }} title="RPL" />
            <Menu.Item onPress={() => { setJurusan("TKJ"); setJurusanMenu(false); }} title="TKJ" />
            <Menu.Item onPress={() => { setJurusan("DKV"); setJurusanMenu(false); }} title="DKV" />
          </Menu>

          <Button mode="contained" onPress={addStudent}>
            Tambah Siswa
          </Button>
        </Surface>

        <ScrollView>
          {students.map((s) => (
            <View
              key={s.id}
              style={{
                flexDirection: "row",
                padding: 12,
                borderBottomWidth: 1,
                borderBottomColor: "#E5E7EB",
                backgroundColor: "white",
              }}
            >
              <Text style={{ flex: 1 }}>{s.name}</Text>
              <Text style={{ flex: 1 }}>{s.kelas}</Text>
              <Text style={{ flex: 1 }}>{s.jurusan}</Text>
              <View style={{ flex: 1, flexDirection: "row", justifyContent: "center" }}>
                <Button compact onPress={() => openEdit(s)}>Edit</Button>
                <Button compact textColor="red" onPress={() => deleteStudent(s.id)}>Hapus</Button>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* DIALOG EDIT */}
      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>Edit Siswa</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Nama"
              value={editName}
              onChangeText={setEditName}
              style={{ marginBottom: 8 }}
            />

            <Menu
              visible={editKelasMenu}
              onDismiss={() => setEditKelasMenu(false)}
              anchor={
                <Button mode="outlined" onPress={() => setEditKelasMenu(true)} style={{ marginBottom: 8 }}>
                  {editKelas || "Pilih Kelas"}
                </Button>
              }
            >
              <Menu.Item onPress={() => { setEditKelas("X"); setEditKelasMenu(false); }} title="X" />
              <Menu.Item onPress={() => { setEditKelas("XI"); setEditKelasMenu(false); }} title="XI" />
              <Menu.Item onPress={() => { setEditKelas("XII"); setEditKelasMenu(false); }} title="XII" />
            </Menu>

            <Menu
              visible={editJurusanMenu}
              onDismiss={() => setEditJurusanMenu(false)}
              anchor={
                <Button mode="outlined" onPress={() => setEditJurusanMenu(true)}>
                  {editJurusan || "Pilih Jurusan"}
                </Button>
              }
            >
              <Menu.Item onPress={() => { setEditJurusan("RPL"); setEditJurusanMenu(false); }} title="RPL" />
              <Menu.Item onPress={() => { setEditJurusan("TKJ"); setEditJurusanMenu(false); }} title="TKJ" />
              <Menu.Item onPress={() => { setEditJurusan("MM"); setEditJurusanMenu(false); }} title="MM" />
            </Menu>
          </Dialog.Content>

          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Batal</Button>
            <Button onPress={saveEdit}>Simpan</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}
