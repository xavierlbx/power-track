import React, { useState, useEffect, useLayoutEffect } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import { useRoute } from '@react-navigation/native';
import { UserApi } from '../../services/userApi';
import * as ImagePicker from 'expo-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Image } from 'expo-image'; // Importar expo-image

const EditActivity = () => {
    const navigation = useNavigation();
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [obs, setObs] = useState("");
    const [link, setLink] = useState("");
    const [image, setImage] = useState(null);
    const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
    const [isSaveModalVisible, setSaveModalVisible] = useState(false);
    const [modalRemoveVisible, setModalRemoveVisible] = useState(false);
    const [messageModalVisible, setMessageModalVisible] = useState(false);
    const [modalMessage, setModalMessage] = useState("");
    const route = useRoute();
    const { id } = route.params;
    const { getId, put, del } = UserApi();
    const [activity, setActivity] = useState({});

    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,
        });
    }, [navigation]);

    useEffect(() => {
        if (id) {
            getActivity(id);
        }
    }, [id]);

    async function getActivity(activityId) {
        const data = await getId(activityId);
        if (data) {
            setName(data.name);
            setType(data.type);
            setObs(data.description);
            setLink(data.link);
            setImage(data.media);
            setActivity(data);
        } else {
            setModalMessage("Erro ao carregar os dados da atividade.");
            setMessageModalVisible(true);
        }
    }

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

    async function changeActivity() {
        if (!name.trim()) {
            setModalMessage("Por favor, insira um nome para a atividade.");
            setMessageModalVisible(true);
            return;
        }
        const data = {
            id: activity.id,
            createdBy: activity.createdBy,
            createdAt: activity.createdAt,
            updatedBy: activity.updatedBy,
            updatedAt: new Date().toISOString(),
            name,
            media: image,
            link,
            description: obs,
            type
        };
        const response = await put(data);
        if (response) {
            setModalMessage("Alteração efetuada com sucesso");
            setMessageModalVisible(true);
            // Navegação será feita após fechar a modal de mensagem
        } else {
            setModalMessage("Erro ao alterar a atividade.");
            setMessageModalVisible(true);
        }
    }

    async function handleDeleteActivity() {
        const response = await del(id);
        if (response.success) {
            setModalMessage("Atividade excluída com sucesso");
            setMessageModalVisible(true);
            // Navegação será feita após fechar a modal de mensagem
        } else {
            setModalMessage(response.message || "Erro ao excluir a atividade.");
            setMessageModalVisible(true);
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#E0E0E0' }}>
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
                                { backgroundColor: type === 0 ? '#F54242' : '#FFF' }
                            ]}
                            onPress={() => setType(0)}
                        >
                            <Text style={[
                                styles.touchText,
                                { color: type === 0 ? '#FFF' : '#000' }
                            ]}>Musculação</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.touch,
                                { backgroundColor: type === 1 ? '#F54242' : '#FFF' }
                            ]}
                            onPress={() => setType(1)}
                        >
                            <Text style={[
                                styles.touchText,
                                { color: type === 1 ? '#FFF' : '#000' }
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

                    <Text style={styles.label}>Mídia</Text>
                    <View style={styles.addMedia}>
                        <View style={styles.mediaInput}>
                            <TouchableOpacity onPress={pickImage}>
                                {image ? (
                                    <Image
                                        style={styles.image}
                                        source={{ uri: `data:image/png;base64,${image}` }}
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

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.saveButton, { backgroundColor: '#F54242' }]}
                            onPress={() => setDeleteModalVisible(true)}
                        >
                            <Text style={styles.saveButtonText}>Excluir</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.saveButton, { backgroundColor: '#007bff' }]}
                            onPress={() => setSaveModalVisible(true)}
                        >
                            <Text style={styles.saveButtonText}>Salvar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            <Footer />

            {/* Modal de confirmação para Excluir */}
            <Modal
                visible={isDeleteModalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setDeleteModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Deseja excluir a atividade?</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#F54242' }]}
                                onPress={() => setDeleteModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#007bff' }]}
                                onPress={() => {
                                    handleDeleteActivity();
                                    setDeleteModalVisible(false);
                                }}
                            >
                                <Text style={styles.modalButtonText}>Confirmar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Modal de confirmação para Salvar */}
            <Modal
                visible={isSaveModalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setSaveModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Deseja salvar as alterações?</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#F54242' }]}
                                onPress={() => setSaveModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: '#007bff' }]}
                                onPress={() => {
                                    changeActivity();
                                    setSaveModalVisible(false);
                                }}
                            >
                                <Text style={styles.modalButtonText}>Confirmar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Modal de confirmação para remover imagem */}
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

            {/* Modal de Mensagem Genérica */}
            <Modal
                transparent={true}
                visible={messageModalVisible}
                animationType="slide"
                onRequestClose={() => setMessageModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>{modalMessage}</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButtonLarge, { backgroundColor: '#FF4444' }]}
                                onPress={() => { 
                                    setMessageModalVisible(false);
                                    if (modalMessage === "Atividade excluída com sucesso" || modalMessage === "Alteração efetuada com sucesso") {
                                          router.push('/registerActivity');
                                    }
                                }}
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
    scrollViewContent: {
        flexGrow: 1,
        justifyContent: 'space-between',
    },
    containerAdd: {
        flex: 1,
        paddingHorizontal: wp('5%'),
        paddingVertical: wp('3%'),
        backgroundColor: '#E0E0E0',
        paddingBottom: hp('10%'),
    },
    title: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: hp('1%'),
        color: '#303342',
    },
    label: {
        fontSize: wp('4%'),
        fontWeight: 'bold',
        marginBottom: hp('1%'),
        color: '#303342',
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
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: hp('2%'),
        alignItems: 'center',
    },
    saveButton: {
        paddingVertical: hp('1.5%'),
        borderRadius: wp('2%'),
        alignItems: 'center',
        width: wp('40%'),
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
        padding: wp('5%'),
        backgroundColor: 'white',
        borderRadius: wp('2%'),
        alignItems: 'center',
    },
    modalText: {
        fontSize: wp('4%'),
        marginBottom: hp('2%'),
        textAlign: 'center',
        color: '#303342',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
    },
    modalButton: {
        flex: 1,
        paddingVertical: hp('1%'),
        marginHorizontal: wp('2%'),
        borderRadius: wp('2%'),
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
        fontWeight: 'bold',
    },
    imageTrash: {
        marginTop: hp('1%'),
        marginLeft: wp('2%'),
    },
    trashIcon: {
        height: hp('4%'),
        width: wp('8%'),
    },
    addMedia: {
        flexDirection: 'row',
    },
    mediaInput: {
        aspectRatio: 4 / 3,
        width: wp('60%'),
        alignSelf: 'center',
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: wp('2%'),
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp('0.5%'),
        marginBottom: hp('2%'),
        overflow: "hidden",
    },
    image: {
        flex: 1,
        width: 300,
        height: 200,
        resizeMode: 'contain',
    }
});

export default EditActivity;