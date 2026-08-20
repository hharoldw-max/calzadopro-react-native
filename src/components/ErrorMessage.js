import React from 'react';
import { View, Text } from 'react-native';
import styles from './ErrorMessage.styles';

export default function ErrorMessage({ message }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>⚠ {message}</Text>
    </View>
  );
}