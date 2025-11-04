import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getNivel } from '../helpers/Funciones';
import CajaImc from './CajaImc';

type Props = {
  imc: number;
};

export function Resultado({ imc }: Props) {
  const nivel = getNivel(imc);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.categoria}>{nivel.categoria} ({imc.toFixed(1)})</Text>
      <Text style={styles.consejo}>{nivel.consejo}</Text>
      <CajaImc idImcUsuario={nivel.id} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoria: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 12,
    textAlign: 'center',
  },
  consejo: {
    fontSize: 16,
    color: '#34495e',
    textAlign: 'justify',
    marginBottom: 16,
  },
});