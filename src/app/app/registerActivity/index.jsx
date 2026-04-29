import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Text, TouchableOpacity, TextInput, FlatList, Modal, ActivityIndicator } from 'react-native';
import { SearchBar } from 'react-native-elements';
import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import { LinearGradient } from 'expo-linear-gradient';
import * as SplashScreen from 'expo-splash-screen';
import { UserApi } from '../../services/userApi';
import { router } from 'expo-router';
import { Feather } from "@expo/vector-icons";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Image } from 'expo-image';  // Importar expo-image

SplashScreen.preventAutoHideAsync();

const RegisterActivity = () => {
    const [searchText, setSearchText] = useState("");
    const [activities, setActivities] = useState([]);
    const [filteredActivities, setFilteredActivities] = useState([]);
    const [suggestionModalVisible, setSuggestionModalVisible] = useState(false);
    const [responseModalVisible, setResponseModalVisible] = useState(false);
    const [responseMessage, setResponseMessage] = useState("");
    const [loading, setLoading] = useState(false); // Estado para o modal de carregamento
    const { get, duplicate } = UserApi();

    const handleEdit = (id) => {
        router.push({
            pathname: '/editActivity',
            params: { id: id },
        });
    };

    const handleAdd = () => {
        router.push('/addActivity');
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => handleEdit(item.id)}>
            <LinearGradient
                colors={['#303342', '#304BCD']}
                locations={[0.4, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.activityItem}
            >
                <View style={styles.textContainer}>
                    <Text style={styles.activityType}>
                        {item.type === 0 ? "Musculação" : "Aeróbico"}
                    </Text>
                    <Text style={styles.activityName}>{item.name}</Text>
                </View>
                <View style={styles.iconContainer}>
                    {item.type === 0 ? (
                        <Image
                            source={require('@/assets/images/Dumbbell.png')}
                            style={[styles.icon, styles.muscleIcon]}
                            contentFit="contain" // Propriedade do expo-image para ajustar a imagem
                        />
                    ) : (
                        <Image
                            source={require('@/assets/images/Treadmill.png')}
                            style={styles.icon}
                            contentFit="contain" // Ajuste para a imagem
                        />
                    )}
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );

    const handleSearch = (text) => {
        setSearchText(text);
        if (text === "") {
          setFilteredActivities(activities); 
        } else {
          const filtered = activities.filter(a =>
            a.name.toLowerCase().includes(text.toLowerCase())
          );
          setFilteredActivities(filtered);
        }
      };

    async function getActivities() {
        setLoading(true); // Mostrar modal de carregamento
        const data = await get();
        setLoading(false); // Ocultar modal de carregamento
        if (data) {
            const sortedActivities = data.sort((a, b) => a.name.localeCompare(b.name));
            setActivities(sortedActivities);
            setFilteredActivities(sortedActivities);
            if (sortedActivities.length === 0) {
                setSuggestionModalVisible(true);
            }
        } else {
            alert("Algo deu errado ao carregar as atividades.");
        }
    }

    const handleDuplicateActivities = async () => {
        const result = await duplicate();
        if (result) {
            setResponseMessage("Atividades criadas com sucesso!");
            getActivities(); 
        } else {
            setResponseMessage("Erro ao criar atividades.");
        }
        setResponseModalVisible(true);
    };

    useEffect(() => {
        getActivities();
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <Header />

            <View style={styles.searchContainer}>
                <Feather name="search" size={wp('5%')} color="#303342" style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Pesquisar atividades"
                    value={searchText}
                    onChangeText={handleSearch}
                />
            </View>

            <View style={styles.container}>

                <FlatList
                    data={filteredActivities}
                    renderItem={renderItem}
                    keyExtractor={item => item.id.toString()}
                />

                <View style={styles.positionCircle}>
                    <TouchableOpacity onPress={handleAdd}>
                        <View style={styles.circle}>
                            <Image
                                source={require('../../assets/images/Plus Math.png')}
                                style={styles.icon} // Adicione estilo se necessário
                                contentFit="contain" // Ajuste para o ícone
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>

            <Footer />

            {/* Modal de Carregamento */}
            <Modal
                visible={loading}
                transparent={true}
                animationType="none"
            >
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Carregando atividades...</Text>
                <ActivityIndicator size="large" />
                </View>
            </Modal>

            {/* Modal de Sugestão */}
            <Modal
                visible={suggestionModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setSuggestionModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Deseja aceitar nossa sugestão de atividades?</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#FF4444' }]}
                                onPress={() => setSuggestionModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Não</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#1B54FE' }]}
                                onPress={() => {
                                    setSuggestionModalVisible(false);
                                    handleDuplicateActivities(); 
                                }}
                            >
                                <Text style={styles.modalButtonText}>Sim</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Modal de Resposta */}
            <Modal
                visible={responseModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setResponseModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>{responseMessage}</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButtonLarge, { backgroundColor: '#FF4444' }]}
                                onPress={() => setResponseModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#deddde',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 10,
        backgroundColor: '#deddde',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: wp('4%'),
        marginVertical: hp('1%'),
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        paddingHorizontal: wp('2%'),
      },
    inputContainer: {
        backgroundColor: '#DDDDDD',
        paddingLeft: 10,
        borderRadius: 25,
    },
    input: {
        color: '#303342',
    },
    searchInput: {
        flex: 1,
        height: hp('5%'),
        fontSize: wp('4%'),
      },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        marginBottom: 15,
    },
    textContainer: {
        flex: 1,
        flexDirection: "column",
    },
    activityType: {
        color: '#FF9B70',
        fontSize: 12,
    },
    activityName: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold', 
        lineHeight: 28,
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'flex-start',
        marginRight: 20,
    },
    icon: {
        width: 37,
        height: 37,
        resizeMode: 'contain',
    },
    muscleIcon: {
        transform: [{ rotate: '-20deg' }],
    },
    positionCircle: {
        position: 'absolute',
        bottom: 23,
        right: 23,
    },
    circle: {
        backgroundColor: '#F54242',
        borderRadius: 100,
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        width: '80%',
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
    },
    modalButton: {
        flex: 1,
        paddingVertical: 10,
        marginHorizontal: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalButtonLarge: {
        paddingVertical: hp('1%'), 
        paddingHorizontal: wp('5%'), 
        borderRadius: wp('2%'), 
        alignItems: 'center',
    },
    modalButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    loadingContent: {
        width: '80%',
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    loadingText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default RegisterActivity;