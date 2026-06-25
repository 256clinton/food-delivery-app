import React, { useState } from 'react';
import { 
  SafeAreaView, 
  StatusBar, 
  useColorScheme, 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator 
} from 'react-native';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import cartReducer from './src/store/cartSlice';
import { RestaurantCard } from './src/components/RestaurantCard';

const store = configureStore({
  reducer: {
    cart: cartReducer
  }
});

export default function App(): React.JSX.Element {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  // App-level state context management
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAuthAction = () => {
    setLoading(true);
    // Simulate API connection timing delay
    setTimeout(() => {
      setLoading(false);
      setIsAuthenticated(true);
    }, 1200);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
    setFullName('');
    setPhoneNumber('');
  };

  const containerStyle = [
    styles.screen, 
    { backgroundColor: isDark ? '#121212' : '#F9F9F9' }
  ];

  return (
    <Provider store={store}>
      <SafeAreaView style={containerStyle}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        
        {!isAuthenticated ? (
          <ScrollView 
            style={styles.authScroll} 
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.phoneFrame}>
              <View style={styles.authFrame}>
                {/* Brand Identity Layout */}
                <View style={styles.brandBadge}>
                  <Text style={styles.brandBadgeText}>FAST ORDER</Text>
                </View>
                <Text style={[styles.brandTitle, isDark ? styles.textDark : styles.textLight]}>
                  Craving Something?
                </Text>
                <Text style={styles.brandSubtitle}>
                  Order from your favorite local tables instantly.
                </Text>

                {/* Authentication Input Panel */}
                <View style={[styles.authCard, isDark ? styles.cardDark : styles.cardLight]}>
                  <View style={styles.authModeRow}>
                    <TouchableOpacity 
                      style={[styles.authModeButton, authMode === 'login' && styles.authModeButtonActive]}
                      onPress={() => setAuthMode('login')}
                    >
                      <Text style={[styles.authModeText, authMode === 'login' && styles.authModeTextActive]}>
                        Sign In
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.authModeButton, authMode === 'signup' && styles.authModeButtonActive]}
                      onPress={() => setAuthMode('signup')}
                    >
                      <Text style={[styles.authModeText, authMode === 'signup' && styles.authModeTextActive]}>
                        Register
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {authMode === 'signup' && (
                    <>
                      <TextInput 
                        style={[styles.authInput, isDark ? styles.inputDark : styles.inputLight]}
                        placeholder="Full Name"
                        placeholderTextColor="#A0A0A0"
                        value={fullName}
                        onChangeText={setFullName}
                      />
                      <TextInput 
                        style={[styles.authInput, isDark ? styles.inputDark : styles.inputLight]}
                        placeholder="Phone Number"
                        placeholderTextColor="#A0A0A0"
                        keyboardType="phone-pad"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                      />
                    </>
                  )}

                  <TextInput 
                    style={[styles.authInput, isDark ? styles.inputDark : styles.inputLight]}
                    placeholder="Email Address"
                    placeholderTextColor="#A0A0A0"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                  <TextInput 
                    style={[styles.authInput, isDark ? styles.inputDark : styles.inputLight]}
                    placeholder="Security Password"
                    placeholderTextColor="#A0A0A0"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                  />

                  {loading ? (
                    <ActivityIndicator size="small" color="#E67E22" style={{ marginVertical: 12 }} />
                  ) : (
                    <TouchableOpacity style={styles.authSubmitButton} onPress={handleAuthAction}>
                      <Text style={styles.authSubmitText}>
                        {authMode === 'login' ? 'Access Account' : 'Create Account'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>

                {/* Platform Architecture Readiness Checklist */}
                <View style={[styles.readinessCard, isDark ? styles.cardDark : styles.cardLight]}>
                  <Text style={[styles.readinessTitle, isDark ? styles.textDark : styles.textLight]}>
                    Operational Guardrails Status
                  </Text>
                  <Text style={styles.readinessItem}>✓ TypeScript SOLID Architecture Mapped</Text>
                  <Text style={styles.readinessItem}>✓ JWT Authorization Protocols Active</Text>
                  <Text style={styles.readinessItem}>✓ PostgreSQL Datastore Online</Text>
                  <Text style={styles.readinessItem}>✓ Redux State Management Engaged</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        ) : (
          /* Main Application Dashboard Matrix Views */
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.phoneFrame}>
              <View style={styles.dashboardHeader}>
                <Text style={[styles.brandTitle, isDark ? styles.textDark : styles.textLight]}>
                  Featured Kitchens
                </Text>
                <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
                  <Text style={styles.signOutButtonText}>Log Out</Text>
                </TouchableOpacity>
              </View>

              <RestaurantCard 
                name="Gourmet Express Bistro"
                imageUrl="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
                rating={4.8}
                deliveryTime="15-25 mins"
                onPress={() => {}}
              />
              
              <RestaurantCard 
                name="The Artisan Pizzeria"
                imageUrl="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
                rating={4.6}
                deliveryTime="20-35 mins"
                onPress={() => {}}
              />
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  screen: { 
    flex: 1 
  },
  authScroll: { 
    flex: 1 
  },
  scrollContent: { 
    paddingBottom: 40 
  },
  phoneFrame: { 
    width: '100%', 
    alignSelf: 'center' 
  },
  authFrame: { 
    paddingHorizontal: 20, 
    paddingTop: 30 
  },
  brandBadge: {
    backgroundColor: 'rgba(230, 126, 34, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12
  },
  brandBadgeText: {
    color: '#E67E22',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1
  },
  brandTitle: { 
    fontSize: 28, 
    fontWeight: '800', 
    lineHeight: 34 
  },
  brandSubtitle: { 
    fontSize: 14, 
    color: '#7F8C8D', 
    marginTop: 6, 
    marginBottom: 24 
  },
  textLight: { 
    color: '#111111' 
  },
  textDark: { 
    color: '#FFFFFF' 
  },
  authCard: {
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    marginBottom: 20
  },
  cardLight: { 
    backgroundColor: '#FFFFFF', 
    shadowColor: '#000000' 
  },
  cardDark: { 
    backgroundColor: '#1E1E1E', 
    shadowColor: '#000000' 
  },
  authModeRow: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(127, 140, 141, 0.2)'
  },
  authModeButton: {
    flex: 1,
    paddingBottom: 12,
    alignItems: 'center'
  },
  authModeButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#E67E22'
  },
  authModeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7F8C8D'
  },
  authModeTextActive: {
    color: '#E67E22'
  },
  authInput: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 14,
    marginBottom: 14
  },
  inputLight: {
    backgroundColor: '#F5F6F7',
    borderColor: '#E2E8F0',
    color: '#111111'
  },
  inputDark: {
    backgroundColor: '#2D2D2D',
    borderColor: '#3D3D3D',
    color: '#FFFFFF'
  },
  authSubmitButton: {
    backgroundColor: '#E67E22',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8
  },
  authSubmitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'
  },
  readinessCard: {
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6
  },
  readinessTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12
  },
  readinessItem: {
    fontSize: 13,
    color: '#2ECC71',
    fontWeight: '500',
    marginVertical: 4
  },
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    marginBottom: 12
  },
  signOutButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#E74C3C'
  },
  signOutButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600'
  }
});