
import React from 'react';

import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

import CourseListScreen from './src/screens/CourseListScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#172554"
      />

      <CourseListScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#172554',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : Platform.OS === 'ios'
          ? 54
          : 0,

    paddingBottom:
      Platform.OS === 'ios' ? 24 : 0,
  },
});
