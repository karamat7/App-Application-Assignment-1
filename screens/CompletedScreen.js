import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { CompletedContext } from '../context/CompletedContext';

export default function CompletedScreen() {
  const { completed } = useContext(CompletedContext);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Completed Exercises</Text>

      {completed.length === 0 ? (
        <Text style={styles.emptyText}>No exercises completed yet!</Text>
      ) : (
        <FlatList
          data={completed}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.exerciseText}>{item.name}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0f7fa', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#00796b' },
  emptyText: { fontSize: 16, color: '#555', textAlign: 'center', marginTop: 20 },
  card: { backgroundColor: '#fff', padding: 15, marginVertical: 8, borderRadius: 10, elevation: 3 },
  exerciseText: { fontSize: 18, color: '#333' },
});
