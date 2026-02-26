import {View, Text, StyleSheet, Image, Button} from "react-native";

export default function App() {
  return (
    <View style={style.conteiner}>

        <Image source={{uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_uToLAtwOjB6nEEGKAiF8MKDrNrTr_m_UpQ&s"}}
        style={style.imagem}
        />

      <Text style={style.texto}> Jovi Maverick </Text>

      <Button title="Toque aqui..." onPress={() => { alert("Olá Jovi!!!")}}  
      />

    </View>
  );
}

const style = StyleSheet.create({
 conteiner: {
  flex: 1,
  justifyContent:"center",
  alignItems: "center",

  borderWidth: 4,
  borderColor: "purple",
  borderRadius: 10,
  marginTop:30, 
  
 },
 imagem: {
  width: 200,
  height: 200,
  resizeMode: "contain",
  borderRadius: 100
 },

 texto:{
  fontSize: 20,
  fontFamily: "arial",
  fontWeight: "bold",
 }
 }
);