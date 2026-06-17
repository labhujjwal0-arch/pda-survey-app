import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from '../src/screens/DashboardScreen';
import SurveyListScreen from '../src/screens/SurveyListScreen';
import SurveyHistoryScreen from '../src/screens/SurveyHistoryScreen';
import ProfileScreen from '../src/screens/ProfileScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewSurveyScreen from '../src/screens/NewSurveyScreen';
import PropertyVerificationScreen from '../src/screens/PropertyVerificationScreen';
import MapVerificationScreen from '../src/screens/MapVerificationScreen';
import ConstructionDetailsScreen from '../src/screens/ConstructionDetailsScreen';
import EvidenceUploadScreen from '../src/screens/EvidenceUploadScreen';
import SurveyResultScreen from '../src/screens/SurveyResultScreen';
import SurveyRecommendationScreen from '../src/screens/SurveyRecommendationScreen';
import SurveySuccessScreen from '../src/screens/SurveySuccessScreen';

const COLORS = {
  primary: '#1A3C6E',
  accent: '#E8A020',
  white: '#FFFFFF',
  border: '#DDE3EE',
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardMain" component={DashboardScreen} />
      <Stack.Screen name="NewSurvey" component={NewSurveyScreen} />
      <Stack.Screen name="PropertyVerification" component={PropertyVerificationScreen} />
      <Stack.Screen name="MapVerification" component={MapVerificationScreen} />
      <Stack.Screen name="ConstructionDetails" component={ConstructionDetailsScreen} />
      <Stack.Screen name="EvidenceUpload" component={EvidenceUploadScreen} />
      <Stack.Screen name="SurveyResult" component={SurveyResultScreen} />
      <Stack.Screen name="SurveyRecommendation" component={SurveyRecommendationScreen} />
      <Stack.Screen name="SurveySuccess" component={SurveySuccessScreen} />
    </Stack.Navigator>
  );
}

function SurveysStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SurveyListMain" component={SurveyListScreen} />
      <Stack.Screen name="PropertyVerification" component={PropertyVerificationScreen} />
      <Stack.Screen name="MapVerification" component={MapVerificationScreen} />
      <Stack.Screen name="ConstructionDetails" component={ConstructionDetailsScreen} />
      <Stack.Screen name="EvidenceUpload" component={EvidenceUploadScreen} />
      <Stack.Screen name="SurveyResult" component={SurveyResultScreen} />
      <Stack.Screen name="SurveyRecommendation" component={SurveyRecommendationScreen} />
      <Stack.Screen name="SurveySuccess" component={SurveySuccessScreen} />
    </Stack.Navigator>
  );
}

function HistoryStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SurveyHistoryMain" component={SurveyHistoryScreen} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.border,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
          elevation: 8,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardStack}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <>
              <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={color} />
              {focused && <Ionicons name="ellipse" size={6} color={COLORS.accent} />}
            </>
          ),
        }}
      />
      <Tab.Screen
        name="Surveys"
        component={SurveysStack}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <>
              <Ionicons name={focused ? 'clipboard' : 'clipboard-outline'} size={size} color={color} />
              {focused && <Ionicons name="ellipse" size={6} color={COLORS.accent} />}
            </>
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryStack}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <>
              <Ionicons name={focused ? 'time' : 'time-outline'} size={size} color={color} />
              {focused && <Ionicons name="ellipse" size={6} color={COLORS.accent} />}
            </>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <>
              <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />
              {focused && <Ionicons name="ellipse" size={6} color={COLORS.accent} />}
            </>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
