import React from 'react';
import { View, Text } from 'react-native';
import styles from './ProductoItem.styles';

export default function ProductoItem({ producto }) {
  return (
    <View style={styles.card}>
      <Text style={styles.nombre}>{producto.nombre}</Text>
      <Text style={styles.detalle}>ID: {producto.id_productos}</Text>
      <Text style={styles.detalle}>Precio: ${producto.precio}</Text>
    </View>
  );
}