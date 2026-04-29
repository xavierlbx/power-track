import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { colors } from '../../constants/colors';
import { Link, router } from 'expo-router';

export function Footer() {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={styles.tabBar}>
                    <TouchableOpacity onPress={() => router.push('/dashboard')}>
                        <AntDesign name="home" size={24} color="white" style={styles.icons} />
                        <Text style={styles.tabText}>Início</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.tabBar}>
                    <TouchableOpacity onPress={() => router.push('/training')}>
                        <AntDesign name="calendar" size={21} color={'white'} style={styles.icons} />
                        <Text style={styles.tabText}>Treino</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.tabBar}>
                    <TouchableOpacity onPress={() => router.push('/editdata')}>
                        <Feather name="user" size={21} color={'white'} style={styles.icons} />
                        <Text style={styles.tabText}>Dados</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.hotBar,
        height: 60,
        alignItems: 'center',
    },
    row: {
        paddingTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 80,
    },
    tabBar: {
        display: 'block',
    },
    tabItem: {
        textAlign: 'center',
        color: 'white',
    },
    icons: {
        marginBottom: 3,
        textAlign: 'center',
    },
    tabText: {
        color: 'white',
    },
});
