import { Alert, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const setupNotifications = async () => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const scheduleOrderNotification = async (order) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Order Confirmed! 🎉',
      body: `Your order #${order.orderNumber} has been confirmed. Total: $${order.total}`,
      data: { orderId: order.id },
    },
    trigger: { seconds: 2 },
  });
};

export const showAlert = (title, message, buttons) => {
  Alert.alert(title, message, buttons);
};