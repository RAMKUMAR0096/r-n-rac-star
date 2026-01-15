import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const DetailScreen = ({ route }) => {
  const {id , type}= route.params;
  console.log("id",id)
  console.log("media",type)
  return (
    <View>
      <Text>DetailScreen</Text>
    </View>
  )
}

export default DetailScreen

const styles = StyleSheet.create({})