import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../../components/Header';

const COLORS = {
  primary: '#1A3C6E',
  accent: '#E8A020',
  white: '#FFFFFF',
  bg: '#F4F6FA',
  success: '#2E7D32',
  warning: '#F57C00',
  danger: '#C62828',
  textPrimary: '#1A1A2E',
  textSecond: '#5C6B8A',
  border: '#DDE3EE',
  inputBg: '#EEF1F8',
};

const PAST_SURVEYS = [
  {
    surveyId: 'SVY-2024-00891',
    surveyDate: '12 Jun 2025',
    propertyId: 'PDA-PRY-2021-00441',
    address: '14/3, Stanley Road, Civil Lines, Prayagraj',
    result: 'Verified',
    recommendation: 'No Action Required',
    surveyorId: 'SRV-PDA-001',
  },
  {
    surveyId: 'SVY-2024-00876',
    surveyDate: '10 Jun 2025',
    propertyId: 'PDA-PRY-2019-00887',
    address: '7A, Lowther Road, George Town, Prayagraj',
    result: 'Unauthorized Construction',
    recommendation: 'Challan Recommended',
    surveyorId: 'SRV-PDA-001',
  },
  {
    surveyId: 'SVY-2024-00843',
    surveyDate: '05 Jun 2025',
    propertyId: null,
    address: 'Near Triveni Marg, Phaphamau, Prayagraj',
    result: 'New Property Identified',
    recommendation: 'Warning Recommended',
    surveyorId: 'SRV-PDA-001',
  },
];

export default function SurveyHistoryScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [surveys, setSurveys] = useState(PAST_SURVEYS);

  const getResultColor = (result) => {
    switch (result) {
      case 'Verified':
        return COLORS.success;
      case 'Data Mismatch':
      case 'New Property Identified':
        return '#2196F3';
      case 'Unauthorized Construction':
      case 'Unauthorized Property':
        return COLORS.danger;
      default:
        return COLORS.warning;
    }
  };

  const filteredSurveys = surveys.filter((survey) => {
    const matchesSearch =
      survey.surveyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.result.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === 'All' ||
      survey.result === filter;
    return matchesSearch && matchesFilter;
  });

  const handleViewDetails = (survey) => {
    Alert.alert(
      `Survey Details - ${survey.surveyId}`,
      `Date: ${survey.surveyDate}\nAddress: ${survey.address}\nResult: ${survey.result}\nRecommendation: ${survey.recommendation}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Survey History" onMenuPress={() => navigation.openDrawer()} />
      <View style={styles.content}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Survey ID, Address, Result..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.textSecond}
        />

        <ScrollView
          horizontal
          style={styles.filterScroll}
          showsHorizontalScrollIndicator={false}
        >
          {['All', 'Verified', 'Data Mismatch', 'Unauthorized Construction', 'New Property Identified'].map((item) => (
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
          data={filteredSurveys}
          keyExtractor={(item) => item.surveyId}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No surveys found</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.surveyCard}>
              <View style={styles.surveyHeader}>
                <Text style={styles.surveyId}>{item.surveyId}</Text>
                <Text style={styles.surveyDate}>{item.surveyDate}</Text>
              </View>
              <Text style={styles.address}>{item.address}</Text>
              <View style={styles.badgesRow}>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: getResultColor(item.result) + '20' },
                  ]}
                >
                  <Text style={[styles.badgeText, { color: getResultColor(item.result) }]}>
                    {item.result}
                  </Text>
                </View>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: COLORS.accent + '20' },
                  ]}
                >
                  <Text style={[styles.badgeText, { color: COLORS.accent }]}>
                    {item.recommendation}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.detailsButton}
                onPress={() => handleViewDetails(item)}
              >
                <Text style={styles.detailsButtonText}>View Details</Text>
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
  surveyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  surveyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  surveyId: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  surveyDate: {
    fontSize: 12,
    color: COLORS.textSecond,
  },
  address: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  detailsButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  detailsButtonText: {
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