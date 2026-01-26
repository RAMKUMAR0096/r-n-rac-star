import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setBannerData, setImageURL } from '../store/racstarSlice'
import BannerHome from '../components/BannerHome'
import Card from '../components/Card'
import HorizontalScrollCard from '../components/HorizontalScrollCard'
import useFetch from '../hooks/useFetch'
import Footer from '../components/Footer'

const HomeScreen = () => {
  const dispatch = useDispatch();
  const hasFetched = useRef(false);

  const {data : nowPlayingData}=useFetch('/movie/now_playing')
  const {data : topRatedData}=useFetch('/movie/top_rated')
  const {data : popularShowData}=useFetch('/tv/popular')
  const {data : onTheAirData}=useFetch('/tv/on_the_air');

  const fetchTrendingData = async () => {
    try { 
      const response = await axios.get('/trending/all/week');
      dispatch(setBannerData(response.data.results))
    } catch (error) {
      console.log("hellogg")
      console.log("eror", error)
    }
  }
  const fetchConfiguration = async () => {
    try {
      const response = await axios.get('/configuration');
      dispatch(setImageURL(response.data.images.secure_base_url + "original"))
    } catch (error) {
      console.log("error", error)
    }
  }



  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
     
    fetchTrendingData();
    fetchConfiguration();
  }, []);


  const trendingMovie = useSelector(state => state.racstarData.bannerData);
 

  return (
    <>
      <Header />
      <ScrollView style={{backgroundColor:"black"}} className='bg-black w-full h-full' showsVerticalScrollIndicator={false}>
        <BannerHome />
        <HorizontalScrollCard data={trendingMovie} heading={"Trending Show"} trending={true} media_type={"movie"} />
        <HorizontalScrollCard data={nowPlayingData} heading={"Now Playing"} media_type={"movie"}/>
        <HorizontalScrollCard data={topRatedData} heading={"Top Rated"} media_type={"movie"}/>
        <HorizontalScrollCard data={popularShowData} heading={"Popular Show"} media_type={"tv"}/>
        <HorizontalScrollCard data={onTheAirData} heading={"On The Air"} media_type={"tv"}/>

        <View className='top-20'>
          <Footer />
        </View>
        
      </ScrollView>
      
    </>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})