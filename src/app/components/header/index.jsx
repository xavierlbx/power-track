import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TouchableOpacity, Alert, Image, Dimensions, TouchableWithoutFeedback } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { router } from 'expo-router';
import { api } from "../../services/api";
import { storageAuthTokenRemove } from "../../storage/storageAuthToken";
import { storageUserRemove } from "../../storage/storageUser";

// Importando ícones locais
const home = require('../../assets/images/home.png');
const running = require('../../assets/images/running.png');
const dumbbell = require('../../assets/images/Dumbbell.png');
const water = require('../../assets/images/water.png');
const progress = require('../../assets/images/progress.png');
const body = require('../../assets/images/body.png');

export function Header() {
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  const handleLogout = async () => {
    await storageUserRemove();
    await storageAuthTokenRemove();
    router.push("/dashboard");
  };

  const handleHydrationRoute = async () => {
    try {
      const response = await api.post('/HydrationTrackers', {});
      router.push(`/hydration/${response.data.id}`);
    } catch (error) {
      console.error('Error navigating to hydration route:', error);
      Alert.alert('Erro', 'Não foi possível iniciar o acompanhamento de hidratação.');
    }
  };

  const menuOptions = [
    { name: 'Home', icon: home, route: '/dashboard', size: { width: 24, height: 24 } },
    { name: 'Atividades', icon: running, route: '/registerActivity', size: { width: 27, height: 27 } },
    { name: 'Treinos', icon: dumbbell, route: '/training', size: { width: 27, height: 27 } },
    { name: 'Água', icon: water, action: handleHydrationRoute, size: { width: 29, height: 29 } },
    { name: 'Progresso', icon: progress, route: '/progress', size: { width: 27, height: 27 } },
    { name: 'Medidas', icon: body, route: '/bodyMetrics/bodyMetricList', size: { width: 27, height: 27 } },
    { name: 'Sair', icon: 'log-out', action: handleLogout }, 
  ];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Pressable onPress={() => router.back()}>
          <Feather name='arrow-left' size={24} color={'white'} />
        </Pressable>

        <Text style={styles.hotbarText}>PowerTrack</Text>

        <Pressable onPress={toggleMenu}>
          <Feather name='menu' size={24} color={'white'} />
        </Pressable>
      </View>

      {menuVisible && (
        <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
          <View style={styles.fullscreenOverlay}>
            <View style={styles.menuContainer}>
              {menuOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.menuItem}
                  onPress={() => {
                    if (option.action) {
                      option.action();
                      setMenuVisible(false);
                    } else if (option.route) {
                      router.push(option.route);
                      setMenuVisible(false);
                    } else if (option.alert) {
                      Alert.alert(option.alert);
                    }
                  }}
                >
                  {typeof option.icon === 'string' ? (
                    <Feather name={option.icon} size={20} color="#FFFFFF" style={styles.icon} />
                  ) : (
                    <Image source={option.icon} style={[styles.iconImage, option.size]} />
                  )}
                  <Text style={styles.menuText}>{option.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.hotBar,
    height: 80,
    zIndex: 15,
  },
  row: {
    paddingTop: 40,
    paddingLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 20,
  },
  hotbarText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  menuContainer: {
    position: 'absolute',
    top: 80,
    right: 0,
    width: 165,
    backgroundColor: '#707070',
    padding: 10,
    zIndex: 20,
    elevation: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF',
  },
  icon: {
    marginRight: 10,
  },
  iconImage: {
    marginRight: 10,
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  fullscreenOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',  // Semi-transparent background
    zIndex: 15,
  },
});