import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { items } from "../data/produtos";

export default function detail() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const product = items.find(p => p.id === id);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.view}>
                <Text style={styles.title}>{product?.title}</Text>
                <Image
                    source={product?.image}
                    style={styles.image}
                />
                <Text style={styles.description}>{product?.description}</Text>
                <Text style={styles.price}>Preço: R$ {Number(product?.price).toFixed(2)}</Text>
                <TouchableOpacity 
                    onPress={() => router.back()}
                    style={styles.button}
                    >
                    <Text>Voltar</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>        
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dbdbdbff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  view: {
    backgroundColor: '#8dbec2ff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
    padding: 20,
    borderRadius: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  image: {
    width: 300,
    height: 400,
  },
  description: {
    fontSize: 14,
    textDecorationLine: 'underline'
  },
  price: {
    color: '#0e532bff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  }
});
