import { StatusBar } from 'expo-status-bar';
import "./global.css";
import { StyleSheet, Text, View } from 'react-native';
import StackNavigator from './navigation/StackNavigator';
import Header from './components/Header';
import Footer from './components/Footer';



export default function App() {
  return (
    <>
    <StackNavigator />
    </>
  );
}


