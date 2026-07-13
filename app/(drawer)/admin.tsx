import { 
  useEffect, 
  useState 
} from "react";

import {
  getAuth
} from "firebase/auth";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Modal,
  Pressable,
  Alert,
} from "react-native";

import {
  collection,
  onSnapshot,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../FirebaseConfig";


export default function Admin() {
  const [permitido, setPermitido] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [orcamentos, setOrcamentos] = useState<any[]>([]);
  const [busca, setBusca] = useState("");

  const [selecionado, setSelecionado] = useState<any>(null);

  const [modalVisible, setModalVisible] = useState(false);

  // VERIFICAÇÃO DE ADMIN
useEffect(() => {

      async function verificarPermissao(){

        const user = getAuth().currentUser;


        if(user){

          const usuarioRef = doc(
            db,
            "usuarios",
            user.uid
          );


          const usuarioSnap = await getDoc(usuarioRef);


          if(usuarioSnap.exists()){

            const dados = usuarioSnap.data();


            setPermitido(
              dados.tipo === "admin"
            );

          }

        }


        setCarregando(false);

      }


      verificarPermissao();


    }, []);

  // READ
  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "orcamentos"),
      (snapshot) => {

        const lista = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setOrcamentos(lista);

      }
    );


    return unsubscribe;

  }, []);



  // UPDATE
  async function confirmarOrcamento(id:string){

    await updateDoc(
      doc(db,"orcamentos",id),
      {
        status:"Confirmado"
      }
    );


    Alert.alert(
      "Sucesso",
      "Orçamento confirmado!"
    );

    setModalVisible(false);
  }

  // DELETE
  async function excluirOrcamento(id:string){

    await deleteDoc(
      doc(db,"orcamentos",id)
    );


    Alert.alert(
      "Removido",
      "Orçamento excluído!"
    );

    setModalVisible(false);

  }



  const listaFiltrada =
    orcamentos.filter(item =>
      item.nome
        ?.toLowerCase()
        .includes(
          busca.toLowerCase()
        )
    );


    if(carregando){

      return(
        <View style={styles.container}>
          <Text>
            Carregando...
          </Text>
        </View>
      );

    }


    if(!permitido){

      return(
        <View style={styles.container}>
          <Text style={styles.titulo}>
            Acesso negado
          </Text>

          <Text>
            Você não possui permissão para acessar esta área.
          </Text>
        </View>
      );

    }
  return (

    <View style={styles.container}>


      <Text style={styles.titulo}>
        Gerenciar Orçamentos
      </Text>


      {/* TEXTINPUT DE PESQUISA */}
      <TextInput

        style={styles.input}

        placeholder="Pesquisar cliente..."

        value={busca}

        onChangeText={setBusca}

      />

      <FlatList

        data={listaFiltrada}

        keyExtractor={
          item => item.id
        }


        renderItem={({item}) => (

          <Pressable

            style={styles.card}

            onPress={()=>{
              setSelecionado(item);
              setModalVisible(true);
            }}

          >

            <Text style={styles.nome}>
              {item.nome}
            </Text>


            <Text>
              Evento: {item.tipoEvento}
            </Text>


            <Text>
              Status: {item.status}
            </Text>


          </Pressable>

        )}

      />




      {/* MODAL */}

      <Modal

        visible={modalVisible}

        transparent

        animationType="slide"

      >

        <View style={styles.modalFundo}>


          <View style={styles.modal}>


            <Text style={styles.tituloModal}>
              Detalhes
            </Text>


            {selecionado && (

              <>

              <Text>
                Cliente: {selecionado.nome}
              </Text>


              <Text>
                Telefone: {selecionado.telefone}
              </Text>


              <Text>
                Cidade: {selecionado.cidade}
              </Text>


              <Text>
                Evento: {selecionado.tipoEvento}
              </Text>


              <Text>
                Brinquedos:
                {" "}
                {selecionado.brinquedos?.join(", ")}
              </Text>


              <Text>
                Status:
                {" "}
                {selecionado.status}
              </Text>



              <Pressable

                style={styles.botaoConfirmar}

                onPress={()=> 
                  confirmarOrcamento(
                    selecionado.id
                  )
                }

              >

                <Text style={styles.textoBotao}>
                  Confirmar
                </Text>


              </Pressable>



              <Pressable

                style={styles.botaoExcluir}

                onPress={()=> 
                  excluirOrcamento(
                    selecionado.id
                  )
                }
              >
                <Text style={styles.textoBotao}>
                  Excluir
                </Text>

              </Pressable>

              </>

            )}

            <Pressable

              onPress={()=>
                setModalVisible(false)
              }

            >

              <Text style={styles.fechar}>
                Fechar
              </Text>

            </Pressable>


          </View>


        </View>


      </Modal>


    </View>

  );

}



const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:"#7FB0FF",
  padding:20,
},


titulo:{
  fontSize:26,
  fontWeight:"bold",
  color:"#214067",
  marginBottom:20,
},


input:{
  backgroundColor:"#fff",
  borderRadius:12,
  padding:15,
  marginBottom:15,
},


card:{
  backgroundColor:"#fff",
  padding:20,
  borderRadius:15,
  marginBottom:15,
},


nome:{
  fontSize:18,
  fontWeight:"bold",
},



modalFundo:{
  flex:1,
  backgroundColor:"rgba(0,0,0,0.5)",
  justifyContent:"center",
  padding:20,
},


modal:{
  backgroundColor:"#fff",
  borderRadius:20,
  padding:25,
},


tituloModal:{
  fontSize:22,
  fontWeight:"bold",
  marginBottom:15,
},


botaoConfirmar:{
  backgroundColor:"#2ecc71",
  padding:15,
  borderRadius:10,
  marginTop:20,
},


botaoExcluir:{
  backgroundColor:"#e74c3c",
  padding:15,
  borderRadius:10,
  marginTop:10,
},


textoBotao:{
  color:"#fff",
  textAlign:"center",
  fontWeight:"bold",
},


fechar:{
  textAlign:"center",
  marginTop:20,
  color:"#214067",
}

});