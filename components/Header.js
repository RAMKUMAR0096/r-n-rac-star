import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import { SafeAreaView } from 'react-native-safe-area-context'

const Header = () => {
    const { width, height } = Dimensions.get("window"); // get screen width & height  style={{width:width}}

  return (
    <SafeAreaView className=' bg-neutral-800 bg-opacity-70 '>
      <View  className="ml-5 mr-5 fixed top-0 w-90 h-8 bg-opacity-75 flex-row justify-between items-center overflow-hidden">
        <Text className="text-orange-300 text-2xl font-bold">RAC STAR</Text>

        <View className='flex-row gap-5 mr-6'>
            <Text  className='text-neutral-300'><Entypo name="user" size={24} /></Text>
            <Text  className='text-neutral-300'> <Feather name="search" size={24} /></Text>
           
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Header

const styles = StyleSheet.create({})