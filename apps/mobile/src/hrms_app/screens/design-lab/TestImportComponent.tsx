import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

const TestImportComponent = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Count: {count}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.buttonText}>
          Increase Count
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    margin: 15,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
  },
  text: {
    fontSize: 20,
    color: '#222',
    marginBottom: 15,
  },
  button: {
    padding: 12,
    backgroundColor: '#2E7D32',
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default TestImportComponent;