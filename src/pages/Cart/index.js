import React from "react";
import { View, Text } from "react-native";
import styles from "./style";

export default function Cart() {
  return (
    <View style={styles.container}>
      <Text>Seu carrinho</Text>
      <Text>Total: R$ 0,00</Text>
    </View>
  );
}
