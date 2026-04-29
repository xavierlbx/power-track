import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  ActivityIndicator,
} from "react-native";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { api } from "../../services/api";
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from "expo-router";
import { Image } from 'expo-image';  // Importação do expo-image
import { TextInput } from 'react-native-paper'

export default function EditData() {
  const [name, setName] = useState();
  const [gender, setGender] = useState();
  const [birthDay, setbirthDay] = useState();
  const [email, setEmail] = useState();
  const [phoneNumber, setPhoneNumber] = useState();
  const [height, setHeight] = useState();
  const [weight, setWeight] = useState();
  const [media, setMedia] = useState(); 
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [loading, setLoading] = useState(false); // Estado para o modal de processamento 
  const [firstLoading, setFirstLoading] = useState(true); 
  const route = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await api.get("/User");
        if (response.data) {
          setName(response.data.name);
          setGender(response.data.gender === 0 ? "Masculino" : "Feminino");
          setbirthDay(response.data.birthday);
          setEmail(response.data.email);
          setPhoneNumber(response.data.phoneNumber);
          setHeight(response.data.height);
          setWeight(response.data.weight);
          setMedia(response.data.media);
          setFirstLoading(false)
        }
      } 
      catch {
        console.error("Não foi possível retornar seus dados. Recarregue a página.");
      }
    };
    loadUser();
  }, []);

  const handleUpdateUserInfo = async () => {
    setLoading(true); // Mostrar modal de carregamento
    try {
      const updatedData = {
        name: name,
        gender: gender === "Masculino" ? 0 : 1,
        birthday: birthDay,
        email: email,
        phoneNumber: phoneNumber,
        height: height,
        weight: weight,
        media: media,
      };
      const response = await api.put("/User", updatedData);
      if (response.status < 210) {
        setModalMessage("Informações atualizadas com sucesso!");
        setModalVisible(true);
      } else {
        setModalMessage("Erro ao atualizar as informações.");
        setModalVisible(true);
      }
    } catch (error) {
      console.error(error);
      setModalMessage("Ocorreu um erro ao tentar atualizar as informações.");
      setModalVisible(true);
    } finally {
      setLoading(false); // Esconder modal de carregamento
    }
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      setModalMessage("Permissão para acessar a galeria é necessária!");
      setModalVisible(true);
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
      base64: true,
    });

    if (!result.canceled && result.assets.length > 0) {
      setMedia(result.assets[0].base64);
    }
  };

  if (firstLoading) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Estamos preparando tudo para você...</Text>
            <Text style={{ color: '#404B52', marginBottom: 5}}>Por favor, aguarde um momento.</Text>
            <ActivityIndicator size="large" />
        </View>
    );
}

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView>
        <View style={styles.photoContainer}>
          <Image
            source={
              media
                ? { uri: `data:image/png;base64,${media}` }
                : require("../../assets/images/user.png")
            }
            style={styles.profileImage}
            contentFit="cover" // Propriedade do expo-image para ajustar a imagem
          />
          <TouchableOpacity onPress={pickImage} style={styles.editIconContainer}>
            <Image
              source={require("../../assets/images/editdata-icon.png")}
              style={styles.editIcon}
              contentFit="contain" // Ajuste para o ícone
            />
          </TouchableOpacity>
        </View>
        <View style={styles.formContainer}>
          <TextInput
            label="Nome Completo"
            style={styles.input}
            placeholder="Nome Completo"
            value={name}
            mode='flat'
            disabled='false'
            right={<TextInput.Icon icon="lock" />}
          />
          <TextInput
            label="Gênero"
            style={styles.input}
            placeholder="Gênero"
            value={gender}
            mode='flat'
            disabled='false'
            right={<TextInput.Icon icon="lock" />}
          />
          <TextInput
            label="Data de Nascimento"
            style={styles.input}
            placeholder="Data de Nascimento"
            value={new Date(birthDay).toLocaleDateString("pt-BR")}
            mode='flat'
            disabled='false'
            right={<TextInput.Icon style={styles.iconTextInput} icon="lock" />}
          />
          <TextInput
            label="Email"
            style={styles.input}
            placeholder="E-mail"
            value={email}
            mode='flat'
            onChangeText={setEmail}
          />
          <TextInput
            label="Telefone "
            style={styles.input}
            placeholder="Telefone"
            value={phoneNumber}
            mode='flat'
            onChangeText={setPhoneNumber}
          />
          <TextInput
            label="Altura"
            style={styles.input}
            placeholder="Altura"
            value={String(height)}
            mode='flat'
            onChangeText={setHeight}
          />
          <TextInput
            label="Peso"
            style={styles.input}
            placeholder="Peso"
            value={String(weight)}
            mode='flat'
            onChangeText={setWeight}
          />
          <TouchableOpacity style={styles.button} onPress={handleUpdateUserInfo}>
            <Text style={styles.buttonText}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Footer />

      {/* Modal de Carregamento */}
      <Modal
        transparent={true}
        visible={loading}
        animationType="none"
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1B54FE" />
          <Text style={styles.loadingText}>Processando...</Text>
        </View>
      </Modal>

      {/* Modal de Mensagem */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>{modalMessage}</Text>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: '#FF4444' }]}
              onPress={() => { 
                setModalVisible(false);
                if (modalMessage === "Informações atualizadas com sucesso!") {
                      route.push('/dashboard');
                }
            }}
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
    backgroundColor: "#E2E2E2",
  },
  photoContainer: {
    alignItems: "center",
    marginTop: 35,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E2E2E2",
  },
  editIconContainer: {
    position: "absolute",
    right: 105,
    bottom: 10,
  },
  editIcon: {
    width: 25,
    height: 25,
  },
  iconTextInput: {
    color: "#fff",
  },
  formContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  input: {
    borderRadius: 4,
    padding: 2,
    marginBottom: 15,
    backgroundColor: "#F8FAFC",
    width: 330,
    height: 52,
  },
  placeholder: {
    color: "#404B52",
  },
  button: {
    backgroundColor: "#1B54FE",
    padding: 15,
    borderRadius: 15,
    width: 297,
    height: 52,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16.36,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#fff',
  },
});