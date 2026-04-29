import React, { useState } from 'react';
import { useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity, Text, Image, ActivityIndicator } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import { useFonts, Quicksand_600SemiBold, Quicksand_700Bold } from '@expo-google-fonts/quicksand';
import { Link, router } from 'expo-router';
import { useRoute } from '@react-navigation/native';
import { api } from '../../services/api';

//Importando DATA fictícia
/* import data from '../../constants/TrainingData'; */

import { colors } from '../../constants/colors';

import { Card, Surface, Icon, Button } from 'react-native-paper';

SplashScreen.preventAutoHideAsync();

export default function Start() {
    const route = useRoute();
    const { id } = route.params;
    const progressData = JSON.parse(route.params.progressData);

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [fontsLoaded] = useFonts({
        Quicksand_700Bold,
    });

    const [feeling, setFeeling] = useState();
    const [activeFeeling, setActiveFeeling] = useState(null);
    const [finalData, setFinalData] = useState([]);

    useEffect(() => {
        const data = progressData.map((item) => ({
            ...item,
            feeling: activeFeeling,
        }));
        setFinalData(data);
    }, [activeFeeling]);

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

    const feelingStyles = (value) => {
        return activeFeeling === value
            ? {
                  borderWidth: 1.5,
                  borderColor: '#2bff00',
                  backgroundColor: '#00c04b',
                  padding: 8,
                  elevation: 5,
                  zIndex: 1,
              }
            : {};
    };

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    if (!fontsLoaded || loading || !id || !progressData) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Carregando finalização de treino...</Text>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const getCurrentDate = () => {
        const date = new Date().getDate();
        const month = new Date().getMonth() + 1;
        const year = new Date().getFullYear();

        // Formata para XX-XX-XXXX
        return date + '-' + month + '-' + year;
    };

    async function SendData() {
        try {
            await api.post('/Progresses', finalData);
        } catch (err) {
            console.error('Erro ao enviar dados ❌', err);
        }

        router.push('/dashboard');
    }

    return (
        <View style={styles.container}>
            <Header />

            <View style={styles.body}>
                <Surface style={styles.surface} elevation={5}>
                    <View style={styles.top}>
                        <Text style={styles.topTitle}>{data.name}</Text>
                        <Text style={styles.topData}>{getCurrentDate()}</Text>
                    </View>
                    <View style={styles.mid}>
                        {/* Listando Atividades */}
                        {data.activities.map((item, index) => {
                            return (
                                <View style={styles.midItem} key={item.id}>
                                    <View style={{ position: 'relative' }}>
                                        <Image
                                            source={require('../../assets/images/verifiedRadioButton.png')}
                                        ></Image>
                                    </View>
                                    <Text style={styles.midText}>{item.activity.name}</Text>
                                </View>
                            );
                        })}
                    </View>

                    {/* Container de Feeling */}
                    <Text style={styles.feelingText}>Como está se sentindo?</Text>
                    <View style={styles.feelingContainer}>
                        <TouchableOpacity
                            style={[styles.feelingTouch, feelingStyles(3)]}
                            onPress={() => {
                                setFeeling(3), setActiveFeeling(3);
                            }}
                        >
                            <Image
                                style={styles.feelingImage}
                                source={require('../../assets/images/feelingExtremeHappy.png')}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.feelingTouch, feelingStyles(2)]}
                            onPress={() => {
                                setFeeling(2), setActiveFeeling(2);
                            }}
                        >
                            <Image
                                style={styles.feelingImage}
                                source={require('../../assets/images/feelingHappinnes.png')}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.feelingTouch, feelingStyles(1)]}
                            onPress={() => {
                                setFeeling(1), setActiveFeeling(1);
                            }}
                        >
                            <Image
                                style={styles.feelingImage}
                                source={require('../../assets/images/feelingRegular.png')}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.feelingTouch, feelingStyles(0)]}
                            onPress={() => {
                                setFeeling(0), setActiveFeeling(0);
                            }}
                        >
                            <Image
                                style={styles.feelingImage}
                                source={require('../../assets/images/feelingBad.png')}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.bottom}>
                        <Button
                            mode="contained"
                            disabled={activeFeeling == null}
                            style={[
                                styles.bottomButtom,
                                activeFeeling == null && styles.disabledButton,
                            ]}
                            onPress={SendData}
                        >
                            <Text style={styles.bottomText}>Finalizar Treino</Text>
                        </Button>
                    </View>
                </Surface>
            </View>

            <Footer />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    body: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E2E2E2',
    },
    surface: {
        padding: 8,
        minHeight: 430,
        maxHeight: 'auto',
        width: '80%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        backgroundColor: 'white',
    },

    //TOP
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
        fontSize: 17,
        color: '#303342',
    },

    //MID
    mid: {
        margin: 8,
        width: '95%',
        alignItems: 'start',
        marginBottom: 12,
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

    //Feeling
    feelingText: {
        fontFamily: 'Quicksand_700Bold',
        fontSize: 13,
        marginBottom: 8,
        color: '#707070',
    },

    feelingContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        gap: 5,
    },

    feelingTouch: {
        borderWidth: 0.5,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 4,
    },

    feelingImage: {
        height: 30,
        width: 30,
    },

    //Bottom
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
    disabledButton: {
        backgroundColor: 'gray',
        borderRadius: 25,
        width: 200,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomText: {
        fontFamily: 'Quicksand_700Bold',
        fontSize: 18,
        paddingBottom: 4,
        color: '#fff',
    },
});
