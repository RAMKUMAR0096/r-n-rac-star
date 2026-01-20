import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'
import moment from 'moment'
import { useNavigation } from '@react-navigation/native'

const Card = ({data,trending,index,media_type}) => {
    const navigation = useNavigation();


    const imageURL = useSelector(state => state.racstarData.imageURL)
  return (
    <Pressable key={index} onPress={()=>navigation.navigate("Detail",{id:data?.id,type:data?.media_type || media_type})} className='w-full min-w-[230px] max-w-[230px] rounded h-80 relative overflow-hidden'>
      <Image 
        source={{uri : imageURL + data?.poster_path}}
        className='w-full h-full'
        // width='100%'
        // height='100%'
        resizeMode='cover'
      />
      <View className='absolute top-4'>
        {
            trending &&(
                <View className='py-1 px-4 bg-black/60 backdrop-blur-3xl rounded-r-full overflow-hidden'>
                    <Text className='text-neutral-300'>#{index} Trending</Text>
                </View>
            )
        }
      </View>
      <View className='absolute bottom-0 h-16 backdrop-blur-3xl w-full bg-black/70 p-2'>
        <Text numberOfLines={1} className='text-neutral-300 text-lg font-semibold'>{data?.title || data?.name}</Text>
        <View className='flex-row justify-between'>
            <Text className='text-neutral-400 text-sm'>{moment(data?.release_date).format("MMMM Do YYYY")}</Text>
            <Text className='text-neutral-400 text-sm'>Rating : {Number(data?.vote_average).toFixed(1)}</Text>
        </View>
      </View>
    </Pressable>
  )
}

export default Card

const styles = StyleSheet.create({})