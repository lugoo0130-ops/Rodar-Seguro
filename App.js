import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View, Text, TouchableOpacity, Linking, ScrollView } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';

// --- MÓDULO 1: BOTÓN DE EMERGENCIA ---
function EmergencyScreen() {
  const contacts = [
    { id: '1', name: 'Emergencias 911', phone: '911', icon: 'alert-circle' },
    { id: '2', name: 'Asistencia Vial', phone: '018000', icon: 'construct' },
    { id: '3', name: 'Policía Federal', phone: '088', icon: 'shield-checkmark' },
  ];

  return (
    <View style={styles.darkContainer}>
      <TouchableOpacity 
        style={styles.sosButton} 
        onPress={() => Linking.openURL('tel:911')}
      >
        <Text style={styles.sosText}>SOS</Text>
      </TouchableOpacity>
      
      <Text style={styles.sectionTitle}>Contactos Rápidos</Text>
      {contacts.map(c => (
        <TouchableOpacity key={c.id} style={styles.card} onPress={() => Linking.openURL(`tel:${c.phone}`)}>
          <Ionicons name={c.icon} size={24} color="#FFD700" />
          <Text style={styles.cardText}>{c.name}</Text>
          <Ionicons name="call-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      ))}
    </View>
  );
}

// --- MÓDULO 2: MAPA DE RIESGOS (Alfajayucan) ---
function MapScreen() {
  const riskPoints = [
    { id: 1, title: 'Bache profundo', coords: { latitude: 20.408, longitude: -99.345 }, type: 'danger' },
    { id: 2, title: 'Taller "El Rayo"', coords: { latitude: 20.410, longitude: -99.340 }, type: 'repair' },
  ];

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map}
        initialRegion={{
          latitude: 20.4086,
          longitude: -99.3425,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {riskPoints.map(point => (
          <Marker 
            key={point.id} 
            coordinate={point.coords}
            pinColor={point.type === 'danger' ? 'red' : 'blue'}
          >
            <Callout>
              <Text>{point.title}</Text>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

// --- MÓDULO 3: GUÍA DE EQUIPO ---
function GuideScreen() {
  const equipment = [
    { title: 'Casco Certificado', desc: 'DOT/ECE. Reduce 40% riesgo de muerte.', icon: 'helmet-outline' },
    { title: 'Chaqueta con Protecciones', desc: 'Protección en codos y espalda.', icon: 'shirt-outline' },
    { title: 'Guantes', desc: 'Esenciales para proteger las manos en caídas.', icon: 'hand-left-outline' },
  ];

  return (
    <ScrollView style={styles.darkContainer}>
      <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Equipo Esencial (EPP)</Text>
      {equipment.map((item, index) => (
        <View key={index} style={styles.guideCard}>
          <Ionicons name={item.icon} size={40} color="#FFD700" />
          <View style={{ marginLeft: 15, flex: 1 }}>
            <Text style={styles.guideTitle}>{item.title}</Text>
            <Text style={styles.guideDesc}>{item.desc}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

// --- NAVEGACIÓN ---
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#121212' },
        headerTitleStyle: { color: '#FFD700' },
        tabBarStyle: { backgroundColor: '#121212', height: 60 },
        tabBarActiveTintColor: '#FFD700',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ color, size }) => {
          let iconName = route.name === 'Mapa' ? 'map' : route.name === 'Emergencia' ? 'warning' : 'book';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}>
        <Tab.Screen name="Mapa" component={MapScreen} />
        <Tab.Screen name="Emergencia" component={EmergencyScreen} />
        <Tab.Screen name="Guía" component={GuideScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: { flex: 1 },
  darkContainer: { flex: 1, backgroundColor: '#1a1a1a', padding: 20 },
  map: { width: '100%', height: '100%' },
  sosButton: { 
    width: 150, height: 150, borderRadius: 75, backgroundColor: '#FF4444', 
    alignSelf: 'center', justifyContent: 'center', alignItems: 'center',
    marginVertical: 40, elevation: 15, shadowColor: '#FF4444', shadowRadius: 10
  },
  sosText: { fontSize: 40, fontWeight: 'bold', color: '#FFF' },
  sectionTitle: { color: '#FFD700', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  card: { 
    flexDirection: 'row', backgroundColor: '#333', padding: 15, 
    borderRadius: 12, marginBottom: 10, alignItems: 'center', justifyContent: 'space-between' 
  },
  cardText: { color: '#FFF', fontSize: 16, flex: 1, marginLeft: 15 },
  guideCard: { 
    flexDirection: 'row', backgroundColor: '#252525', padding: 20, 
    borderRadius: 15, marginBottom: 15, alignItems: 'center' 
  },
  guideTitle: { color: '#FFD700', fontSize: 18, fontWeight: 'bold' },
  guideDesc: { color: '#CCC', fontSize: 14, marginTop: 5 }
});