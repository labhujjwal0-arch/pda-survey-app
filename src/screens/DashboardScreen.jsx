import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../../components/Header';

const COLORS = {
  primary: '#1A3C6E',
  accent: '#E8A020',
  white: '#FFFFFF',
  bg: '#F4F6FA',
  success: '#2E7D32',
  danger: '#C62828',
  textPrimary: '#1A1A2E',
  textSecond: '#5C6B8A',
  border: '#DDE3EE',
};

const PAST_SURVEYS = [
  {
    surveyId: 'SVY-2024-00891',
    surveyDate: '12 Jun 2025',
    propertyId: 'PDA-PRY-2021-00441',
    address: '14/3, Stanley Road, Civil Lines',
    result: 'Verified',
    recommendation: 'No Action Required',
    surveyorId: 'SRV-PDA-001',
  },
  {
    surveyId: 'SVY-2024-00876',
    surveyDate: '10 Jun 2025',
    propertyId: 'PDA-PRY-2019-00887',
    address: '7A, Lowther Road, George Town',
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

export default function DashboardScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [stats] = useState({ surveysToday: 3, verified: 2, flagged: 1 });

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await AsyncStorage.getItem('pda_user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    };
    fetchUser();
  }, []);

  const getResultColor = (result) => {
    switch (result) {
      case 'Verified':
        return COLORS.success;
      case 'Unauthorized Construction':
        return COLORS.danger;
      case 'New Property Identified':
        return '#2196F3';
      default:
        return COLORS.accent;
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Dashboard" onMenuPress={() => navigation.openDrawer()} />
      <ScrollView style={styles.content}>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>
            Good Morning, {user?.name?.split(' ')[0] || 'Surveyor'}!
          </Text>
          <Text style={styles.zoneText}>
            {user?.zone || 'Zone 3 — Civil Lines'} | Wed, 18 Jun 2025
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.surveysToday}</Text>
            <Text style={styles.statLabel}>Surveys Today</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: COLORS.success }]}>{stats.verified}</Text>
            <Text style={styles.statLabel}>Verified</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: COLORS.danger }]}>{stats.flagged}</Text>
            <Text style={styles.statLabel}>Flagged</Text>
          </View>
        </View>

        <View style={styles.quickActionsGrid}>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('NewSurvey')}
          >
            <Ionicons name="document-text" size={32} color={COLORS.primary} style={styles.quickActionIcon} />
            <Text style={styles.quickActionText}>Start New Survey</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('History')}
          >
            <Ionicons name="time" size={32} color={COLORS.primary} style={styles.quickActionIcon} />
            <Text style={styles.quickActionText}>My Survey History</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('Surveys')}
          >
            <Ionicons name="home" size={32} color={COLORS.primary} style={styles.quickActionIcon} />
            <Text style={styles.quickActionText}>Registered Properties</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person" size={32} color={COLORS.primary} style={styles.quickActionIcon} />
            <Text style={styles.quickActionText}>My Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.noticeCard}>
          <Ionicons name="megaphone" size={20} color={COLORS.accent} style={styles.noticeIcon} />
          <Text style={styles.noticeText}>
            All surveys must include GPS & photograph evidence. Submission without evidence will be rejected.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
        </View>

        {PAST_SURVEYS.map((survey) => (
          <View key={survey.surveyId} style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activitySurveyId}>{survey.surveyId}</Text>
              <Text style={styles.activityDate}>{survey.surveyDate}</Text>
            </View>
            <Text style={styles.activityAddress}>{survey.address}</Text>
            <View
              style={[
                styles.resultBadge,
                { backgroundColor: getResultColor(survey.result) + '20' },
              ]}
            >
              <Text style={[styles.resultText, { color: getResultColor(survey.result) }]}>
                {survey.result}
              </Text>
            </View>
          </View>
        ))}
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
  welcomeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  zoneText: {
    fontSize: 14,
    color: COLORS.textSecond,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecond,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    marginHorizontal: -4,
  },
  quickActionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    width: '48%',
    margin: 4,
    alignItems: 'center',
    elevation: 2,
  },
  quickActionIcon: {
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  noticeCard: {
    backgroundColor: COLORS.accent + '20',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  noticeIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  noticeText: {
    fontSize: 14,
    color: COLORS.accent,
    lineHeight: 20,
    flex: 1,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  activityCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  activitySurveyId: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  activityDate: {
    fontSize: 12,
    color: COLORS.textSecond,
  },
  activityAddress: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  resultBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  resultText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
