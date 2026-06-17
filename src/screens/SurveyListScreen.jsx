import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../../components/Header';

const COLORS = {
  primary: '#1A3C6E',
  accent: '#E8A020',
  white: '#FFFFFF',
  bg: '#F4F6FA',
  success: '#2E7D32',
  warning: '#F57C00',
  textPrimary: '#1A1A2E',
  textSecond: '#5C6B8A',
  border: '#DDE3EE',
  inputBg: '#EEF1F8',
};

const REGISTERED_PROPERTIES = [
  {
    propertyId: 'PDA-PRY-2021-00441',
    ownerName: 'Ramesh Chandra Gupta',
    address: '14/3, Stanley Road, Civil Lines, Prayagraj - 211001',
    landmark: 'Near Alfred Park Gate No. 2',
    ward: 'Ward 42 — Colonelganj',
    zone: 'Zone 3 — Civil Lines',
    natureOfConstruction: 'Residential',
    approvedFloors: 2,
    approvedMapAvailable: true,
    lat: 25.4536,
    lng: 81.8439,
    status: 'Active',
  },
  {
    propertyId: 'PDA-PRY-2019-00887',
    ownerName: 'Meena Tiwari',
    address: '7A, Lowther Road, George Town, Prayagraj - 211002',
    landmark: 'Opposite High Court Gate 3',
    ward: 'Ward 38 — George Town',
    zone: 'Zone 2 — Sadar',
    natureOfConstruction: 'Commercial',
    approvedFloors: 3,
    approvedMapAvailable: true,
    lat: 25.4482,
    lng: 81.8312,
    status: 'Active',
  },
  {
    propertyId: 'PDA-PRY-2020-01123',
    ownerName: 'Hari Prasad Yadav',
    address: '55, Elgin Road, Allahpur, Prayagraj - 211006',
    landmark: 'Near Allahpur Market Circle',
    ward: 'Ward 61 — Allahpur',
    zone: 'Zone 5 — Allahpur',
    natureOfConstruction: 'Residential',
    approvedFloors: 1,
    approvedMapAvailable: false,
    lat: 25.4301,
    lng: 81.8655,
    status: 'Under Review',
  },
  {
    propertyId: 'PDA-PRY-2022-00334',
    ownerName: 'Priya Singh Chauhan',
    address: '19, Thornhill Road, Prayagraj - 211001',
    landmark: 'Behind Muir Central College',
    ward: 'Ward 40 — Cantt',
    zone: 'Zone 3 — Civil Lines',
    natureOfConstruction: 'Residential',
    approvedFloors: 2,
    approvedMapAvailable: true,
    lat: 25.4612,
    lng: 81.8511,
    status: 'Active',
  },
  {
    propertyId: 'PDA-PRY-2018-00229',
    ownerName: 'Mohammad Azhar Khan',
    address: 'Plot 8, Kareli Bazar, Prayagraj - 211016',
    landmark: 'Near Kareli Police Chowki',
    ward: 'Ward 74 — Kareli',
    zone: 'Zone 7 — Trans-Yamuna',
    natureOfConstruction: 'Commercial',
    approvedFloors: 4,
    approvedMapAvailable: true,
    lat: 25.4189,
    lng: 81.8792,
    status: 'Active',
  },
];

export default function SurveyListScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await AsyncStorage.getItem('pda_user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    };
    fetchUser();
  }, []);

  const filteredProperties = REGISTERED_PROPERTIES.filter((property) => {
    const matchesSearch =
      property.propertyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === 'All' || property.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    return status === 'Active' ? COLORS.success : COLORS.warning;
  };

  return (
    <View style={styles.container}>
      <Header
        title="Registered Properties"
        onMenuPress={() => navigation.openDrawer()}
      />
      <View style={styles.content}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Property ID, Owner, Address"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.textSecond}
        />

        <ScrollView
          horizontal
          style={styles.filterScroll}
          showsHorizontalScrollIndicator={false}
        >
          {['All', 'Active', 'Under Review'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.filterChip,
                { backgroundColor: filter === item ? COLORS.primary : COLORS.white },
              ]}
              onPress={() => setFilter(item)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  { color: filter === item ? COLORS.white : COLORS.textPrimary },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FlatList
          data={filteredProperties}
          keyExtractor={(item) => item.propertyId}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No properties found</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.propertyCard}>
              <Text style={styles.propertyId}>{item.propertyId}</Text>
              <Text style={styles.ownerName}>{item.ownerName}</Text>
              <Text style={styles.address}>{item.address}</Text>
              <View style={styles.badgesRow}>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: COLORS.primary + '10' },
                  ]}
                >
                  <Text style={[styles.badgeText, { color: COLORS.primary }]}>
                    {item.natureOfConstruction}
                  </Text>
                </View>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: getStatusColor(item.status) + '20' },
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      { color: getStatusColor(item.status) },
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.startButton}
                onPress={() =>
                  navigation.navigate('PropertyVerification', {
                    propertyId: item.propertyId,
                    isNew: false,
                  })
                }
              >
                <Text style={styles.startButtonText}>Start Verification</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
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
  searchInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  filterScroll: {
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  propertyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  propertyId: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  ownerName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  address: {
    fontSize: 13,
    color: COLORS.textSecond,
    marginBottom: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  startButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: COLORS.textSecond,
  },
});
