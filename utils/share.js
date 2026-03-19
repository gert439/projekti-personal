import { Share } from 'react-native';

export const shareProduct = async (product) => {
  try {
    const result = await Share.share({
      message: `Check out this ${product.name} for $${product.price} at Mobile Shop!`,
      title: 'Mobile Shop Product',
      url: product.image // Nëse do të përfshish URL
    });
    
    if (result.action === Share.sharedAction) {
      console.log('Shared successfully');
    }
  } catch (error) {
    console.error('Error sharing:', error);
  }
};

export const shareOrder = async (order) => {
  try {
    const message = `I just ordered ${order.items.length} items from Mobile Shop! Total: $${order.total}`;
    await Share.share({
      message,
      title: 'My Order'
    });
  } catch (error) {
    console.error('Error sharing:', error);
  }
};