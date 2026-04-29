import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { View, StyleSheet, TouchableOpacity, TextInput, Modal, Text, Alert, TouchableWithoutFeedback } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { api } from "../../services/api";
import { Feather } from "@expo/vector-icons";
import { colors } from '@/constants/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import TrainingPlanList from "../../components/trainingPlanList";
import { router } from 'expo-router';
import { Video } from "expo-av";

export default function TrainingList() {
  const navigation = useNavigation();

  // Oculta o cabeçalho da navegação padrão
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  // Estados para armazenar dados e controlar o fluxo da UI
  const [trainingPlans, setTrainingPlans] = useState([]); // Lista de planos de treino
  const [searchText, setSearchText] = useState(""); // Texto atual na caixa de busca
  const [filteredPlans, setFilteredPlans] = useState([]); // Planos filtrados pela busca
  const [selectedPlanId, setSelectedPlanId] = useState(null); // ID do plano selecionado para exclusão
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false); // Visibilidade do modal de exclusão
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false); // Visibilidade do modal de sucesso/erro
  const [statusMessage, setStatusMessage] = useState(""); // Mensagem de status para o usuário
  const [showVideo, setShowVideo] = useState(false); // Visibilidade do vídeo tutorial

  const videoRef = useRef(null); // Referência ao componente Video

  // Função para buscar planos de treino da API
  const fetchTrainingPlans = async () => {
    try {
      const response = await api.get('/Trainings');
      const data = response.data;
  
      // Processa e salva os planos de treino no estado
      const plans = data.map(plan => ({ id: plan.id.toString(), name: plan.name }));
  
      setTrainingPlans(plans);
      setFilteredPlans(plans);

      // Mostra o vídeo se não houver planos de treino
      if (plans.length === 0) {
        setShowVideo(true);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      Alert.alert("Erro", "Não consigo trazeros Planos de Treino. Por favor, cheque sua conexão.");
    }
  };

  // Carrega os planos de treino assim que o componente é montado
  useEffect(() => {
    fetchTrainingPlans();
  }, []);

  // Função para lidar com a busca de planos
  const handleSearch = (text) => {
    setSearchText(text);
    if (text === "") {
      setFilteredPlans(trainingPlans); // Mostra todos os planos se a busca estiver vazia
    } else {
      // Filtra os planos baseados no texto da busca
      const filtered = trainingPlans.filter(plan =>
        plan.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredPlans(filtered);
    }
  };

  // Navega para a tela de edição de atividades do plano de treino
  const handleEdit = (id) => {
    router.push({
      pathname: '/trainingActivities',
      params: { id: id, mode: 'edit' },
    });
  };

  // Navega para a tela de adição de um novo plano de treino
  const handleAdd = () => {
    router.push({
      pathname: '/trainingActivities',
      params: { mode: 'add' },
    });
  };

  // Configura o modal de exclusão para o plano selecionado
  const handleDelete = (id) => {
    showDeleteModal(id);
  };

  // Exibe o modal de exclusão
  const showDeleteModal = (id) => {
    setSelectedPlanId(id);
    setIsDeleteModalVisible(true);
  };
    
  // Função para deletar um plano de treino da API
  const deleteTrainingPlan = async () => {
    setIsDeleteModalVisible(false);
    try {
      const response = await api.delete(`/Trainings/${selectedPlanId}`);
      if (response.status > 210) {
        throw new Error("Failed to delete the training plan.");
      }
      // Atualiza as listas de planos após exclusão
      setTrainingPlans((plans) => plans.filter(plan => plan.id !== selectedPlanId));
      setFilteredPlans((plans) => plans.filter(plan => plan.id !== selectedPlanId));
      setStatusMessage("Plano de Treino excluído com sucesso");
      setIsSuccessModalVisible(true);
    } catch (error) {
      setStatusMessage("Houve um erro na exclusão");
      setIsSuccessModalVisible(true);
    }
  };

  // Navega para a tela de início de um treino específico
  const handleItemPress = (id) => {
    router.push({
      pathname: '/start/start',
      params: { id: id },
    });
  };

  // Função para parar o vídeo quando clicado
  const handleVideoPress = () => {
    if (videoRef.current) {
      videoRef.current.pauseAsync(); // Pausa o vídeo
      setShowVideo(false); // Esconde o vídeo
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      {/* Campo de busca */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={wp('5%')} color="#303342" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar planos de treinos"
          value={searchText}
          onChangeText={handleSearch}
        />
      </View>

      {/* Exibe a lista de planos de treino */}
      <TrainingPlanList
        plans={filteredPlans}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPress={handleItemPress} 
        keyExtractor={item => item.id} // Key única para cada item
      />

      {/* Botão para adicionar novo plano de treino */}
      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Feather name="plus" size={wp('8%')} color="white" />
      </TouchableOpacity>

      <Footer />

      {/* Vídeo tutorial */}
      {showVideo && (
        <TouchableWithoutFeedback onPress={handleVideoPress}>
          <View style={styles.videoContainer}>
            <Video
              ref={videoRef}
              source={require('../../assets/images/tutorialTraining.mp4')}
              rate={1.0}
              volume={1.0}
              isMuted={false}
              resizeMode="cover"
              shouldPlay
              isLooping={false}
              onPlaybackStatusUpdate={(status) => {
                if (status.didJustFinish) {
                  setShowVideo(false);
                }
              }}
              style={styles.video}
            />
          </View>
        </TouchableWithoutFeedback>
      )}

      {/* Modal de Confirmação de Exclusão */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isDeleteModalVisible}
        onRequestClose={() => setIsDeleteModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirmação de Exclusão</Text>
            <Text style={styles.modalMessage}>Deseja excluir esse plano de treino?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setIsDeleteModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={deleteTrainingPlan}
              >
                <Text style={styles.modalButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal de Sucesso ou Erro */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isSuccessModalVisible}
        onRequestClose={() => setIsSuccessModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{statusMessage}</Text>
            <TouchableOpacity
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => setIsSuccessModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Estilos para o componente
const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  searchIcon: {
    marginRight: wp('2%'),
  },
  searchInput: {
    flex: 1,
    height: hp('5%'),
    fontSize: wp('4%'),
  },
  addButton: {
    position: 'absolute',
    bottom: hp('10%'),
    right: wp('5%'),
    backgroundColor: '#2952E2',
    borderRadius: 30,
    width: wp('15%'),
    height: wp('15%'),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex:1,
    elevation: 1,
  },
  videoContainer: {
    position: 'absolute',
    top: hp('22%'),
    right: 0,
    width: wp('100%'),
    height: hp('60%'),
      //backgroundColor: 'transparent',
    borderRadius: 0,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1, 
  },
  video: {
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: 317,
    height: 190,
    backgroundColor: '#E2E2E2',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 20,
    color: '#32343A',
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 15,
    color: '#32343A',
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    marginTop: 10,
  },
  modalButton: {
    width: 90,
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#FF4444',
  },
  confirmButton: {
    backgroundColor: '#1B54FE',
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});