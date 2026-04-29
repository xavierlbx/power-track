import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    Image,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Pressable,
    Modal,
} from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { TextInputMask } from 'react-native-masked-text';
import { Picker } from '@react-native-picker/picker';
import { api } from "../../services/api"

SplashScreen.preventAutoHideAsync();

export default function Register() {
    const [fontsLoaded] = useFonts({
        'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
        'Quicksand-Regular': require('../../assets/fonts/Quicksand-Regular.ttf'),
    });

    const [datetime, setDatetime] = useState('');
    const [number, setNumber] = useState('');
    const [email, setEmail] = useState('');
    const [gender, setGender] = useState(null);
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const emailInputRef = useRef(null);

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validatePassword = (password) => {
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    };

    const validateForm = () => {
        if (!name || !email || !datetime || !number || gender === null) {
            setErrorMessage('Por favor, preencha todos os campos.');
            setModalVisible(true);
            return false;
        }
        if (!validateEmail(email)) {
            setEmail('');
            setErrorMessage('E-mail inválido, por favor insira novamente.');
            setModalVisible(true);
            emailInputRef.current?.focus();
            return false;
        }
        if (!validatePassword(password)) {
            setErrorMessage('A senha deve ter pelo menos 8 caracteres, incluindo letras, números e um caractere especial.');
            setModalVisible(true);
            return false;
        }
        return true;
    };

    const handleRegister = async() => {
        if (!validateForm()) {
            return;
        }

        const [day, month, year] = datetime.split("/");
        const formattedDate = new Date(`${year}-${month}-${day}`);

        const mappedGender = gender === "masculino" ? 0 : 1;

        const newRegister={
            email: email,
            name: name,
            birthday: formattedDate,
            gender: mappedGender,
            createdAt: new Date(),
            phoneNumber: number,
        }

        try {
            const response = await api.post(`/User?password=${encodeURIComponent(password)}`, newRegister);
    
            // Exemplo: redirecionar ou exibir mensagem de sucesso
            setErrorMessage("Cadastro realizado com sucesso!");
            setModalVisible(true);

            setTimeout(() => {
                router.push("/")
            }, 5000)
        } catch (error) {
            console.error("Erro ao cadastrar usuário:", error);
            console.error("Dados:", newRegister);
    
            setErrorMessage("Erro ao realizar cadastro. Tente novamente.");
            setModalVisible(true);
        }
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Pressable onPress={() => router.back()}>
                    <Image source={require('../../assets/images/Back icon left.png')} style={styles.backButton} />
                </Pressable>

                <Image source={require('../../assets/images/dummy.png')} style={styles.logo} />

                <View style={styles.formContainer}>
                    <Text style={styles.title}>Cadastre-se</Text>

                    <TextInput
                        style={styles.input}
                        placeholderTextColor={'#404B52'}
                        placeholder="Nome Completo"
                        value={name}
                        onChangeText={setName}
                    />

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={gender}
                            onValueChange={(itemValue) => setGender(itemValue)}
                            style={styles.picker}
                        >
                            <Picker.Item label="Selecione o Gênero" value={null} />
                            <Picker.Item label="Masculino" value="masculino" />
                            <Picker.Item label="Feminino" value="feminino" />
                        </Picker>
                    </View>

                    <TextInputMask
                        style={styles.input}
                        placeholderTextColor={'#404B52'}
                        placeholder='Data de Nascimento'
                        type='datetime'
                        value={datetime}
                        onChangeText={setDatetime}
                        keyboardType="number-pad"
                        options={{ format: 'DD/MM/YYYY' }}
                    />

                    <TextInput
                        ref={emailInputRef}
                        style={styles.input}
                        placeholderTextColor={'#404B52'}
                        placeholder="E-mail"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                        onBlur={() => {
                            if (!validateEmail(email)) {
                                setEmail('');
                                setErrorMessage('E-mail inválido, por favor insira novamente.');
                                setModalVisible(true);
                                emailInputRef.current?.focus();
                            }
                        }}
                    />

                    <TextInputMask
                        style={styles.input}
                        placeholderTextColor={'#404B52'}
                        placeholder='Telefone'
                        type='cel-phone'
                        options={{ maskType: 'BRL', withDDD: true, dddMask: '(99) ' }}
                        value={number}
                        onChangeText={setNumber}
                    />

                    <TextInput
                        style={styles.input}
                        placeholderTextColor={'#404B52'}
                        placeholder="Senha"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                        onBlur={() => {
                            if (!validatePassword(password)) {
                                setErrorMessage('A senha deve ter pelo menos 8 caracteres, incluindo letras e números.');
                                setModalVisible(true);
                            }
                        }}
                    />

                    <Text style={styles.privacyText}>Ao continuar, você aceita nossa Política de Privacidade</Text>

                    <TouchableOpacity style={styles.button} onPress={handleRegister}>
                        <Text style={styles.buttonText}>Cadastrar</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(!modalVisible)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>{errorMessage}</Text>
                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={() => setModalVisible(!modalVisible)}
                        >
                            <Text style={styles.modalButtonText}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E2E2E2',
        paddingHorizontal: 20,
    },
    backButton: {
        marginTop: 50,
        width: 13,
        height: 23,
        padding: 3,
        color: '#1D3BBF',
    },
    logo: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        marginVertical: 10,
        left: 10,
    },
    formContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
    },
    title: {
        fontSize: 24,
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 20,
        fontFamily: 'Quicksand-Bold',
    },
    input: {
        borderRadius: 4,
        padding: 10,
        marginBottom: 15,
        backgroundColor: '#F8FAFC',
        width: 330,
        height: 52.93,
        fontFamily: 'Quicksand-Regular',
        fontSize: 14,
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    pickerContainer: {
        width: 330,
        marginBottom: 15,
        borderRadius: 4,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        paddingVertical: 5,
    },
    privacyText: {
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 14,
        color: '#9299A3',
        fontFamily: 'Quicksand-Bold',
    },
    button: {
        backgroundColor: '#F54242',
        padding: 15,
        borderRadius: 15,
        width: 331.64,
        height: 52,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 14,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    modalView: {
        width: 300,
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        fontSize: 14,
    },
    modalButton: {
        backgroundColor: '#F54242',
        borderRadius: 10,
        padding: 10,
        elevation: 2,
    },
    modalButtonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 14,
    },
});