import { StatusBar } from 'expo-status-bar';
import "./global.css";
import { StyleSheet, Text, View } from 'react-native';



export default function App() {
  return (
    <View  className= 'flex justify-center  bg-red-300 h-full items-center'>
      <Text className='text-white text-2xl text-center'>Open up App.js to start working on your app!</Text>
      <Text className='text-green-200 text-3xl font-bold bg-blue-800 p-2 rounded animate-bounce'>Ram</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
