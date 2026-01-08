import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';


export default function App() {
  const [age, setAge] = useState<string>('')

    const ageAsNumber: number = !isNaN(Number(age)) === true ? Number(age) : 0
    const maxHeartRate: number = 220 - ageAsNumber
    const lowerLimit: number = maxHeartRate * 0.65
    const upperLimit: number = maxHeartRate * 0.85
    
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Heart rate limit calculator</Text>
      <TextInput placeholder="Enter your age" 
      keyboardType="numeric" 
      value={age}
      onChangeText={setAge} />
      <Text>Your target heart rate is between {lowerLimit.toFixed(0)} bpm and {upperLimit.toFixed(0)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    flex: 1,
    backgroundColor: '#ff0000ff',
    alignItems: 'center',

  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 20,
  },
});
