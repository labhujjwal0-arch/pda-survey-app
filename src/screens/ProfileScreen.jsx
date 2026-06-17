import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../../components/Header';

const COLORS = {
  primary: '#1A3C6E',
  accent: '#E8A020',
  white: '#FFFFFF',
  bg: '#F4F6FA',
  textPrimary: '#1A1A2E',
  textSecond: '#5C6B8A',
  border: '#DDE3EE',
  danger: '#C62828',
};

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [gpsAutoCapture, setGpsAutoCapture] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await AsyncStorage.getItem('pda_user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    };
    fetchUser();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('pda_user');
            navigation.navigate('Login');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Profile" onMenuPress={() => navigation.openDrawer()} />
      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'SR'}
            </Text>
          </View>
          <Text style={styles.name}>{user?.name || 'Surveyor'}</Text>
          <Text style={styles.designation}>{user?.designation || 'Field Surveyor'}</Text>
          <Text style={styles.id}>{user?.id || 'SRV-PDA-001'}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={20} color={COLORS.primary} style={styles.infoIcon} />
            <Text style={styles.infoLabel}>Zone</Text>
            <Text style={styles.infoValue}>{user?.zone || 'Zone 3 — Civil Lines'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="business" size={20} color={COLORS.primary} style={styles.infoIcon} />
            <Text style={styles.infoLabel}>Ward</Text>
            <Text style={styles.infoValue}>{user?.ward || 'Ward 42 — Colonelganj'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="phone-portrait" size={20} color={COLORS.primary} style={styles.infoIcon} />
            <Text style={styles.infoLabel}>Mobile</Text>
            <Text style={styles.infoValue}>{user?.mobile || '9415112233'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="calendar" size={20} color={COLORS.primary} style={styles.infoIcon} />
            <Text style={styles.infoLabel}>Joined</Text>
            <Text style={styles.infoValue}>January 2022</Text>
          </View>
        </View>

        <Text style={styles.divider}>APP SETTINGS</Text>

        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>GPS Auto-Capture</Text>
            <Switch
              value={gpsAutoCapture}
              onValueChange={setGpsAutoCapture}
              trackColor={{ false: COLORS.border, true: COLORS.primary + '50' }}
              thumbColor={gpsAutoCapture ? COLORS.primary : COLORS.textSecond}
            />
          </View>
          <View style={[styles.settingRow, styles.settingRowLast]}>
            <Text style={styles.settingLabel}>Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: COLORS.border, true: COLORS.primary + '50' }}
              thumbColor={notifications ? COLORS.primary : COLORS.textSecond}
            />
          </View>
        </View>

        <Text style={styles.divider}>SUPPORT</Text>

        <View style={styles.settingsCard}>
          <TouchableOpacity style={styles.settingRow}>
            <Text style={styles.settingLabel}>Help & Documentation</Text>
            <Ionicons name="chevron-forward" size={24} color={COLORS.textSecond} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Text style={styles.settingLabel}>Report Issue</Text>
            <Ionicons name="chevron-forward" size={24} color={COLORS.textSecond} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.settingRow, styles.settingRowLast]}>
            <Text style={styles.settingLabel}>About PDA</Text>
            <Ionicons name="chevron-forward" size={24} color={COLORS.textSecond} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  profileCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.primary,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 4,
  },
  designation: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 4,
  },
  id: {
    fontSize: 12,
    color: COLORS.accent,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoIcon: {
    marginRight: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.textSecond,
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  divider: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecond,
    letterSpacing: 2,
    marginBottom: 12,
    marginLeft: 4,
  },
  settingsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 24,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingRowLast: {
    borderBottomWidth: 0,
  },
  settingLabel: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.danger,
    marginBottom: 24,
  },
  logoutButtonText: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: '700',
  },
});
