import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { items } from '../data/produtos';

export default function App() {
  //Uso de Ia ponto 3
  const router = useRouter();

  //Uso de Ia ponto 1 e ponto 2
  const renderItem = ({ item }: { item: typeof items[0] }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push({ pathname: '/detail', params: { id: item.id }, })}
      >
      <Text>{item.title}</Text>
      <Text>{item.description}</Text>
      <Text>R$ {item.price.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.view}>
        <Text style={styles.title}>Lista de Produtos</Text>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dbdbdbff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  view: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#8dbec2ff',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 4 },
    padding: 5,
  }
});