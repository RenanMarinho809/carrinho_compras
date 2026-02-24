import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./style";

export default function Carditem({ data, addAmount, removeAmount }) {
  const [amount, setAmount] = useState(data?.amount);

  function handleIncrease() {
    addAmount();
    setAmount((item) => item + 1);
  }

  function handleDecrease() {
    removeAmount();

    if (amount === 0) {
      setAmount(0);
      return;
    }

    setAmount((item) => item - 1);
  }

  return (
    <View style={styles.container}>
      <View>
        <Text>{data.name}</Text>
        <Text>R$ {data.price}</Text>
      </View>

      <View style={styles.amountContainer}>
        <TouchableOpacity style={styles.buttonAdd} onPress={handleDecrease}>
          <Text>-</Text>
        </TouchableOpacity>
        <Text style={styles.amount}>{amount}</Text>
        <TouchableOpacity style={styles.buttonAdd} onPress={handleIncrease}>
          <Text>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
