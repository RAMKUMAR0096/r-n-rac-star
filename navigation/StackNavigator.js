import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import Entypo from '@expo/vector-icons/Entypo';
import ExploreScreen from '../screens/ExploreScreen';
import DetailScreen from '../screens/DetailScreen';
import SearchScreen from '../screens/SearchScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import TelevisionScreen from '../screens/TelevisionScreen';
import MovieScreen from '../screens/MovieScreen';


const StackNavigator = () => {

    const Stack = createNativeStackNavigator();
    const Tab = createBottomTabNavigator();

    function ButtomTabs() {
        return (
            <Tab.Navigator>
                <Tab.Screen name="Home" component={HomeScreen} options={{
                    tabBarLabel: "Home",
                    tabBarLabelStyle: { color: "black" },
                    headerShown: false,
                    tabBarIcon: ({ focused }) =>
                        focused ? (
                            <Entypo name="home" size={24} color="#fac473" />
                        ) : (
                            <AntDesign name="home" size={24} color="black" />
                        )
                }} />
                <Tab.Screen name="TV" initialParams={{ type: "tv" }} component={TelevisionScreen} options={{
                    tabBarLabel: "TV Shows",
                    tabBarLabelStyle: { color: "black" },
                    headerShown: false,
                    tabBarIcon: ({ focused }) =>
                        focused ? (
                            <MaterialCommunityIcons name="television-classic" size={24} color="#fac473" />
                        ) : (
                            <MaterialCommunityIcons name="television-classic" size={24} color="black" />
                        )
                }} />
                <Tab.Screen name="Movie" initialParams={{ type: "movie" }} component={MovieScreen} options={{
                    tabBarLabel: "Movies",
                    tabBarLabelStyle: { color: "black" },
                    headerShown: false,
                    tabBarIcon: ({ focused }) =>
                        focused ? (
                            <MaterialCommunityIcons name="movie-open-play" size={24} color="#fac473" />
                        ) : (
                            <MaterialCommunityIcons name="movie-open-play" size={24} color="black" />
                        )
                }} />
                <Tab.Screen name="Search" component={SearchScreen} options={{
                    tabBarLabel: "Search",
                    tabBarLabelStyle: { color: "black" },
                    headerShown: false,
                    tabBarIcon: ({ focused }) =>
                        focused ? (
                            <Feather name="search" size={24} color="#fac473" />
                        ) : (
                            <Feather name="search" size={24} color="black" />
                        )
                }} />
            </Tab.Navigator>
        )
    }
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Main" component={ButtomTabs} options={{ headerShown: false }} />
                {/* <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} /> */}
                {/* <Stack.Screen name="Explore" component={ExploreScreen} options={{ headerShown: false }} /> */}
                <Stack.Screen name="Detail" component={DetailScreen} options={{ headerShown: false }} />
                {/* <Stack.Screen name="TV" component={TelevisionScreen} options={{ headerShown: false }} /> */}
                {/* <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} /> */}

            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default StackNavigator

const styles = StyleSheet.create({})