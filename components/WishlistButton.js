import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useWishlist } from '../context/WishlistContext';

const WishlistButton = ({ product, size = 24 }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
    >
      <Icon 
        name={isWishlisted ? 'heart' : 'heart-outline'} 
        size={size} 
        color={isWishlisted ? '#ff4444' : '#666'} 
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 8,
  },
});

export default WishlistButton;