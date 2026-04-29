import React, { useState, useEffect } from 'react';
import {
    Text,
    Image,
    View,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import { Link, router } from 'expo-router';

import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import { CarouselItem } from '@/components/carousel/carouselItem';
import { colors } from '@/constants/colors';
import { Surface, Button, TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { RFValue } from 'react-native-responsive-fontsize';
import { api } from '../../services/api';
import { useRoute } from '@react-navigation/native';

//Importando DATA fictícia
import data from '../../constants/TrainingData';

export default function trainingInProgress() {
    const route = useRoute();
    const { id } = route.params;

    const [trainingData, setTrainingData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [progressData, setProgressData] = useState([]);
    const [progressDataFixed, setProgressDataFixed] = useState([]);

    const [activities, setActivities] = useState([]);
    const [inputSerieValue, setInputSerieValue] = useState(0);
    const [inputRepsValue, setInputRepsValue] = useState(0);
    const [inputWeightValue, setInputWeightValue] = useState(0);
    const [inputSpeedValue, setInputSpeedValue] = useState(0);
    const [inputDistanceValue, setInputDistanceValue] = useState(0);
    const [inputTimeValue, setInputTimeValue] = useState(0);

    const handleFinishTraining = (id) => {
        router.push({
            pathname: '/start/finish',
            params: {
                id: id,
                progressData: JSON.stringify(progressData),
            },
        });
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get(`Trainings/${id}`);
                if (response.data) {
                    setTrainingData(response.data);
                    setActivities(JSON.parse(JSON.stringify(response.data.activities)));
                }
            } catch (error) {
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const [indexItem, setIndex] = React.useState(0);
    const itemIndex = trainingData?.activities[indexItem];
    const typeItem = itemIndex?.activity.type;

    useEffect(() => {
        if (progressData.length > 0 && indexItem >= 0 && indexItem < progressData.length) {
            setInputSerieValue(progressData[indexItem].series || 0);
            setInputRepsValue(progressData[indexItem].reps || 0);
            setInputWeightValue(progressData[indexItem].weight || 0);
            setInputSpeedValue(progressData[indexItem].speed || 0);
            setInputDistanceValue(progressData[indexItem].distance || 0);
            setInputTimeValue(progressData[indexItem].time || 0);

            const getActivityId = progressData[indexItem].activityId;
            const fetchProgress = async () => {
                try {
                    const response = await api.get(`Progresses/${getActivityId}`);
                    setProgressDataFixed(response.data);
                } catch (error) {
                }
            };
            fetchProgress();
        }
    }, [indexItem, progressData]);

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const progressArray = await Promise.all(
                    activities.map(async (activity) => {
                        try {
                            const response = await api.get(`Progresses/${activity.activityId}`);
                            if (response.data) {
                                return response.data;
                            }
                        } catch (err) {
                            return activity; // Retornar null ou algum valor padrão
                        }
                    })
                );
                setProgressData(progressArray.filter(Boolean));
            } catch (error) {
                setProgressData(activities);
            }
        };

        fetchProgress();
    }, [activities]);

    const handleInputSerieValue = (value) => {
        if (isNaN(value) || value == undefined) value = 0;

        const numericValue = parseFloat(value);
        const activity = progressData[indexItem];

        if (activity.activity.type === 0) {
            setInputSerieValue(numericValue);
            activity.series = numericValue;
        } else {
            setInputSpeedValue(numericValue);
            activity.speed = numericValue;
        }
        setProgressData([...progressData]);
    };

    const handleInputRepsValue = (value) => {
        if (isNaN(value) || value == undefined) value = 0;

        const numericValue = parseFloat(value);
        const activity = progressData[indexItem];
        if (activity.activity.type === 0) {
            setInputRepsValue(numericValue);
            activity.reps = numericValue;
        } else {
            setInputDistanceValue(numericValue);
            activity.distance = numericValue;
        }

        setProgressData([...progressData]);
    };

    const handleInputWeightValue = (value) => {
        if (isNaN(value) || value == undefined) value = 0;

        const numericValue = parseFloat(value);
        const activity = progressData[indexItem];
        if (activity.activity.type === 0) {
            setInputWeightValue(numericValue);
            activity.weight = numericValue;
        } else {
            setInputTimeValue(numericValue);
            activity.time = numericValue;
        }
        setProgressData([...progressData]);
    };

    function convertToData(dataValue) {
        //Espera receber uma string
        if (typeof dataValue !== 'string') {
            throw new Error('O valor fornecido não é uma string.');
        }

        // Cria um objeto
        const date = new Date(dataValue);

        // Verifica se a data é válida
        if (isNaN(date)) {
            throw new Error('O valor fornecido não é uma data válida.');
        }

        // Extrai o dia, mês e ano do valor
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Os meses começam do 0
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    }

    if (loading || !id || !progressDataFixed || !activities || !progressData) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Carregando treino...</Text>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Header />

            {/* Conteúdo da Página */}
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.body}>
                    {/* Carousel de Atividades */}
                    <View style={styles.carouselContainer}>
                        <CarouselItem data={trainingData} onFocusChange={setIndex} />
                    </View>

                    {/* Área de Inputs */}
                    <View style={styles.inputContainer}>
                        <View style={styles.inputUpContainer}>
                            <TextInput
                                mode="flat"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                keyboardType="numeric"
                                label={typeItem === 0 ? 'Peso: X' : 'Tempo: X'}
                                style={styles.inputUp}
                                placeholder={typeItem === 0 ? 'Peso: X' : 'Tempo: X'}
                                onChangeText={(value) => handleInputWeightValue(value)}
                                value={
                                    typeItem === 0
                                        ? inputWeightValue.toString()
                                        : inputTimeValue.toString()
                                }
                            />

                            <TextInput
                                mode="flat"
                                textColor="#303342"
                                activeUnderlineColor="#6D6DFF"
                                label={typeItem === 0 ? 'Séries: X' : 'Velocidade: X'}
                                style={styles.inputUp}
                                keyboardType="numeric"
                                placeholder={typeItem === 0 ? 'Séries: X' : 'Velocidade: X'}
                                onChangeText={(value) => handleInputSerieValue(value)}
                                value={
                                    typeItem === 0
                                        ? inputSerieValue.toString()
                                        : inputSpeedValue.toString()
                                }
                            />
                        </View>
                        <View style={styles.inputDownContainer}>
                            <TextInput
                                mode="flat"
                                textColor="#303342"
                                activeUnderlineColor="#6D6DFF"
                                label={typeItem === 0 ? 'Repetição: X' : 'Distância: X'}
                                style={styles.inputDown}
                                keyboardType="numeric"
                                placeholder={typeItem === 0 ? 'Repetição: X' : 'Distância: X'}
                                onChangeText={(value) => handleInputRepsValue(value)}
                                value={
                                    typeItem === 0
                                        ? inputRepsValue.toString()
                                        : inputDistanceValue.toString()
                                }
                            />
                        </View>
                    </View>

                    {/* Histórico */}
                    <View style={styles.historyContainer}>
                        <Surface style={styles.surface} elevation={4}>
                            <LinearGradient
                                // Background Linear Gradient
                                colors={['#2F59ED', '#485ECC']}
                                style={styles.background}
                                start={{
                                    x: 0,
                                    y: 1,
                                }}
                                end={{
                                    x: 0.2,
                                    y: 0,
                                }}
                            >
                                <View style={styles.surfaceContainer}>
                                    {!progressDataFixed || progressDataFixed == undefined ? (
                                        <View
                                            style={{
                                                flex: 1,
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Text> Loading...</Text>
                                            <ActivityIndicator size="small" />
                                        </View>
                                    ) : (
                                        <>
                                            {/* Valida se a atividade possui um progresso válido */}
                                            {progressDataFixed.createdAt === undefined ? (
                                                <View style={styles.activityWithoutProgressContainer}>
                                                    <Text style={styles.activityWithoutProgressText}>
                                                        Realize a atividade para exibir seu progresso...
                                                    </Text>
                                                </View>
                                            ) : (
                                                <>
                                                    <Text style={styles.textTitle}>
                                                        Última Realização
                                                    </Text>
                                                    <Text style={styles.textHistory}>
                                                        {progressDataFixed.createdAt
                                                            ? convertToData(
                                                                  String(
                                                                      progressDataFixed.createdAt
                                                                  )
                                                              )
                                                            : 'Aguardando'}
                                                    </Text>
                                                    <View style={styles.bottomInformation}>
                                                        <Text style={styles.textHistory}>
                                                            {typeItem === 0
                                                                ? `Peso: ${progressDataFixed.weight}`
                                                                : `Tempo: ${progressDataFixed.time}`}
                                                        </Text>
                                                        <Text style={styles.textHistory}>
                                                            {typeItem === 0
                                                                ? `Séries: ${progressDataFixed.series}`
                                                                : `Velocidade: ${progressDataFixed.speed}`}
                                                        </Text>
                                                        <Text style={styles.textHistory}>
                                                            {typeItem === 0
                                                                ? `Repetição: ${progressDataFixed.reps}`
                                                                : `Distância: ${progressDataFixed.distance}`}
                                                        </Text>
                                                    </View>
                                                </>
                                            )}
                                        </>
                                    )}
                                </View>
                            </LinearGradient>
                        </Surface>
                    </View>

                    {/* Área de Avanço para Finalizar Treino */}
                    <View
                        style={{
                            position: 'absolute',
                            right: 5,
                            top: '50%',
                            bottom: '50%',
                        }}
                    >
                        {trainingData.activities.length == indexItem + 1 && (
                            <TouchableOpacity onPress={() => handleFinishTraining(id)}>
                                <Image
                                    source={require('../../assets/images/Back icon.png')}
                                ></Image>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </ScrollView>
            <Footer />
        </View>
    );
}

const screenWidth = Dimensions.get('window').width;

const windowHeight = Math.round(Dimensions.get('window').height);

function heightContainer(windowHeight) {
    if (windowHeight <= 800) {
        return 390;
    } else {
        return 430;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    carouselContainer: {
        height: heightContainer(windowHeight),
        marginBottom: 20,
    },

    inputContainer: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        gap: 10,
    },

    body: {
        flex: 1,
        backgroundColor: '#E2E2E2',
    },

    inputUpContainer: {
        width: screenWidth * 0.75,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    inputDownContainer: {
        flex: 1,
        width: screenWidth * 0.75,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputUp: {
        height: 46,
        minWidth: 138,
        maxWidth: '80%',
        backgroundColor: '#ffffff',
        borderRadius: 4,
        fontSize: 15.5,
        alignSelf: 'center',
    },
    inputDown: {
        height: 46,
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 4,
        fontSize: 15.5,
        alignSelf: 'center',
    },
    historyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 120,
    },
    background: {
        flex: 1,
    },
    surface: {
        width: screenWidth * 0.9,
        height: '80%',
        borderRadius: 10,
        overflow: 'hidden',
        elevation: 10,
    },
    surfaceContainer: {
        flex: 1,
        padding: 10,
    },
    textTitle: {
        flex: 1,
        color: '#fff',
        fontSize: RFValue(18),
    },
    textHistory: {
        flex: 1,
        color: '#fff',
        fontSize: RFValue(13),
    },
    bottomInformation: {
        flex: 1,
        flexDirection: 'row',
        alignItens: 'center',
        justifyContent: 'space-between',
    },
    activityWithoutProgressContainer: {
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activityWithoutProgressText: {
        alignSelf: 'center',
        color: "#fff",
        fontSize: 15,
        fontWeight: "bold",

    },
});
