import { StyleSheet, Text, TextInput, View, FlatList, ActivityIndicator, Pressable, Image } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import Header from '../components/Header';
import axios from 'axios';
import moment from 'moment'; // Assuming you are using moment.js
import { Dimensions } from 'react-native'; // For dynamic width calculation

const SearchScreen = () => {
  const [searchData, setSearchData] = useState([]); // To store search results
  const [loading, setLoading] = useState(false); // To handle loading state
  const [searchValue, setSearchValue] = useState(''); // To store search input
  const [pageNo, setPageNo] = useState(1); // Track the current page
  const [totalPageNo, setTotalPageNo] = useState(0); // Track total pages
  const [debouncedSearchValue, setDebouncedSearchValue] = useState(''); // Store the debounced search value

  const numColumns = 2; // Set your desired number of columns
  const spacing = 10; // Space between items

  // Dynamically calculate item width based on screen size
  const { width } = Dimensions.get('window');
  const itemWidth = (width - (spacing * (numColumns + 1))) / numColumns; // Formula for equal spacing

  // Function to fetch data from the API
  const fetchData = async (page) => {
  try {
    setLoading(true);
    console.log('Fetching data from API...');
    
    const response = await axios.get('/search/collection', {
      params: {
        query: debouncedSearchValue,
        page: page,
        include_adult: false,
        language: 'en-US',
        region: 'US',
      },
    });

    console.log('Response:', response);
    // Handle response...
  } catch (error) {
    console.log('Axios error', error);
    if (error.response) {
      console.log('Response error data:', error.response.data);
      console.log('Response error status:', error.response.status);
    } else if (error.request) {
      console.log('No response received. Request error:', error.request);
    } else {
      console.log('Error message:', error.message);
    }
  } finally {
    setLoading(false);
  }
};



  // Debounce search value change (to avoid multiple API calls while typing)
  useEffect(() => {
    if (searchValue.trim()) {
      const timeoutId = setTimeout(() => {
        setDebouncedSearchValue(searchValue); // Update debounced value after typing stops
      }, 500); // 500 ms delay before making API call

      return () => clearTimeout(timeoutId); // Clean up on unmount or when searchValue changes
    } else {
      setSearchData([]); // Reset search results when search value is cleared
    }
  }, [searchValue]);

  // Fetch data when debounced search value changes
  useEffect(() => {
    if (debouncedSearchValue.trim()) {
      if (searchValue.length > 0) {
        fetchData(1);
      } // Fetch data for the first page when debounced value changes
    }
  }, [debouncedSearchValue]);

  // Function to handle load more when user scrolls
  const handleLoadMore = () => {
    if (!loading && pageNo < totalPageNo) {
      setPageNo((prevPageNo) => {
        const nextPage = prevPageNo + 1;
        fetchData(nextPage); // Fetch data for the next page
        return nextPage;
      });
    }
  };

  // Function to render each item in the list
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
            source={{ uri: `https://image.tmdb.org/t/p/w500${item?.poster_path}` }} // Ensure you are using the correct image URL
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
                  ? moment(item?.release_date).format('MMMM Do YYYY')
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
    [itemWidth, numColumns]
  );

  return (
    <>
      <View className="bg-neutral-900 w-full h-full" style={{ backgroundColor: 'black' }}>
        <Header />
        <View
          className="bg-black/40 w-full mx-5 h-16 rounded-md px-4 py-2 justify-center"
          style={{ marginTop: 4, backgroundColor: '#131313' }}
        >
          <TextInput
            className="flex-1 text-white text-base border border-yellow-100 border-dotted"
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
            value={searchValue}
            onChangeText={setSearchValue} // Update the searchValue on text change
          />
        </View>

        <View style={{ flex: 1, backgroundColor: 'black', paddingTop: 16 }}>
          <FlatList
            data={searchData}
            renderItem={renderItem}
            numColumns={numColumns}
            keyExtractor={(item) => item.id.toString()}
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
      </View>
    </>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({});
