import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NIVELES } from '../helpers/Funciones'
import VisorNivel from './visorNivel'

export default function CajaImc({idImcUsuario}) {
  return (
    <View style={styles.contenedor}>
      {NIVELES.map((nivel) => (
        <VisorNivel
          key={nivel.id}
          nivel={nivel}
          seleccionado={nivel.id === idImcUsuario}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
    contenedor:{
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
    }
})