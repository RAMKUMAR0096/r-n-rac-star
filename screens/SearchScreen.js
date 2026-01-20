import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import useFetch from '../hooks/useFetch';
import Header from '../components/Header';

const SearchScreen = () => {

  const {data : searchData}=useFetch('/search/collection');

  const renderItem = useCallback(
      ({ item, index }) => {
        const isFirstColumn = index % numColumns === 0;
  
  
        return (
          <Pressable
            onPress={() =>
              navigation.navigate('Detail', {
                id: item?.id,
                type: item?.media_type,
              })
            }
            style={{
              width: itemWidth,
              marginTop: spacing,
              marginLeft: isFirstColumn ? spacing : spacing / 2,
              marginRight: isFirstColumn ? spacing / 2 : spacing,
              borderRadius: 12,
              overflow: 'hidden',
              backgroundColor: '#1a1a1a', // dark card background
            }}
          >
            {/* Poster Image */}
            <Image
              source={{ uri: imageURL + item?.poster_path }}
              style={{ width: '100%', height: 200 }}
              resizeMode="cover"
            />
  
            {/* Title and Info */}
            <View
              style={{
                padding: 8,
                backgroundColor: 'rgba(0,0,0,0.7)',
              }}
            >
              <Text
                numberOfLines={1}
                style={{ color: '#f0f0f0', fontWeight: '600', fontSize: 14 }}
              >
                {item?.title || item?.name}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 4,
                }}
              >
                <Text style={{ color: '#aaa', fontSize: 12 }}>
                  {item?.release_date
                    ? moment(data?.release_date).format("MMMM Do YYYY")
                    : 'Unknown'}
                </Text>
                <Text style={{ color: '#aaa', fontSize: 12 }}>
                  Rating: {Number(item?.vote_average || 0).toFixed(1)}
                </Text>
              </View>
            </View>
          </Pressable>
        );
      },
      [itemWidth, navigation]
    );

 
  return (
    <>
      <Header />
      <View style={{ flex: 1, backgroundColor: 'black', paddingTop: 16 }}>
              <FlatList
                data={searchData}
                renderItem={renderItem}
                numColumns={numColumns}
                keyExtractor={item => item.id.toString()}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                  loading ? (
                    <View style={{ marginVertical: 20 }}>
                      <ActivityIndicator size="large" color="white" />
                    </View>
                  ) : null
                }
                contentContainerStyle={{ paddingBottom: spacing }}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
                removeClippedSubviews
              />
            </View>
    </>
  )
}

export default SearchScreen

const styles = StyleSheet.create({})