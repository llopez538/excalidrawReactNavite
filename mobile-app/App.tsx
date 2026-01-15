/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { SafeAreaView, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const App = () => {
  const source = Platform.OS === 'android'
    ? { uri: 'file:///android_asset/index.html' }
    : require('./www/index.html');

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        source={source}
        style={styles.webview}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default App;
