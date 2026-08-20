import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import styles from './LoadingIndicator.styles';

export default function LoadingIndicator() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.text}>Cargando datos...</Text>
    </View>
  );
}