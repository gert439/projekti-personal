import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CartProvider } from './src/context/CartContext';
import { OrderProvider } from './src/context/OrderContext';
import { UserProvider } from './src/context/UserContext';
import { FilterProvider } from './src/context/FilterContext';
import { WishlistProvider } from './src/context/WishlistContext';
import { AuthProvider } from './src/context/AuthContext';
import Icon from 'react-native-vector-icons/Ionicons';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import OrderConfirmationScreen from './src/screens/OrderConfirmationScreen';
import WishlistScreen from './src/screens/WishlistScreen';
import OrderTrackingScreen from './src/screens/OrderTrackingScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
  </Stack.Navigator>
);

const CartStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CartMain" component={CartScreen} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} />
    <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
    <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
  </Stack.Navigator>
);

const WishlistStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="WishlistMain" component={WishlistScreen} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
  </Stack.Navigator>
);

const App = () => {
  return (
    <AuthProvider>
      <UserProvider>
        <FilterProvider>
          <WishlistProvider>
            <CartProvider>
              <OrderProvider>
                <NavigationContainer>
                  <Tab.Navigator
                    screenOptions={({ route }) => ({
                      tabBarIcon: ({ focused, color, size }) => {
                        let iconName;
                        if (route.name === 'Home') {
                          iconName = focused ? 'home' : 'home-outline';
                        } else if (route.name === 'Cart') {
                          iconName = focused ? 'cart' : 'cart-outline';
                        } else if (route.name === 'Wishlist') {
                          iconName = focused ? 'heart' : 'heart-outline';
                        } else if (route.name === 'Profile') {
                          iconName = focused ? 'person' : 'person-outline';
                        }
                        return <Icon name={iconName} size={size} color={color} />;
                      },
                      tabBarActiveTintColor: '#007AFF',
                      tabBarInactiveTintColor: 'gray',
                    })}
                  >
                    <Tab.Screen name="Home" component={HomeStack} />
                    <Tab.Screen name="Wishlist" component={WishlistStack} />
                    <Tab.Screen name="Cart" component={CartStack} />
                    <Tab.Screen name="Profile" component={ProfileStack} />
                  </Tab.Navigator>
                </NavigationContainer>
              </OrderProvider>
            </CartProvider>
          </WishlistProvider>
        </FilterProvider>
      </UserProvider>
    </AuthProvider>
  );
};

export default App;