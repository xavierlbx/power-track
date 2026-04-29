import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import {
    StyleSheet,
    View,
    TouchableOpacity,
    Text,
    Image,
    ActivityIndicator,
    Alert,
    ScrollView,
} from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import { useFonts, Quicksand_600SemiBold, Quicksand_700Bold } from '@expo-google-fonts/quicksand';
import { Link, router, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import { useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { api } from '../../services/api';

//Importando DATA fictícia
/* import data from '../../constants/TrainingData'; */

import { colors } from '../../constants/colors';

import { Card, Surface, Icon, Button } from 'react-native-paper';

SplashScreen.preventAutoHideAsync();

export default function Start() {
    const route = useRoute();
    const { id } = route.params;

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [fontsLoaded] = useFonts({
        Quicksand_700Bold,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get(`Trainings/${id}`);
                setData(response.data);
            } catch (error) {
                console.error('Erro ao buscar dados: ', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    if (!fontsLoaded || loading || !id) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Estamos preparando tudo para você...</Text>
                    <Text style={{ color: '#404B52', marginBottom: 5}}>Por favor, aguarde um momento.</Text>
                    <ActivityIndicator size="large" />
                </View>
            </View>
        );
    }

    const handleStartTraining = (id) => {
        router.push({
            pathname: '/start/trainingInProgress',
            params: { id: id },
        });
    };

    const getCurrentDate = () => {
        const date = new Date().getDate();
        const month = new Date().getMonth() + 1;
        const year = new Date().getFullYear();
        // Formata para XX-XX-XXXX
        return date + '-' + month + '-' + year;
    };

    return (
        <View style={styles.container}>
            <Header />

                <ScrollView
                    contentContainerStyle={styles.scrollViewContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Surface style={styles.surface} elevation={5}>
                        <View style={styles.top}>
                            <Text style={styles.topTitle}>{data.name}</Text>
                            <Text style={styles.topData}>{getCurrentDate()}</Text>
                        </View>
                        <View style={styles.mid}>
                            {/* Listando Atividades */}
                            {data.activities.map((item, index) => {
                                const isFirstItem = index === 0;
                                return (
                                    <View style={styles.midItem} key={item.id || index}>
                                        <View style={{ position: 'relative' }}>
                                            {isFirstItem ? (
                                                <Image
                                                    source={require('../../assets/images/RadioStartTrainingOrange.png')}
                                                ></Image>
                                            ) : (
                                                <>
                                                    <Image
                                                        source={require('../../assets/images/RadioStartTraining.png')}
                                                    ></Image>
                                                    <Text style={styles.textImage}>
                                                        {index + 1}
                                                    </Text>
                                                </>
                                            )}
                                        </View>
                                        <Text style={styles.midText}>{item.activity.name}</Text>
                                    </View>
                                );
                            })}
                        </View>
                        <View style={styles.bottom}>
                            <Button
                                mode="contained"
                                style={styles.bottomButtom}
                                onPress={() => handleStartTraining(id)}
                            >
                                <Text style={styles.bottomText}>Iniciar Treino</Text>
                            </Button>
                        </View>
                    </Surface>
                </ScrollView>

            <Footer />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E2E2E2',
    },
    scrollViewContent: {
        flexGrow: 1, // Permite que o conteúdo ocupe espaço suficiente
        alignItems: 'center', // Centraliza o conteúdo horizontalmente
        justifyContent: 'center',
        paddingVertical: 20, // Adiciona espaçamento ao redor
    },
    surface: {
        width: '80%', // Mantém o tamanho apropriado
        borderRadius: 10,
        padding: 16,
        backgroundColor: 'white',
        alignItems: 'center',
        elevation: 5,
    },
    top: {
        alignItems: 'center',
        marginBottom: 18,
        marginTop: 10,
    },
    topTitle: {
        fontSize: 26,
        fontFamily: 'Quicksand_700Bold',
        color: '#303342',
        textAlign: 'center',
    },
    topData: {
        fontFamily: 'Quicksand_700Bold',
        fontSize: 18,
        color: '#303342',
    },
    mid: {
        marginVertical: 10,
        width: '100%',
    },
    midItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
        marginTop: 3,
    },
    midText: {
        fontFamily: 'Quicksand_700Bold',
        fontSize: 18,
        paddingBottom: 2,
        color: '#707070',
    },
    textImage: {
        fontFamily: 'Quicksand_700Bold',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -5 }, { translateY: -15 }],
        fontSize: 18,
        color: '#fff',
    },
    bottom: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    bottomButtom: {
        backgroundColor: colors.buttonCancel,
        borderRadius: 25,
        width: 200,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomText: {
        fontFamily: 'Quicksand_700Bold',
        fontSize: 18,
        color: '#fff',
    },
});
