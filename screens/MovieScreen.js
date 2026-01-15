import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  Image,
  Pressable,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useSelector } from 'react-redux'
import moment from 'moment';
import Header from '../components/Header';

const MovieScreen = () => {
  const navigation = useNavigation(); // ✅ Hook inside component
  const [pageNo, setPageNo] = useState(1);
  const [data, setData] = useState([]);
  const [totalPageNo, setTotalPageNo] = useState(0);
  const [loading, setLoading] = useState(false);
      const imageURL = useSelector(state => state.racstarData.imageURL)

  const screenWidth = Dimensions.get('window').width;
  const numColumns = 2;
  const spacing = 10; // space between items

  // calculate width for 2-column layout
  const itemWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;

  // Fetch data function
  const fetchData = async () => {
    if (loading || (totalPageNo && pageNo > totalPageNo)) return;

    try {
      setLoading(true);
      const response = await axios.get('/discover/movie', {
        params: { page: pageNo },
      });

      setData(prev => {
        const combined = [...prev, ...(response?.data?.results || [])];
        // Remove duplicates by id
        const unique = Array.from(
          new Map(combined.map(item => [item.id, item])).values()
        );
        return unique;
      });

      setTotalPageNo(response?.data?.total_pages || 0);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [pageNo]);

  const handleLoadMore = () => {
    if (!loading && pageNo < totalPageNo) {
      setPageNo(p => p + 1);
    }
  };

  // Render each item as a Pressable "Card"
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
          data={data}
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
  );
};

export default MovieScreen;
