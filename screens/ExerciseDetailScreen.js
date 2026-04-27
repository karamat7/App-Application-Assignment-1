import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Video } from 'expo-av';
import { CompletedContext } from '../context/CompletedContext';

export default function ExerciseDetailScreen({ route, navigation }) {
  const { exercise } = route.params;
  const { setCompleted } = useContext(CompletedContext);

  return (
    <View style={styles.container}>
      {exercise.video && (
        <Video
        source={typeof exercise.video === 'string' ? { uri: exercise.video } : exercise.video}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        isLooping
        />

      )}
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.description}>{exercise.description}</Text>

      <Button
        title="Mark as Complete"
        onPress={() => {
          setCompleted(prev => [...prev, exercise]);
          navigation.navigate('Completed');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 10, backgroundColor: '#f2f2f2' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#222' },
  description: { fontSize: 16, color: '#555', marginBottom: 20, textAlign: 'center' },
  video: { width: '100%', height: 200, marginBottom: 20 },
});
