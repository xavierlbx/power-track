import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  Pressable,
} from 'react-native';
import { router, useNavigation } from 'expo-router';
import { colors } from '../../constants/colors';
import { useFonts } from 'expo-font';
import { Feather } from '@expo/vector-icons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function ForgetPassword() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Configuração para remover o cabeçalho
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  // Carregamento da fonte Poppins
  const [fontsLoaded] = useFonts({
    'Poppins-SemiBold': require('../../assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins-Medium.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Função para lidar com o clique no botão Alterar
  const handleChangePassword = () => {
    if (!email || !newPassword || !confirmPassword) {
      showModal('Todos os campos devem ser preenchidos.');
      return;
    }

    if (!validateEmail(email)) {
      showModal('Email inválido. Por favor, insira um email válido.');
      return;
    }

    if (newPassword.length <= 4 || confirmPassword.length <= 4) {
      showModal('Senha inválida. A senha deve ter mais de 4 caracteres.');
      return;
    }

    if (newPassword !== confirmPassword) {
      showModal('As senhas estão diferentes. Por favor, verifique.');
      return;
    }

    if (newPassword === '123456' || confirmPassword === '123456') {
      showModal('Usuário não existe.');
      return;
    }

    // Se todas as validações passarem
    setIsSuccess(true);
    showModal('Sua senha foi alterada com sucesso.');
  };

  const showModal = (message) => {
    setModalMessage(message);
    setModalVisible(true);
  };

  // Função para fechar o modal e voltar ou limpar os campos
  const handleCloseModal = () => {
    setModalVisible(false);
    if (isSuccess) {
      router.back(); // Volta para a tela de login
    } else {
      // Limpa os campos
      setEmail('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <View style={styles.mainContainer}>
      {/* Botão de voltar */}
      <View style={styles.returnArrow}>
        <Pressable onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color={'black'} />
        </Pressable>
      </View>

      <View style={styles.container}>
        <Image
          source={require('../../assets/images/image_processing20210624-8504-b4a3j7.jpg')}
          style={styles.image}
        />
      </View>

      {/* Label alterada para "Esqueceu a Senha" */}
      <Text style={styles.loginLabel}>Esqueceu a Senha</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Nova Senha"
          secureTextEntry={true}
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <TextInput
          style={styles.input}
          placeholder="Repetir a Senha"
          secureTextEntry={true}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      </View>

      {/* Botão de Alterar */}
      <TouchableOpacity style={styles.changeButton} onPress={handleChangePassword}>
        <Text style={styles.changeButtonText}>Alterar</Text>
      </TouchableOpacity>

      {/* Modal de confirmação */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{isSuccess ? 'Sucesso!' : 'Aviso'}</Text>
            <Text style={styles.modalText}>{modalMessage}</Text>
            <TouchableOpacity style={styles.modalButton} onPress={handleCloseModal}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  returnArrow: {
    paddingTop: hp('3%'),
    paddingLeft: wp('4%'),
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginLabel: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: wp('5%'),
    color: '#0A0615',
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  image: {
    width: wp('50%'),
    height: hp('25%'),
  },
  form: {
    flex: 1,
    alignItems: 'center',
  },
  input: {
    height: hp('6%'),
    width: wp('80%'),
    backgroundColor: colors.background,
    borderRadius: 5,
    marginBottom: hp('2%'),
    paddingLeft: wp('4%'),
  },
  changeButton: {
    width: wp('80%'),
    height: hp('7%'),
    backgroundColor: '#F54242',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: hp('5%'),
  },
  changeButtonText: {
    color: 'white',
    fontSize: wp('4%'),
    fontFamily: 'Poppins-Medium',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: wp('8%'),
    borderRadius: 15,
    width: wp('80%'),
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalTitle: {
    fontSize: wp('6%'),
    fontFamily: 'Poppins-SemiBold',
    marginBottom: hp('2%'),
    color: '#0A0615',
  },
  modalText: {
    fontSize: wp('4%'),
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    marginBottom: hp('2%'),
    color: '#404B52',
  },
  modalButton: {
    backgroundColor: '#F54242',
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('8%'),
    borderRadius: 8,
    marginTop: hp('2%'),
  },
  modalButtonText: {
    color: 'white',
    fontSize: wp('4%'),
    fontFamily: 'Poppins-Medium',
  },
});