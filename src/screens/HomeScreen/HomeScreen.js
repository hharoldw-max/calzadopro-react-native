import React, { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { fetchProductos } from '../../services/productoService';
import LoadingIndicator from '../../components/LoadingIndicator';
import ErrorMessage from '../../components/ErrorMessage';
import ProductoItem from '../../components/ProductoItem';
import styles from './HomeScreen.styles';

export default function HomeScreen() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConsultarAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProductos();
      setProductos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Productos registrados</Text>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleConsultarAPI}
      >
        <Text style={styles.buttonText}>Consultar API</Text>
      </Pressable>

      {loading && <LoadingIndicator />}
      {error && <ErrorMessage message={error} />}

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id_productos.toString()}
        renderItem={({ item }) => <ProductoItem producto={item} />}
        style={{ marginTop: 16 }}
      />
    </View>
  );
}