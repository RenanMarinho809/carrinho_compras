import React, { useState } from "react";
import { View, Text, FlatList } from "react-native";

import styles from "./style";
import { useContext } from "react";

import Carditem from "../../components/Carditem";
import { CartContext } from "../../contexts/CartContext";

export default function Cart() {
  const { cart, addItemCart, removeItemCart, total } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => <Text>Carrinho vazio...</Text>}
        renderItem={({ item }) => (
          <Carditem
            data={item}
            addAmount={() => addItemCart(item)}
            removeAmount={() => removeItemCart(item)}
          />
        )}
        ListFooterComponent={() => (
          <Text style={styles.total}>Total: R$ {total}</Text>
        )}
      />
    </View>
  );
}
