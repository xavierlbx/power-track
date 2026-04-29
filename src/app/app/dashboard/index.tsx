import React, { useEffect, useState, useRef } from "react";
import { View, StyleSheet, Text, TouchableOpacity, Modal, TextInput, Button, Pressable } from "react-native";
import { Video } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { colors } from '@/constants/colors';
import { useRouter } from 'expo-router';
import { api } from "../../services/api";
import { Image } from 'expo-image';  // Alteração aqui
import { storageAuthTokenGet } from "@/storage/storageAuthToken";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { LinearGradient } from 'expo-linear-gradient';

export default function Dashboard() {
  const route = useRouter();
  const navigation = useNavigation();
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [heightValue, setHeightValue] = useState<string>("");
  const [weightValue, setWeightValue] = useState<string>("");
  const [hydrationTarget, setHydrationTarget] = useState<number>(0);
  const [hydrationConsumed, setHydrationConsumed] = useState<number>(0);
  const [percentDrinking, setPercentDrinking] = useState<number>(0);
  const [isOverlayVisible, setIsOverlayVisible] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [media, setMedia] = useState<string>('');
  const [trainingPlans, setTrainingPlans] = useState<{ name: string; id: number }[]>([]);
  const [currentTrainingIndex, setCurrentTrainingIndex] = useState<number>(0);
  const videoRef = useRef<Video>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { token } = await storageAuthTokenGet();
        if (token) {
          const response = await api.get('/User', {
            headers: { 'Authorization': `Bearer ${token}` },
          });
          const userData = response.data;
          setName(userData?.name || '');
          setMedia(userData?.media || '');
        }
      } catch (error) {
      }
    };

    const fetchTrainings = async () => {
      try {
        const { token } = await storageAuthTokenGet();
        if (token) {
          const response = await api.get('/Trainings', {
            headers: { 'Authorization': `Bearer ${token}` },
          });
          setTrainingPlans(response.data || []);
        }
      } catch (error) {
      }
    };

    const MAX_RETRIES = 3; // Número máximo de tentativas
    const RETRY_DELAY = 2000; // Tempo de espera entre tentativas em milissegundos

    const fetchHydrationData = async () => {
      let attempts = 0;
      while (attempts < MAX_RETRIES) {
        try {
          const { token } = await storageAuthTokenGet();
          if (!token) {
            throw new Error("Token de autenticação não encontrado");
          }

          const responseid = await api.post('/HydrationTrackers', {}, {
            headers: { 'Authorization': `Bearer ${token}` },
          });

          const hydrationId = responseid.data.id;
          if (!hydrationId) {
            throw new Error("ID de hidratação não recebido");
          }

          const hydrationData = (await api.get(`/HydrationTrackers/${hydrationId}`, {
            headers: { 'Authorization': `Bearer ${token}` },
          })).data;

          const target = hydrationData.mlTarget;
          const sumConsumed = hydrationData.history?.reduce(
            (sum: number, history: any) => sum + Number(history.mlConsumed),
            0
          ) || 0;

          setHydrationTarget(target);
          setHydrationConsumed(sumConsumed);
          setPercentDrinking(target > 0 ? Math.round((sumConsumed * 100) / target) : 0);

          // Se a requisição for bem-sucedida, saia do loop
          return;
        } catch (error) {
          attempts++;

          if (attempts >= MAX_RETRIES) {
            break;
          }

          // Aguardar antes de tentar novamente
          await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
        }
      }
    };

    fetchUser();
    fetchTrainings();
    fetchHydrationData();

    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      e.preventDefault();
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    const activityInterval = setInterval(() => {
      setCurrentTrainingIndex((prevIndex) =>
        trainingPlans.length ? (prevIndex + 1) % trainingPlans.length : 0
      );
    }, 3100);

    return () => clearInterval(activityInterval);
  }, [trainingPlans]);

  const playVideoProportionally = async () => {
    if (videoRef.current) {
      try {
        const videoDuration = 6;
        const playDuration = (percentDrinking / 100) * videoDuration * 1000;

        await videoRef.current.setPositionAsync(0);
        await videoRef.current.playAsync();

        setTimeout(async () => {
          await videoRef.current.pauseAsync();
        }, playDuration);
      } catch (error) {
      }
    }
  };

  useEffect(() => {
    if (percentDrinking > 0) {
      playVideoProportionally();
    }

    const overlayTimeout = setTimeout(() => {
      setIsOverlayVisible(true);
    }, 1000);

    return () => {
      clearTimeout(overlayTimeout);
    };
  }, [percentDrinking]);

  const handleHydrationRoute = async () => {
    try {
      const response = await api.post('/HydrationTrackers', {});
      const hydrationId = response.data.id;
      route.push(`/hydration/${hydrationId}`);
    } catch (error) {
      if (error === "MISSING_INFO") {
        setIsModalVisible(true)
      }
    }
  };

  const handleSave = async () => {
    const payload = {
      height: heightValue,
      weight: weightValue,
    };

    await api.put('/User', payload)
    setIsModalVisible(false);
  };

  const handleTrainingCardPress = (id: number) => {
    route.push({
      pathname: '/start/start',
      params: { id: id },
    });
  };

  const navigateToTrainingPage = () => {
    route.push("/training");
  };

  const [isPressed, setIsPressed] = useState(false);

  return (
    <View style={styles.container}>

      <Modal
        visible={isModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Registre sua altura e peso para utilizar o módulo Aquatrack</Text>
            <TextInput
              style={styles.input}
              placeholder="Altura (cm)"
              keyboardType="numeric"
              value={heightValue}
              onChangeText={setHeightValue}
            />
            <TextInput
              style={styles.input}
              placeholder="Peso (kg)"
              keyboardType="numeric"
              value={weightValue}
              onChangeText={setWeightValue}
            />
            <View style={styles.buttonContainer}>
              <Button title="Salvar" onPress={handleSave} />
              <Button title="Cancelar" onPress={() => setIsModalVisible(false)} color="#FF4444" />
            </View>
          </View>
        </View>
      </Modal>

      <Header />
      <View style={styles.content}>
        <View style={styles.nameContainer}>
          {name ? (
            <>
              <View style={styles.initialCircle}>
                {media ? (
                  <Image
                    source={{ uri: `data:image/png;base64,${media}` }}
                    style={styles.profileImage}
                    contentFit="cover" // Use contentFit para ajustar a imagem
                  />
                ) : (
                  <Text style={styles.initialText}>{name.charAt(0).toUpperCase()}</Text>
                )}
              </View>
              <Text style={styles.userNameText}>{name}</Text>
            </>
          ) : null}
        </View>
        <Text style={styles.trainingLabel}>Treinos Personalizados</Text>
        <Pressable 
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          onPress={() => route.push('/training')}
        >
          <LinearGradient
              colors={['#303342', '#F54242']}
              start={[0, 0]}
              end={[1, 1]}
              locations={[0.03, 1.0]}
              style={[styles.trainingCard, isPressed && styles.pressedCard]}
            >
              <View style={styles.trainingItem}>
                  <Text style={styles.trainingName} numberOfLines={1}>
                    Acessar treinos
                  </Text>
                  <Image
                    source={require('../../assets/images/Dumbbell3.png')}
                    style={styles.dumbbellImage}
                    contentFit="contain" // Use contentFit para ajustar a imagem
                  />
                  
                </View>
            </LinearGradient>
            </Pressable>

        <Text style={styles.hydrationLabel}>Hidratação</Text>
        <View style={styles.videoContainer}>
          <Video
            ref={videoRef}
            source={require('../../assets/images/water.mp4')}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
            isLooping={false}
            shouldPlay={false}
            isMuted={true}
          />
          {isOverlayVisible && (
            <View style={styles.overlay}>
              <Text style={styles.hydrationText}>60% de você é água</Text>
              <View style={styles.hydrationInfo}>
                <Text style={styles.hydrationLine}>Água</Text>
                <Text style={styles.hydrationLine}>Consumida:</Text>
                <Text style={styles.hydrationLine}>{`${percentDrinking}% da Meta`}</Text>
              </View>
              <TouchableOpacity style={styles.aquaTrackButton} onPress={handleHydrationRoute}>
                <Text style={styles.aquaTrackButtonText}>AquaTrack</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <Text style={styles.bodyTrackLabel}>BodyTrack</Text>
        <View style={styles.bodyTrackCard}>
          <View>
            <Image
              source={require('../../assets/images/biodyboydiaudaw-removebg-preview.png')}
              style={styles.bodyTrackImage}
              contentFit="contain" // Use contentFit para ajustar a imagem
            />
          </View>
          <View style={styles.containerBodyTrack}>
            <Text style={styles.acessarMedidas}>Acessar Medidas:</Text>
            <TouchableOpacity style={styles.bodyTrackButton} onPress={() => {route.push("/bodyMetrics/bodyMetricList")}}>
              <Text style={styles.bodyTrackButtonText}>Ver</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: wp('4%'),
    justifyContent: 'space-evenly',
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('2%'),
    alignSelf: 'flex-start',
  },
  initialCircle: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
    backgroundColor: '#6D6DFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Para garantir que a imagem fique dentro do círculo
  },
  initialText: {
    fontSize: wp('5%'),
    color: '#FFFFFF',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: wp('6%'), // Manter a imagem circular
  },
  userNameText: {
    fontSize: wp('4.5%'),
    color: '#0A0615',
    marginLeft: wp('2%'),
  },
  trainingLabel: {
    fontSize: wp('4.5%'),
    color: '#313150',
    marginBottom: hp('1%'),
    alignSelf: 'flex-start',
    fontWeight: "bold",
  },
  trainingCard: {
    width: wp('90%'),
    height: hp('13%'), 
    borderRadius: 15,
    marginBottom: hp('1.5%'), 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('1%'),
  },
  pressedCard: {
    transform: [{ scale: 0.95 }],
    shadowOpacity: 0.2,
    opacity: 0.7,
  },
  trainingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  trainingName: {
    fontSize: wp('5%'),
    color: '#FFFFFF',
    flex: 1,
    marginRight: wp('4%'),
  },
  dumbbellImage: {
    width: wp('25%'),
    height: hp('10%'),
  },
  hydrationLabel: {
    fontSize: wp('4.5%'),
    color: '#0A0615',
    marginBottom: hp('1%'),
    alignSelf: 'flex-start',
    fontWeight: "bold",
  },
  videoContainer: {
    width: wp('90%'),
    height: hp('25%'),
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: hp('1.5%'), 
    position: 'relative',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  hydrationText: {
    fontSize: wp('4.5%'),
    color: '#313150',
    position: 'absolute',
    top: 16,
    left: 16,
  },
  aquaTrackButton: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: '#6D6DFF',
    width: wp('45%'),
    height: hp('7%'),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },
  aquaTrackButtonText: {
    color: '#FFFFFF',
    fontSize: wp('4%'),
  },
  hydrationInfo: {
    position: 'absolute',
    bottom: 50,
    right: 16,
    alignItems: 'flex-start',
  },
  hydrationLine: {
    fontSize: wp('3.5%'),
    color: '#313150',
    marginBottom: 2,
  },
  bodyTrackLabel: {
    fontSize: wp('4.5%'),
    color: '#0A0615',
    marginBottom: hp('1%'),
    alignSelf: 'flex-start',
    fontWeight: "bold",
  },
  bodyTrackCard: {
    width: wp('90%'),
    height: hp('15%'),
    backgroundColor: '#303342',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('2%'), 
    paddingHorizontal: wp('4%'),
  },
  bodyTrackImage: {
    width: wp('23%'),
    height: hp('40%'),
  },
  bodyTrackButton: {
    width: wp('25%'),
    height: hp('5%'),
    backgroundColor: '#6D6DFF',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerBodyTrack: {
    marginLeft: 25,
    justifyContent: 'flex-start', 
    alignItems: 'center', 
  },
  acessarMedidas: {
    fontSize: wp("4.5%"),
    color: '#fff',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  bodyTrackButtonText: {
    color: '#FFFFFF',
    fontSize: wp('4%'),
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
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
});