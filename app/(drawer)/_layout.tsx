import Ionicons from "@expo/vector-icons/Ionicons";
import { Drawer } from "expo-router/drawer";
import { 
  DrawerContentScrollView, 
  DrawerItem 
} from "@react-navigation/drawer";

import { Share } from "react-native";

import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import {router} from "expo-router";
import { db } from "../FirebaseConfig";


export default function DrawerLayout() {


  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(()=>{

    async function verificarUsuario(){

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

          setIsAdmin(
            dados.tipo === "admin"
          );

        }

      }

    }


    verificarUsuario();


  },[]);




  async function compartilharApp(){

    try{

      await Share.share({

        message:
        "Conheça nosso aplicativo de agendamento! Baixe e facilite seus atendimentos."

      });


    }catch(error){

      console.log(error);

    }

  }




  return (

    <Drawer


      drawerContent={(props)=>(


        <DrawerContentScrollView {...props}>


          {/* INÍCIO */}

          <DrawerItem

            label="Início"

            icon={({color})=>(

              <Ionicons

                name="home-outline"

                size={24}

                color={color}

              />

            )}

            onPress={()=>{

             router.replace("/(drawer)/(tabs)");

            }}

          />



          {/* ADMIN */}

          {isAdmin && (

            <DrawerItem

              label="Administração"

              icon={({color})=>(

                <Ionicons

                  name="settings-outline"

                  size={24}

                  color={color}

                />

              )}

              onPress={()=>{

                props.navigation.navigate("admin");

              }}

            />

          )}



          {/* COMPARTILHAR */}

          <DrawerItem

            label="Compartilhar aplicativo"

            icon={({color})=>(

              <Ionicons

                name="share-social-outline"

                size={24}

                color={color}

              />

            )}

            onPress={compartilharApp}

          />



        </DrawerContentScrollView>


      )}



      screenOptions={{


        drawerStyle:{

          backgroundColor:"#f0f6ff",

          width:290,

        },


        headerStyle:{

          backgroundColor:"#004ADD",

        },


        headerTintColor:"#fff",


        headerTitle:()=>null,


      }}


    >



      <Drawer.Screen

        name="(tabs)"

        options={{

          title:"Início"

        }}

      />



      <Drawer.Screen

        name="admin"

        options={{

          title:"Administração"

        }}

      />


    </Drawer>

  );

}