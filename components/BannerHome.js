import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'

const BannerHome = () => {

    const flatListRef = useRef(null)
    const [currentIndex, setCurrentIndex] = useState(0);
    const bannerData = useSelector(state => state.racstarData.bannerData)
    const imageURL = useSelector(state => state.racstarData.imageURL)
    const { width } = Dimensions.get('window')

    useEffect(() => {
        if (!bannerData || bannerData.length === 0) return;
        if (bannerData > 0) {
            const interval = setInterval(() => {
                const nextIndex =
                    currentIndex === bannerData.length - 1 ? 0 : currentIndex + 1;

                flatListRef.current?.scrollToIndex({
                    index: nextIndex,
                    animated: true,
                });

                setCurrentIndex(nextIndex);
            }, 16000); // 3 seconds

            return () => clearInterval(interval);
        }
    }, [currentIndex]);

    return (
        <View className='relative overflow-hidden'>
            <View>
                <FlatList
                    ref={flatListRef}
                    data={bannerData}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.id}
                    onMomentumScrollEnd={(e) => {
                        const index = Math.round(
                            e.nativeEvent.contentOffset.x / width
                        );
                        setCurrentIndex(index);
                    }}
                    renderItem={({ item }) => (
                        <View className='relative'>
                            <Image
                                source={{ uri: imageURL + item.backdrop_path }}
                                style={{ width, height: 650, borderRadius: 5 }}
                                resizeMode="cover"
                            />
                            <View className='p-4 absolute bottom-0'>
                                <Text className='text-white font-bold text-4xl '>{item?.title || item?.name}</Text>
                                <Text numberOfLines={3} className='text-white font-medium text-sm my-3'>{item?.overview}</Text>
                                <View className='flex-row items-center gap-4'>
                                    <Text className='text-white text-l'>Rating : {Number(item?.vote_average).toFixed(1)}+</Text>
                                    <Text className='text-white text-l'>|</Text>
                                    <Text className='text-white text-l'>Views : {Number(item?.popularity).toFixed(0)}</Text>
                                </View>
                                <Pressable style={{ width: 100 }}>
                                    <Text className='bg-white px-4 py-2 text-center text-black font-bold rounded my-4'>Play now</Text>
                                </Pressable>
                            </View>
                        </View>
                    )}
                />
            </View>
        </View>
    )
}

export default BannerHome

const styles = StyleSheet.create({})