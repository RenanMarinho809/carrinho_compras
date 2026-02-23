import React from "react";
import styles from "./style";

import { View, Text, TouchableOpacity } from "react-native";

export default function Product({ data, addToCart }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.price}>R$ {data.price}</Text>
      </View>
      <TouchableOpacity style={styles.buttonAdd} onPress={addToCart}>
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
