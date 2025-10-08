import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import Futbolista from './components/Futbolista'

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Image
      source={require("./assets/campeones.png")}
      style={styles.logo}
      contentFit='fill'
      />
      <View style={styles.campo}>
        <View style={styles.fila}>
          <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
          colorFondo={"#a2d6eeff"}

        />
        </View>
        <View style={styles.fila}>
           <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        </View>
        <View style={styles.fila}>
          <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        </View>
        <View style={styles.fila}>
          <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        <Futbolista
          nombre={"David"}
          dorsal={11}
          puesto={"Delantero"}
        />
        </View>
      </View>
      
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor:{
    flex:1
  },
  logo:{
    width:"100%",
    height:250

  },
  campo:{
    flex:1,
    justifyContent:"center",
    padding:20,
    backgroundColor:"#468944ff",
    rowGap:20
  },
  fila:{
    flexDirection:"row",
    justifyContent:"space-around",
    rowGap:20
  }

})