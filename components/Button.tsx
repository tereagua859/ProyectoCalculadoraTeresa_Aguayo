import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colores } from '../constants/Colors';
import { globalStyles } from '../styles/global_styles';

type ButtonProps = {
  title: string;
  onPress: () => void;
  style?: object | any[]; 
};

export default function Boton({ title, onPress, style }: ButtonProps) {
  const obtenerColorTexto = () => {
    if (['÷', '×', '-', '+', 'C', '='].includes(title)) {
      return colores.textoBotonOperador;
    }
    return colores.textoBoton;
  };

  return (
    <TouchableOpacity onPress={onPress} style={[globalStyles.boton, style]}>
      <Text style={[styles.textoBoton, { color: obtenerColorTexto() }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  textoBoton: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});