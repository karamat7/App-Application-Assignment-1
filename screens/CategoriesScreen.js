import React from 'react';
import { View, Text, StyleSheet, SectionList ,Image} from 'react-native';
import { gymCategories } from '../src/data/exercises';

export default function CategoriesScreen() {
  return (
    <View style={styles.container}>
      <SectionList
        sections={gymCategories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => <Text style={styles.header}>{title}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f2f2f2' },
  header: { fontSize: 22, fontWeight: 'bold', marginTop: 20, marginBottom: 10, color: '#00796b' },
  card: { backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 8, elevation: 3 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  desc: { fontSize: 14, color: '#555' },
  image: { width: '100%', height: 200, borderRadius: 8, marginBottom: 10 },
});
