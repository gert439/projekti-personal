import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, login, register } = useAuth();
  const { orders } = useOrders();
  const { wishlist } = useWishlist();
  
  const [isLoginModalVisible, setLoginModalVisible] = useState(false);
  const [isRegisterModalVisible, setRegisterModalVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // Statistikat e përdoruesit
  const stats = [
    { 
      label: 'Orders', 
      value: user?.orders || orders?.length || 0, 
      icon: 'cube-outline',
      color: '#007AFF',
      onPress: () => navigation.navigate('Orders') // Shtuar navigimi
    },
    { 
      label: 'Wishlist', 
      value: wishlist?.length || 0, 
      icon: 'heart-outline',
      color: '#ff4444',
      onPress: () => navigation.navigate('Wishlist') // Shtuar navigimi
    },
    { 
      label: 'Reviews', 
      value: user?.reviews || 0, 
      icon: 'star-outline',
      color: '#FFD700',
      onPress: () => Alert.alert('Coming Soon', 'Reviews feature coming soon!')
    },
    { 
      label: 'Points', 
      value: user?.points || 1250, 
      icon: 'gift-outline',
      color: '#4CAF50',
      onPress: () => Alert.alert('Points', `You have ${user?.points || 1250} points`)
    }
  ];

  // Opsionet e menysë me navigim
  const menuItems = [
    {
      id: 1,
      title: 'My Orders',
      icon: 'cube-outline',
      screen: 'Orders',
      count: orders?.length,
      onPress: () => navigation.navigate('Orders')
    },
    {
      id: 2,
      title: 'Wishlist',
      icon: 'heart-outline',
      screen: 'Wishlist',
      count: wishlist?.length,
      onPress: () => navigation.navigate('Wishlist')
    },
    {
      id: 3,
      title: 'Address Book',
      icon: 'location-outline',
      screen: 'Addresses',
      count: user?.addresses?.length || 2,
      onPress: () => Alert.alert('Coming Soon', 'Address book coming soon!')
    },
    {
      id: 4,
      title: 'Payment Methods',
      icon: 'card-outline',
      screen: 'Payments',
      count: user?.paymentMethods?.length || 1,
      onPress: () => Alert.alert('Coming Soon', 'Payment methods coming soon!')
    },
    {
      id: 5,
      title: 'Notifications',
      icon: 'notifications-outline',
      screen: 'Notifications',
      count: 3,
      onPress: () => Alert.alert('Coming Soon', 'Notifications coming soon!')
    },
    {
      id: 6,
      title: 'Settings',
      icon: 'settings-outline',
      screen: 'Settings',
      onPress: () => Alert.alert('Coming Soon', 'Settings coming soon!')
    },
    {
      id: 7,
      title: 'Help & Support',
      icon: 'help-circle-outline',
      screen: 'Support',
      onPress: () => navigation.navigate('Services') // Shkon te Services
    },
    {
      id: 8,
      title: 'About App',
      icon: 'information-circle-outline',
      screen: 'About',
      onPress: () => Alert.alert('About', 'Mobile Shop App Version 1.0.0')
    }
  ];

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      setLoginModalVisible(false);
      setEmail('');
      setPassword('');
      Alert.alert('Success', 'Logged in successfully!');
    } else {
      Alert.alert('Error', result.error || 'Login failed');
    }
  };

  const handleRegister = async () => {
    if (!name || !email || !password || !phone) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const result = await register({ name, email, password, phone });
    if (result.success) {
      setRegisterModalVisible(false);
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
      Alert.alert('Success', 'Account created successfully!');
    } else {
      Alert.alert('Error', result.error || 'Registration failed');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: () => {
            logout();
            Alert.alert('Success', 'Logged out successfully');
          },
          style: 'destructive'
        }
      ]
    );
  };

  // Nëse përdoruesi nuk është i kyçur
  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.notLoggedInContainer}>
          <View style={styles.iconCircle}>
            <Icon name="person-outline" size={60} color="#007AFF" />
          </View>
          
          <Text style={styles.welcomeTitle}>Welcome to Mobile Shop</Text>
          <Text style={styles.welcomeText}>
            Sign in to access your profile, orders, and wishlist
          </Text>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => setLoginModalVisible(true)}
          >
            <Text style={styles.loginButtonText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => setRegisterModalVisible(true)}
          >
            <Text style={styles.registerButtonText}>Create Account</Text>
          </TouchableOpacity>

          <Text style={styles.guestText}>
            Continue as Guest
          </Text>
        </ScrollView>

        {/* Login Modal */}
        <Modal
          visible={isLoginModalVisible}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Sign In</Text>
                <TouchableOpacity onPress={() => setLoginModalVisible(false)}>
                  <Icon name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>

              <View style={styles.inputContainer}>
                <Icon name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputContainer}>
                <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalButton} onPress={handleLogin}>
                <Text style={styles.modalButtonText}>Sign In</Text>
              </TouchableOpacity>

              <View style={styles.modalFooter}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => {
                  setLoginModalVisible(false);
                  setRegisterModalVisible(true);
                }}>
                  <Text style={styles.footerLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Register Modal */}
        <Modal
          visible={isRegisterModalVisible}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Create Account</Text>
                <TouchableOpacity onPress={() => setRegisterModalVisible(false)}>
                  <Icon name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>

              <View style={styles.inputContainer}>
                <Icon name="person-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={styles.inputContainer}>
                <Icon name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputContainer}>
                <Icon name="call-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Phone Number"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputContainer}>
                <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              <TouchableOpacity style={styles.modalButton} onPress={handleRegister}>
                <Text style={styles.modalButtonText}>Sign Up</Text>
              </TouchableOpacity>

              <View style={styles.modalFooter}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => {
                  setRegisterModalVisible(false);
                  setLoginModalVisible(true);
                }}>
                  <Text style={styles.footerLink}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    );
  }

  // Nëse përdoruesi është i kyçur
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header me profil */}
        <View style={styles.profileHeader}>
          <Image 
            source={{ uri: user.avatar || 'https://i.pravatar.cc/150?img=1' }} 
            style={styles.profileImage} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileEmail}>{user.email}</Text>
            <Text style={styles.profileMember}>Member since {user.memberSince}</Text>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Icon name="create-outline" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {/* Stats - Tani janë të klikueshme */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.statItem}
              onPress={stat.onPress}
            >
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <Icon name={stat.icon} size={24} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Menu Items - Tani kanë onPress */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuLeft}>
                <Icon name={item.icon} size={22} color="#007AFF" />
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <View style={styles.menuRight}>
                {item.count && (
                  <View style={styles.menuBadge}>
                    <Text style={styles.menuBadgeText}>{item.count}</Text>
                  </View>
                )}
                <Icon name="chevron-forward" size={20} color="#999" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="log-out-outline" size={22} color="#ff4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  notLoggedInContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    minHeight: 600,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  loginButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginBottom: 15,
    width: '100%',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  registerButton: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginBottom: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  registerButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  guestText: {
    color: '#999',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  profileMember: {
    fontSize: 12,
    color: '#999',
  },
  editButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 15,
    marginBottom: 10,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  menuContainer: {
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuTitle: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBadge: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 10,
  },
  menuBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 12,
  },
  logoutText: {
    fontSize: 16,
    color: '#ff4444',
    marginLeft: 10,
    fontWeight: '600',
  },
  versionText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginBottom: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 12,
    backgroundColor: '#f8f8f8',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: '#007AFF',
    fontSize: 14,
  },
  modalButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#666',
    fontSize: 14,
  },
  footerLink: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ProfileScreen;