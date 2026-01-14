// ExploreScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ExploreScreen = ({ route }) => {
  const type = route.params?.type; // "tv" or "movie"
  return (
    <View style={styles.container}>
      <Text>{type === 'tv' ? 'TV Shows' : 'Movies'}</Text>
    </View>
  );
};

export default ExploreScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
