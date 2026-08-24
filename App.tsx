import React from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Edge } from 'react-native-safe-area-context';
import AppFlow from './src/navigation/AppFlow';
import { colors } from './src/theme';

const APP_SAFE_AREA_EDGES: Edge[] =
  Platform.OS === 'ios' ? ['top', 'bottom'] : ['top'];

const App: React.FC = () => (
  <SafeAreaProvider>
    <SafeAreaView edges={APP_SAFE_AREA_EDGES} style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <AppFlow />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default App;
