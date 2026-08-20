import { Platform } from 'react-native';

const LOCAL_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

export const API_BASE_URL = `http://${LOCAL_HOST}/API_PHP/controller`;

export const PRODUCTOS_ENDPOINT = '/Producto.php';