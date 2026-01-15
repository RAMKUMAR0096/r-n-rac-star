import { StatusBar } from 'expo-status-bar';
import "./global.css";
import { StyleSheet, Text, View } from 'react-native';
import StackNavigator from './navigation/StackNavigator';
import Header from './components/Header';
import Footer from './components/Footer';
import axios from 'axios';
import { ACCESS_TOKEN } from '@env'
import { Provider } from 'react-redux';
import { store } from './store/store';



axios.defaults.baseURL = "https://api.themoviedb.org/3"
axios.defaults.headers.common['Authorization'] = `Bearer ${ACCESS_TOKEN}`

export default function App() {

  

  
  return (
    <>
      <Provider store={store}>
        <StackNavigator />
      </Provider>

    </>
  );
}


