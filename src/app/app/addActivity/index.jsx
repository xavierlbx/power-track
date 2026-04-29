import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import { UserApi } from '../../services/userApi';
import { router } from 'expo-router';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Image } from 'expo-image'; // Importação do expo-image

const AddActivity = () => {
    const [name, setName] = useState("");
    const [type, setType] = useState("Musculação");
    const [obs, setObs] = useState("");
    const [link, setLink] = useState("");
    const [image, setImage] = useState(null); 
    const [modalVisible, setModalVisible] = useState(false);
    const [modalRemoveVisible, setModalRemoveVisible] = useState(false);
    const [messageModalVisible, setMessageModalVisible] = useState(false);
    const [modalMessage, setModalMessage] = useState("");
    const { get, post } = UserApi();

    useEffect(() => {
        async function fetchActivity() {
            const data = await get();
            if (data) {
                setName(data.name || "");
                setType(data.type || "Musculação");
                setObs(data.obs || "");
                setLink(data.link || "");
                setImage(data.image || null); 
            } else {
                setModalMessage("Erro ao carregar os dados da atividade.");
                setMessageModalVisible(true);
            }
        }
        fetchActivity();
    }, []);

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissionResult.granted) {
            setModalMessage("Permissão para acessar a galeria é necessária!");
            setMessageModalVisible(true);
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
            base64: true,
        });
        if (!result.canceled) {
            setImage(result.assets[0].base64);
        }
    };

    const removeImage = () => {
        setModalRemoveVisible(true); 
    };

    const confirmRemoveImage = () => {
        setImage(null);
        setModalRemoveVisible(false);
    };

    const handleSave = async () => {
        if (!name.trim()) {
            setModalMessage("Por favor, insira um nome para a atividade.");
            setMessageModalVisible(true);
            return;
        }
        const activityData = {
            name,
            media: image,
            link,
            description: obs,
            type: type === "Musculação" ? 0 : 1,
            createdBy: 0,
            updatedBy: 0,
            id: 0
        };
        const response = await post(activityData);
        if (response) {
            setModalMessage("Atividade incluída com sucesso!");
            setMessageModalVisible(true);
        } else {
            setModalMessage("Erro ao salvar a atividade.");
            setMessageModalVisible(true);
        }
    };

    return (
        <>
            <Header />
            <ScrollView contentContainerStyle={styles.scrollViewContent}>
                <View style={styles.containerAdd}>
                    <Text style={styles.title}>Atividade</Text>

                    <TextInput
                        style={styles.input}
                        onChangeText={setName}
                        value={name}
                        placeholder="Nome da Atividade"
                        placeholderTextColor="#888"
                    />

                    <Text style={styles.label}>Tipo</Text>
                    <View style={styles.containerTouch}>
                        <TouchableOpacity
                            style={[
                                styles.touch,
                                { backgroundColor: type === "Musculação" ? '#F54242' : '#FFF' }
                            ]}
                            onPress={() => setType("Musculação")}
                        >
                            <Text style={[
                                styles.touchText,
                                { color: type === "Musculação" ? '#FFF' : '#000' }
                            ]}>Musculação</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.touch,
                                { backgroundColor: type === "Aeróbico" ? '#F54242' : '#FFF' }
                            ]}
                            onPress={() => setType("Aeróbico")}
                        >
                            <Text style={[
                                styles.touchText,
                                { color: type === "Aeróbico" ? '#FFF' : '#000' }
                            ]}>Aeróbico</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>Observações</Text>
                    <TextInput
                        style={styles.inputObs}
                        onChangeText={setObs}
                        value={obs}
                        placeholder=""
                        multiline={true}
                        placeholderTextColor="#888"
                    />

                    <Text style={styles.label}>Link</Text>
                    <TextInput
                        style={styles.inputLink}
                        onChangeText={setLink}
                        value={link}
                        placeholder="Adicionar URL"
                        multiline={true}
                        placeholderTextColor="#888"
                    />

                    <Text style={styles.label}>Adicionar mídia</Text>
                    <View style={styles.addMedia}>
                        <View style={styles.mediaInput}>
                            <TouchableOpacity onPress={pickImage}>
                                {image ? (
                                    <Image 
                                        source={{ uri: `data:image/png;base64,${image}` }} 
                                        style={styles.previewImage} 
                                        contentFit="contain" // Ajuste para o expo-image
                                    />
                                ) : (
                                    <Icon name="add-photo-alternate" size={wp('15%')} color="#888" />
                                )}
                            </TouchableOpacity>
                        </View>
                        {image && (
                            <TouchableOpacity style={styles.imageTrash} onPress={removeImage}>
                                <Image style={styles.trashIcon} source={require('../../assets/images/trashCan.png')} />
                            </TouchableOpacity>
                        )}
                    </View>

                    <TouchableOpacity style={styles.saveButton} onPress={() => setModalVisible(true)}>
                        <Text style={styles.saveButtonText}>Salvar</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <Footer />
            
            {/* Modal para Remover Imagem */}
            <Modal
                transparent={true}
                animationType="slide"
                visible={modalRemoveVisible}
                onRequestClose={() => setModalRemoveVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Tem certeza que deseja excluir esta imagem?</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#F54242' }]}
                                onPress={() => setModalRemoveVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#007bff' }]}
                                onPress={confirmRemoveImage}
                            >
                                <Text style={styles.modalButtonText}>Excluir</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Modal para Confirmação de Salvar */}
            <Modal
                transparent={true}
                animationType="slide"
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Deseja salvar a atividade?</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#F54242' }]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#007bff' }]}
                                onPress={() => {
                                    handleSave();
                                    setModalVisible(false);
                                }}
                            >
                                <Text style={styles.modalButtonText}>Confirmar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Modal para Mensagens Genéricas */}
            <Modal
                transparent={true}
                visible={messageModalVisible}
                animationType="slide"
                onRequestClose={() => setMessageModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>{modalMessage}</Text>
                        <TouchableOpacity
                            style={styles.modalButtonLarge}
                            onPress={() => { 
                                setMessageModalVisible(false);
                                if (modalMessage === "Atividade incluída com sucesso") {
                                      router.push('/registerActivity');
                                }
                            }}
                        >
                            <Text style={styles.modalButtonText}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
            </>
    );
};

const styles = StyleSheet.create({
    scrollViewContent: {
        flexGrow: 1,
        justifyContent: 'space-between',
    },
    containerAdd: {
        flex: 1,
        paddingHorizontal: wp('5%'),
        paddingVertical: wp('3%'),
        backgroundColor: '#E2E2E2',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    title: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: hp('1%'),
        color: '#333',
    },

    label: {
        fontSize: wp('4%'),
        fontWeight: 'bold',
        marginBottom: hp('1%'),
        color: '#333',
    },

    input: {
        height: hp('6%'),
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: hp('2%'),
        paddingHorizontal: wp('3%'),
        borderRadius: wp('2%'),
        backgroundColor: '#F5F5F5',
        textAlign: 'center'
    },

    touch: {
        width: wp('30%'),
        paddingVertical: hp('1%'),
        borderWidth: 1,
        borderRadius: wp('4%'),
        borderColor: "#ccc",
        marginRight: wp('2%'),
        justifyContent: 'center',
        alignItems: 'center',
    },

    touchText: {
        fontWeight: 'bold',
    },

    containerTouch: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },

    inputObs: {
        height: hp('10%'),
        borderColor: '#ccc',
        borderWidth: 1,
        paddingHorizontal: wp('3%'),
        borderRadius: wp('2%'),
        backgroundColor: '#F5F5F5',
        textAlignVertical: 'top',
        marginBottom: hp('2%'),
        padding: hp('1%'),
    },

    addMedia: {
        flexDirection: 'row',
    },

    inputLink: {
        height: hp('6%'),
        borderColor: '#ccc',
        borderWidth: 1,
        paddingHorizontal: wp('3%'),
        borderRadius: wp('2%'),
        backgroundColor: '#F5F5F5',
        marginBottom: hp('2%'),
        textAlign: 'center'
    },

    mediaInput: {
        aspectRatio: 4 / 3,
        alignSelf: 'center',
        width: wp('60%'),
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: wp('2%'),
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp('0.5%'),
        marginBottom: hp('2%'),
        overflow: "hidden"
    },

    imageTrash: {
        marginTop: hp('1%'),
        marginLeft: wp('2%'),
    },

    trashIcon: {
        height: hp('4%'),
        width: wp('8%'),
    },

    saveButton: {
        backgroundColor: '#007bff',
        paddingVertical: hp('1.5%'),
        borderRadius: wp('2%'),
        alignItems: 'center',
        alignSelf: 'center',
        width: wp('45%'),
        marginBottom: hp('3%')
    },

    saveButtonText: {
        color: '#fff',
        fontSize: wp('4%'),
        fontWeight: 'bold',
    },

    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },

    modalContent: {
        width: wp('80%'),
        backgroundColor: 'white',
        padding: wp('5%'),
        borderRadius: wp('2%'),
        alignItems: 'center',
    },

    modalText: {
        fontSize: wp('4%'),
        marginBottom: hp('2%'),
        textAlign: 'center',
    },

    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },

    modalButton: {
        flex: 1,
        paddingVertical: hp('1%'),
        marginHorizontal: wp('2%'),
        borderRadius: wp('2%'),
        alignItems: 'center',
    },

    modalButtonText: {
        color: '#fff',
        fontSize: wp('4%'),
        fontWeight: 'bold',
    },

    modalButtonLarge: {
        paddingVertical: hp('1%'), 
        paddingHorizontal: wp('5%'), 
        borderRadius: wp('2%'), 
        alignItems: 'center',
        backgroundColor: '#FF4444', 
        justifyContent: 'center',
        marginTop: hp('2%'),
    },

    previewImage: {
        flex: 1,
        width: 300,
        height: 200, 
        resizeMode: 'contain',
    },
});

export default AddActivity;