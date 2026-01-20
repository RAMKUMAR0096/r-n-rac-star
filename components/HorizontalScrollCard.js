import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Card from './Card'

const HorizontalScrollCard = ({data=[],heading,trending,media_type}) => {
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ marginTop: 10, marginBottom: 10 }} className='p-4 mb-2'>
                <Text style={{ marginBottom: 20 }} className='font-bold text-2xl text-white'>{heading}</Text>
                <View className='flex-row gap-4'>
                    {
                        data.map((data, index) => (
                            <Card key={data.id} data={data} index={index + 1} trending={trending} media_type={media_type} />
                        ))
                    }
                </View>
            </View>
        </ScrollView>
    )
}

export default HorizontalScrollCard

const styles = StyleSheet.create({})