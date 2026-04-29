import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { View, StyleSheet, TouchableOpacity, Text, TextInput, Modal, ScrollView, Image } from "react-native";
import { useNavigation, useRoute } from '@react-navigation/native';
import { api } from "../../services/api";
import { Header } from "../../components/header";  // Componente de cabeçalho
import { Footer } from "../../components/footer";  // Componente de rodapé
import { LinearGradient } from 'expo-linear-gradient';  // Biblioteca de gradientes
import { colors } from '@/constants/colors';  // Paleta de cores da aplicação
import { router } from 'expo-router';  // Ferramenta de roteamento

// Importando ícones locais
const checkMark = require('../../assets/images/CheckMark.png');
const trashCanIcon = require('../../assets/images/trashCan2.png');
const dumbbell = require('../../assets/images/Dumbbell2.png');
const treadmillIcon = require('../../assets/images/Treadmill.png');
const addnew = require('../../assets/images/AddNew.png');
const searchIcon = require('../../assets/images/search-icon.png');

const TrainingActivities = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id, mode } = route.params || {};  // Parâmetros da rota

  // Estados para armazenar informações e controle da UI
  const [nomeTreino, setNomeTreino] = useState("");
  const [descricaoTreino, setDescricaoTreino] = useState("");
  const [atividades, setAtividades] = useState([]);
  const [atividadesDisponiveis, setAtividadesDisponiveis] = useState([]);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [alertModalVisible, setAlertModalVisible] = useState(false);
  const [addActivityModalVisible, setAddActivityModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [alertMessage, setAlertMessage] = useState("");
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [editableActivity, setEditableActivity] = useState(null);
  const [editingField, setEditingField] = useState({});
  const nomeTreinoRef = useRef(null);  // Referência para o campo do nome do treino

  // Atualiza opções de navegação para a view atual
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,  // Oculta o cabeçalho padrão
    });
  }, [navigation]);

  // Carrega detalhes do treino se estiver no modo de edição
  useEffect(() => {
    if (mode === 'edit' && id) {
      fetchTrainingDetail(id);
    }
  }, [id, mode]);

  // Carrega atividades disponíveis ao alterar as atividades
  useEffect(() => {
    fetchAvailableActivities();
  }, [atividades]);

  // Função para buscar detalhes de um treino específico
  const fetchTrainingDetail = async (trainingId) => {
    try {
      const response = await api.get(`/Trainings/${trainingId}`);
      const data = response.data;
      setNomeTreino(data.name);
      setDescricaoTreino(data.description);
  
      const formattedActivities = data.activities.map((activity) => ({
        idAtividade: activity.activityId,
        nomeAtividade: activity.activity.name,
        tipoAtividade: activity.activity.type,
        repAtividade: activity.reps,
        serieAtividade: activity.series,
        pesoAtividade: activity.weight,
        tempoAtividade: activity.time,
        velocidadeAtividade: activity.speed,
        distanciaAtividade: activity.distance,
        idWorkout: activity.id,
        acaoAtividade: activity.acaoAtividade || "",
      }));
      setAtividades(formattedActivities);
    } catch (error) {
      console.error("Error fetching training details:", error);
    }
  };

  // Função para buscar atividades disponíveis da API
  const fetchAvailableActivities = async () => {
    try {
      const response = await api.get('/activities');
      const data = response.data;
  
      const formattedAvailableActivities = data.map(activity => ({
        nomeAtividadeADD: activity.name,
        linkAtividadeADD: activity.link,
        tipoAtividadeADD: activity.type,
        idAtividadeADD: activity.id,
        checkAtividadeADD: atividades.some(a => a.idAtividade === activity.id && a.acaoAtividade !== 'E'),
      })).sort((a, b) => a.nomeAtividadeADD.localeCompare(b.nomeAtividadeADD));
  
      setAtividadesDisponiveis(formattedAvailableActivities);
    } catch (error) {
      console.error('Error fetching available activities:', error);
    }
  };

  // Alterna a seleção de atividades disponíveis
  const toggleActivitySelection = (index) => {
    setAtividadesDisponiveis((prevActivities) => {
      const updatedActivities = [...prevActivities];
      const activityIndex = prevActivities.findIndex(atividade => atividade.idAtividadeADD === filteredActivities[index].idAtividadeADD);
      if (activityIndex !== -1) {
        updatedActivities[activityIndex].checkAtividadeADD = !updatedActivities[activityIndex].checkAtividadeADD;
      }
      return updatedActivities;
    });
  };

  // Atualiza atividades do treino com base na seleção
  const updateTrainingActivities = () => {
    let updatedAtividades = [...atividades];

    atividadesDisponiveis.forEach(activity => {
      const existsInAtividades = updatedAtividades.find(a => a.idAtividade === activity.idAtividadeADD);

      if (activity.checkAtividadeADD) {
        // Adiciona nova atividade se ainda não existir
        if (!existsInAtividades) {
          updatedAtividades.push({
            idAtividade: activity.idAtividadeADD,
            nomeAtividade: activity.nomeAtividadeADD,
            tipoAtividade: activity.tipoAtividadeADD,
            repAtividade: 0,
            serieAtividade: 0,
            pesoAtividade: 0,
            tempoAtividade: 0,
            velocidadeAtividade: 0,
            distanciaAtividade: 0,
            idWorkout: null,
            acaoAtividade: 'I'
          });
        } else if (existsInAtividades.acaoAtividade === 'E') {
          // Remove marcação de exclusão se estiver marcada
          updatedAtividades = updatedAtividades.map(a =>
            a.idAtividade === activity.idAtividadeADD ? { ...a, acaoAtividade: '' } : a
          );
        }
      } else {
        if (existsInAtividades) {
          // Marca para exclusão se atividade já existir
          updatedAtividades = updatedAtividades.map(a =>
            a.idAtividade === activity.idAtividadeADD ? { ...a, acaoAtividade: 'E' } : a
          );
        }
      }
    });

    setAtividades(updatedAtividades);
    toggleAddActivityModal();
  };

  // Abre o modal de confirmação de exclusão
  const openDeleteModal = (index) => {
    setActivityToDelete(index);
    setDeleteModalVisible(true);
  };

  // Fecha o modal de exclusão
  const closeDeleteModal = () => {
    setDeleteModalVisible(false);
    setActivityToDelete(null);
  };

  // Alterna a visibilidade do modal de adicionar atividade
  const toggleAddActivityModal = () => {
    const updatedAvailableActivities = atividadesDisponiveis.map(activity => ({
      ...activity,
      checkAtividadeADD: atividades.some(a => a.idAtividade === activity.idAtividadeADD && a.acaoAtividade !== 'E'),
    }));
    setAtividadesDisponiveis(updatedAvailableActivities);

    setAddActivityModalVisible(!addActivityModalVisible);
  };

  // Marca atividade para exclusão lógica
  const markActivityForDeletion = () => {
    if (activityToDelete !== null) {
      setAtividades(prevActivities => {
        const updatedActivities = prevActivities.map((activity, idx) =>
          idx === activityToDelete ? { ...activity, acaoAtividade: 'E' } : activity
        );
        return updatedActivities;
      });
      closeDeleteModal();
    }
  };

  // Habilita edição de um campo da atividade
  const enableEdit = (index, field) => {
    setEditableActivity({ index, field });
    setEditingField({ index, field });
    const currentValue = atividades[index][field];
    setAtividades(prevActivities => {
      const updatedActivities = [...prevActivities];
      updatedActivities[index][field] = currentValue.toString();
      return updatedActivities;
    });
  };

  // Lida com mudanças no texto de um campo editável
  const handleChange = (text, index, field) => {
    if (/^\d*$/.test(text)) {  // Garante que o valor seja numérico
      setAtividades(prevActivities => {
        const updatedActivities = [...prevActivities];
        updatedActivities[index][field] = text;
        return updatedActivities;
      });
    }
  };

  // Finaliza a edição de um campo
  const handleBlur = (index, field) => {
    setEditingField({});
    setEditableActivity(null);
  };

  // Valida o formulário antes de salvar
  const validateForm = () => {
    if (nomeTreino.trim() === "") {
      setAlertMessage("Nome do Treino Precisa ser Preenchido");
      setAlertModalVisible(true);
      if (nomeTreinoRef.current) {
        nomeTreinoRef.current.focus();
      }
      return false;
    }

    const hasValidActivities = atividades.some(atividade => atividade.acaoAtividade !== 'E');
    if (!hasValidActivities) {
      setAlertMessage("É necessário ter pelo menos uma atividade para salvar esse Plano de Treino");
      setAlertModalVisible(true);
      return false;
    }

    return true;
  };

  // Salva o treino e suas atividades
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }
  
    try {
      if (mode !== 'edit') {
        const newTraining = {
          name: nomeTreino,
          description: descricaoTreino,
          activities: atividades.filter(activity => activity.acaoAtividade !== 'E').map(activity => ({
            activityId: activity.idAtividade,
            reps: activity.tipoAtividade === 0 ? activity.repAtividade : null,
            series: activity.tipoAtividade === 0 ? activity.serieAtividade : null,
            weight: activity.tipoAtividade === 0 ? activity.pesoAtividade : null,
            time: activity.tipoAtividade === 1 ? activity.tempoAtividade : null,
            speed: activity.tipoAtividade === 1 ? activity.velocidadeAtividade : null,
            distance: activity.tipoAtividade === 1 ? activity.distanciaAtividade : null,
          })),
        };
  
        const createResponse = await api.post('/Trainings', newTraining);
  
        if (createResponse.status > 210) {
          throw new Error('Failed to create new training');
        }
      } else {
        const trainingResponse = await api.put(`/Trainings/${id}`, {
          id: id,
          name: nomeTreino,
          description: descricaoTreino,
        });
  
        if (trainingResponse.status > 210) {
          throw new Error('Failed to update training');
        }
  
        for (const atividade of atividades) {
          if (atividade.acaoAtividade === 'E') {
            await api.delete(`/Workouts/${atividade.idWorkout}`);
          } else if (atividade.acaoAtividade === 'I' || !atividade.idWorkout) {
            const workoutPayload = {
              trainingId: id,
              activityId: atividade.idAtividade,
              reps: atividade.tipoAtividade === 0 ? atividade.repAtividade : null,
              series: atividade.tipoAtividade === 0 ? atividade.serieAtividade : null,
              weight: atividade.tipoAtividade === 0 ? atividade.pesoAtividade : null,
              time: atividade.tipoAtividade === 1 ? atividade.tempoAtividade : null,
              speed: atividade.tipoAtividade === 1 ? atividade.velocidadeAtividade : null,
              distance: atividade.tipoAtividade === 1 ? atividade.distanciaAtividade : null,
            };
  
            await api.post('/Workouts', workoutPayload);
          } else {
            const workoutPayload = {
              id: atividade.idWorkout,
              trainingId: id,
              activityId: atividade.idAtividade,
              reps: atividade.tipoAtividade === 0 ? atividade.repAtividade : null,
              series: atividade.tipoAtividade === 0 ? atividade.serieAtividade : null,
              weight: atividade.tipoAtividade === 0 ? atividade.pesoAtividade : null,
              time: atividade.tipoAtividade === 1 ? atividade.tempoAtividade : null,
              speed: atividade.tipoAtividade === 1 ? atividade.velocidadeAtividade : null,
              distance: atividade.tipoAtividade === 1 ? atividade.distanciaAtividade : null,
            };
  
            await api.put(`/Workouts/${atividade.idWorkout}`, workoutPayload);
          }
        }
      }
  
      setAlertMessage('As alterações foram salvas com sucesso.');
      setAlertModalVisible(true);
    } catch (error) {
      console.error('Error saving training activities:', error);
      setAlertMessage('Ocorreu um erro ao salvar as alterações. Por favor, tente novamente.');
      setAlertModalVisible(true);
    }
  };

  // Fecha o modal de alerta
  const handleCloseAlert = () => {
    setAlertModalVisible(false);
    if (alertMessage === 'As alterações foram salvas com sucesso.') {
      router.push('/training');  // Redireciona após salvar
    }
  };

  // Filtra atividades com base na pesquisa do usuário
  const filteredActivities = atividadesDisponiveis.filter(atividade =>
    atividade.nomeAtividadeADD.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView style={styles.scrollContainer}>
        <View style={styles.contentContainer}>
          {mode !== 'edit' && (
            <Text style={styles.addLabel}>Adicionar Treino</Text>
          )}
          <TextInput
            ref={nomeTreinoRef}
            style={styles.inputNomeTreino}
            value={nomeTreino}
            onChangeText={setNomeTreino}
            placeholder="Nome do Treino"
            placeholderTextColor="#303342"
            textAlign="center"
          />

          <Text style={styles.observationsLabel}>Observações</Text>
          <TextInput
            style={styles.inputDescricaoTreino}
            value={descricaoTreino}
            onChangeText={setDescricaoTreino}
            placeholder="Descrição do Treino"
            placeholderTextColor="#303342"
            textAlignVertical="top"
            multiline
          />

          <View style={styles.addActivitySection}>
            <Text style={styles.addActivityLabel}>Atividades Adicionadas</Text>
            <TouchableOpacity onPress={toggleAddActivityModal}>
              <Image source={addnew} style={styles.iconImage} />
            </TouchableOpacity>
          </View>
          {atividades.map((atividade, index) => (
            atividade.acaoAtividade !== 'E' && (
              <View key={index} style={styles.activityContainer}>
                <View style={styles.activityHeader}>
                  <Image
                    source={atividade.tipoAtividade === 0 ? dumbbell : treadmillIcon}
                    style={styles.smallIconImage}
                  />
                  <Text style={styles.activityName}>{atividade.nomeAtividade}</Text>
                  <TouchableOpacity onPress={() => openDeleteModal(index)}>
                    <Image source={trashCanIcon} style={styles.smallIconImage} />
                  </TouchableOpacity>
                </View>

                <View style={styles.activityDetails}>
                  <TextInput
                    style={styles.activityInput}
                    value={
                      editingField.index === index && editingField.field === (atividade.tipoAtividade === 0 ? 'pesoAtividade' : 'tempoAtividade')
                        ? atividade[atividade.tipoAtividade === 0 ? 'pesoAtividade' : 'tempoAtividade']
                        : atividade.tipoAtividade === 0 ? `Peso: ${atividade.pesoAtividade}` : `Tempo: ${atividade.tempoAtividade}`
                    }
                    onFocus={() => enableEdit(index, atividade.tipoAtividade === 0 ? 'pesoAtividade' : 'tempoAtividade')}
                    onBlur={() => handleBlur(index, atividade.tipoAtividade === 0 ? 'pesoAtividade' : 'tempoAtividade')}
                    onChangeText={(text) => handleChange(text, index, atividade.tipoAtividade === 0 ? 'pesoAtividade' : 'tempoAtividade')}
                    placeholder="Detalhe"
                    placeholderTextColor="#404B52"
                    textAlign="center"
                    keyboardType="numeric"
                  />
                  <TextInput
                    style={styles.activityInput}
                    value={
                      editingField.index === index && editingField.field === (atividade.tipoAtividade === 0 ? 'serieAtividade' : 'velocidadeAtividade')
                        ? atividade[atividade.tipoAtividade === 0 ? 'serieAtividade' : 'velocidadeAtividade']
                        : atividade.tipoAtividade === 0 ? `Séries: ${atividade.serieAtividade}` : `Velocidade: ${atividade.velocidadeAtividade}`
                    }
                    onFocus={() => enableEdit(index, atividade.tipoAtividade === 0 ? 'serieAtividade' : 'velocidadeAtividade')}
                    onBlur={() => handleBlur(index, atividade.tipoAtividade === 0 ? 'serieAtividade' : 'velocidadeAtividade')}
                    onChangeText={(text) => handleChange(text, index, atividade.tipoAtividade === 0 ? 'serieAtividade' : 'velocidadeAtividade')}
                    placeholder="Detalhe"
                    placeholderTextColor="#404B52"
                    textAlign="center"
                    keyboardType="numeric"
                  />
                </View>

                <TextInput
                  style={[styles.activityInputFull, { marginTop: 10 }]}
                  value={
                    editingField.index === index && editingField.field === (atividade.tipoAtividade === 0 ? 'repAtividade' : 'distanciaAtividade')
                      ? atividade[atividade.tipoAtividade === 0 ? 'repAtividade' : 'distanciaAtividade']
                      : atividade.tipoAtividade === 0 ? `Repetição: ${atividade.repAtividade}` : `Distância: ${atividade.distanciaAtividade}`
                  }
                  onFocus={() => enableEdit(index, atividade.tipoAtividade === 0 ? 'repAtividade' : 'distanciaAtividade')}
                  onBlur={() => handleBlur(index, atividade.tipoAtividade === 0 ? 'repAtividade' : 'distanciaAtividade')}
                  onChangeText={(text) => handleChange(text, index, atividade.tipoAtividade === 0 ? 'repAtividade' : 'distanciaAtividade')}
                  placeholder="Detalhe"
                  placeholderTextColor="#404B52"
                  textAlign="center"
                  keyboardType="numeric"
                />
              </View>
            )
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Salvar</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={addActivityModalVisible}
        onRequestClose={toggleAddActivityModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.addActivityModalContent}>
            <View style={styles.searchInputContainer}>
              <Image source={searchIcon} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Procurar Atividades"
                placeholderTextColor="#404B52"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            <ScrollView style={styles.activityList}>
              {filteredActivities.map((atividade, index) => (
                <TouchableOpacity key={index} onPress={() => toggleActivitySelection(index)}>
                  <LinearGradient
                    colors={['#303342', '#1B54FE']}
                    start={[0, 0]}
                    end={[0.9, 0]}
                    style={[
                      styles.activityItem,
                      atividade.checkAtividadeADD ? styles.activitySelected : null
                    ]}
                  >
                    <View style={styles.activityItemContent}>
                      <View style={styles.activityText}>
                        <Text style={styles.activityType}>
                          {atividade.tipoAtividadeADD === 0 ? "Musculação" : "Aeróbico"}
                        </Text>
                        <Text style={styles.activityNameADD} numberOfLines={1}>
                          {atividade.nomeAtividadeADD}
                        </Text>
                      </View>
                      <View style={styles.iconWrapper}>
                        <Image
                          source={atividade.tipoAtividadeADD === 0 ? dumbbell : treadmillIcon}
                          style={styles.largeIconImage}
                        />
                      </View>
                    </View>
                    <View
                      style={[
                        styles.checkCircle,
                        { right: -15 }
                      ]}
                    >
                      {atividade.checkAtividadeADD ? (
                        <Image source={checkMark} style={styles.checkMarkIconSolid} />
                      ) : (
                        <View style={styles.checkedFalse} />
                      )}
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity style={[styles.modalButton, styles.confirmButton]} onPress={updateTrainingActivities}>
              <Text style={styles.modalButtonText}>Confirmar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={alertModalVisible}
        onRequestClose={handleCloseAlert}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Atenção</Text>
            <Text style={styles.modalMessage}>{alertMessage}</Text>
            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={handleCloseAlert}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={closeDeleteModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirmação de Exclusão</Text>
            <Text style={styles.modalMessage}>Deseja excluir esta atividade?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={closeDeleteModal}>
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.confirmButton]} onPress={markActivityForDeletion}>
                <Text style={styles.modalButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Footer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  addLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#32343A',
    marginBottom: 10,
  },
  inputNomeTreino: {
    width: 347,
    height: 41,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    fontSize: 16,
    color: '#303342',
    marginBottom: 15,
    paddingHorizontal: 10,
    textAlign: 'center',
    elevation: 5,
  },
  observationsLabel: {
    alignSelf: 'flex-start',
    fontSize: 15,
    fontWeight: 'bold',
    color: '#303342',
    marginBottom: 5,
  },
  inputDescricaoTreino: {
    padding: 5,
    paddingLeft: 10,
    width: 347,
    height: 58,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    fontSize: 16,
    color: '#303342',
    marginBottom: 15,
    paddingHorizontal: 10,
    textAlign: 'justify',
    elevation: 5,
  },
  addActivitySection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  addActivityLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#303342',
    marginRight: 10,
  },
  activityContainer: {
    width: 327,
    height: 164,
    backgroundColor: '#404B52',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    elevation: 5,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityName: {
    fontSize: 18,
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  activityDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  activityInput: {
    width: 128,
    height: 35,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    fontSize: 13.47,
    color: '#404B52',
    textAlign: 'center',
    elevation: 3,
  },
  activityInputFull: {
    width: 297,
    height: 35,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    fontSize: 13.47,
    color: '#404B52',
    textAlign: 'center',
    elevation: 3,
  },
  iconImage: {
    width: 30,
    height: 30,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 1,
    shadowOpacity: 0.8,
  },
  largeIconImage: {
    width: 47.5,
    height: 47.5,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 1,
    shadowOpacity: 0.8,
  },
  smallIconImage: {
    width: 30,
    height: 30,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 1,
    shadowOpacity: 0.8,
  },
  searchInputContainer: {
    position: 'relative',
    width: '100%',
    justifyContent: 'center',
    marginBottom: 10,
  },
  searchIcon: {
    position: 'absolute',
    left: 10,
    top: 10,
    width: 20,
    height: 20,
    tintColor: '#404B52',
    zIndex: 1,
  },
  searchInput: {
    width: '100%',
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    fontSize: 16,
    color: '#404B52',
    paddingLeft: 40,
    elevation: 3,
  },
  iconWrapper: {
    position: 'absolute',
    right: 20,
    justifyContent: 'center',
    alignItems: 'center',
    width: 47.5,
    height: 47.5,
  },
  checkMarkIconSolid: {
    width: 39,
    height: 39,
  },
  saveButton: {
    alignSelf: 'center',
    backgroundColor: '#1B54FE',
    borderRadius: 10,
    width: 217.91,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    marginVertical: 20,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16.36,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  addActivityModalContent: {
    width: 394,
    height: 737,
    backgroundColor: 'rgba(242, 242, 242, 0.95)',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
    elevation: 10,
  },
  activityList: {
    width: '100%',
    marginBottom: 20,
  },
  activityItem: {
    width: 340,
    height: 70,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 20,
    marginVertical: 5,
    marginLeft: 0,
    position: 'relative',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  activitySelected: {
    width: 330,
    height: 65,
    transform: [{ scale: 0.98 }],
    elevation: 8,
  },
  activityItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activityText: {
    flex: 1,
    paddingLeft: 10,
    textAlign: 'left',
  },
  activityType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FF9B70',
    textAlign: 'left',
  },
  activityNameADD: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    overflow: 'hidden',
    textAlign: 'left',
  },
  checkCircle: {
    width: 39,
    height: 39,
    borderRadius: 19.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 7,
    right: -15,
    borderWidth: 2,
    borderColor: '#E2E2E2',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  checkedFalse: {
    backgroundColor: '#C7C7C7',
    opacity: 0.7,
    width: '100%',
    height: '100%',
    borderRadius: 19.5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#32343A',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalMessage: {
    fontSize: 15,
    color: '#32343A',
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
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
  modalButton: {
    width: 120,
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

export default TrainingActivities;