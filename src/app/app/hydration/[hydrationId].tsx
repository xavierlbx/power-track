import {
  Text,
  Image,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  ScrollView,
  FlatList,
  Button,
  Alert,
  Dimensions
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import React, { useState, useEffect } from "react";
import SemiCircleProgress from "../../components/SemiCircle";
import { api } from "../../services/api";
import { Link, useLocalSearchParams } from "expo-router";
import { colors } from "@/constants/colors";
import { Modal, Portal, PaperProvider } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Hydration() {
  const { hydrationId } = useLocalSearchParams();

  const [refresh, setRefresh] = useState(false);

  const [target, setTarget] = useState<number>(0);

  const [sumMl, setSumMl] = useState<number>(0);

  const [progress, setProgress] = useState<number>(0);

  const [histories, setHistories] = useState<HydrationRegister[]>([]);

  const [visible, setVisible] = React.useState(false);

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [selectedValue, setSelectedValue] = useState<number | null>(100);
  const [selectedType, setSelectedType] = useState<number | null>(0);
  const [selectedImage, setSelectedImage] = useState<any>(require("@/assets/images/glass-of-water-svgrepo-com.png"));

  const buttonOptions = [
    {
      type: 0,
      Name: 'Copo',
      value: 100,
      image: require("@/assets/images/glass-of-water-svgrepo-com.png"),
    },
    {
      type: 1,
      Name: 'Xícara',
      value: 250,
      image: require("@/assets/images/water-mug-svgrepo-com.png"),
    },
    {
      type: 2,
      Name: 'Garrafa Pequena',
      value: 500,
      image: require("@/assets/images/water-bottle-svgrepo-com.png"),
    },
    {
      type: 3,
      Name: 'Garrafa Média',
      value: 750,
      image: require("@/assets/images/water-bottle-water-svgrepo-com.png"),
    },
    {
      type: 4,
      Name: 'Garrafa Grande',
      value: 1000,
      image: require("@/assets/images/water-plastic-svgrepo-com.png"),
    },
    {
      type: 5,
      Name: 'Garrafão',
      value: 1250,
      image: require("@/assets/images/kisspng-sports-energy-drinks-computer-icons-water-bottle-drink-water-5ac9d91b0c6a23.5181442315231777550509.png"),
    },
  ];

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const showDeleteModal = ( id: number) => {
    setSelectedId(id);
    setDeleteModalVisible(true);
  }

  const hideDeleteModal = () => {
    setSelectedId(null)
    setDeleteModalVisible(false);
  }

  const handleDelete = async() => {
    if(selectedId !== null){
      await api.delete(`/HydrationTrackerHistories/${selectedId}`)
    }
    setRefresh(!refresh)
    hideDeleteModal();
  };

  interface HydrationRegister {
    id: number;
    mlConsumed: number;
    type: number;
    createdAt: Date;
  }

  useEffect(() => {
    const loadSelections = async () => {
      try {
        const savedValue = await AsyncStorage.getItem("selectedValue");
        const savedType = await AsyncStorage.getItem("selectedType");
        const savedImage = await AsyncStorage.getItem("selectedImage");

        if (savedValue) setSelectedValue(JSON.parse(savedValue));
        if (savedType) setSelectedType(JSON.parse(savedType));
        if (savedImage) setSelectedImage(JSON.parse(savedImage));
      } catch {}
    };

    loadSelections();

    api
      .get(`/HydrationTrackers/${hydrationId}`)
      .then((response) => {
        setHistories(response.data.history);
        handleSum(response.data.history);
        setTarget(response.data.mlTarget);
      })
      .catch((error) => {
      });

    if (target > 0 && sumMl > 0) {
      const percentDrinking = (sumMl * 100) / target;
      if(sumMl > target){
        setProgress(100)
      }
      else{
        setProgress(percentDrinking);
      }
    }
  }, [target, sumMl, refresh]);

  const handleSelection = async (option: (typeof buttonOptions)[0]) => {
    setSelectedValue(option.value);
    setSelectedType(option.type);
    setSelectedImage(option.image);

    try {
      await AsyncStorage.setItem("selectedValue", option.value.toString());
      await AsyncStorage.setItem("selectedType", option.type.toString());
      await AsyncStorage.setItem("selectedImage", JSON.stringify(option.image));
    } catch {}

    hideModal();
  };

  const handleDrink = async () => {
    const newRegister = {
      hydrationTrackerId: hydrationId,
      mlConsumed: selectedValue,
      type: selectedType,
      timeConsumed: new Date(),
      createdAt: new Date(),
    };

    const response = await api.post("/HydrationTrackerHistories", newRegister);

    histories.push(response.data);
    setRefresh(!refresh);
  };

  const handleSum = async (historyList: any) => {
    const sumMlConsumed = historyList.reduce(
      (sum: number, history: any) => sum + Number(history.mlConsumed),
      0
    );
    setSumMl(sumMlConsumed);
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Header />

        <Portal>
          <Modal
            visible={deleteModalVisible}
            onDismiss={hideDeleteModal}
            contentContainerStyle={styles.modalContainer}
          >
            <View style={styles.modalContent}>
              <Feather name="trash-2" size={50} color="#FF4444" />
              <Text style={styles.modalTitle}>Confirmação de Exclusão</Text>
              <Text style={styles.modalText}>
                Tem certeza que deseja excluir este registro? Esta ação não pode ser desfeita.
              </Text>

              <View style={styles.buttonGroup}>
                <TouchableOpacity onPress={hideDeleteModal} style={styles.cancelButton}>
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
                  <Text style={styles.deleteButtonText}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </Portal>

        <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            style={styles.modalContainer}
          >
            <View style={styles.modalTitle}>
              <Text style={styles.modalTitleText}>Opções</Text>
              <Separetor />
            </View>

            <View style={styles.enumSelect}>
              {buttonOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelection(option)}
                  style={styles.buttonSelectBottle}
                >
                  <Image source={option.image} style={styles.drink} />
                  <Text style={styles.mlInfo}>({option.value}ml)</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Modal>
        </Portal>

        <LinearGradient
          colors={["rgba(109,109,255,100)", "rgba(48,51,66,100)"]}
          style={styles.aquaTrack}
          end={{ x: -0.5, y: 0.2 }}
        >
          <View style={styles.headerCard}>
            <Text style={styles.titleAquaCard}>AquaTrack</Text>
            <Link href={"hydration/settings"} asChild>
              <TouchableOpacity style={styles.buttonSettings}>
                {/* <Feather
                  name="settings"
                  size={30}
                  color={"white"}
                  style={styles.button}
                /> */}
              </TouchableOpacity>
            </Link>
          </View>

          <View style={styles.semiCircleContainer}>
            <SemiCircleProgress
              progress={progress}
              radius={150}
              strokeWidth={8}
              backgroundColor="#C0C0C0"
              progressColor="white"
            />
          </View>

          <Image
            source={require("@/assets/images/Drop.G03.watermarked.2k-transformed.png")}
            style={styles.logo}
          />

          <View style={styles.mlConsumedPercent}>
            <Text style={styles.mlConsumedInformation}>{sumMl}</Text>
            <Text style={styles.mlTarget}>/{target}</Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.drinkingButton}
              onPress={handleDrink}
            >
              <Text style={styles.textDrinkingButton}>
                Beber ({selectedValue} ml)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonSelectMl} onPress={showModal}>
              <Image source={selectedImage} style={styles.drink} />
              <Feather
                name="refresh-ccw"
                size={15}
                style={styles.changeMlLogo}
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.history}>
          <Text style={styles.titleHistoryCard}>Histórico</Text>
          <Separetor />
          <FlatList
            data={histories}
            renderItem={({ item }) => {
              const correspondingOption = buttonOptions.find(
                (option) => option.type === item.type
              );

              return (
                <View>
                  <View style={styles.historiesContainer}>
                    <View style={styles.registerDrink}>
                      <View style={styles.leftInfo}>
                        <Image
                          source={correspondingOption?.image}
                          style={styles.drink}
                        />

                        <View style={styles.infoDrink}>
                          <Text>{correspondingOption?.Name}</Text>

                          <Text>
                            {new Date(item.createdAt + "Z").toLocaleString("pt-BR", {
                              timeZone: "America/Sao_Paulo",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.mlTrack}>
                        <TouchableOpacity onPress={() => showDeleteModal(item.id)}>
                          <Feather name="trash-2" size={20} color="#FF4444" />
                        </TouchableOpacity>
                        <Text style={styles.mlConsumed}>
                          {item.mlConsumed} ml
                        </Text>
                      </View>
                    </View>

                    <Separetor />
                  </View>
                </View>
              );
            }}
            extraData={histories}
          />
        </View>

        <Footer />
      </View>
    </PaperProvider>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  aquaTrack: {
    flex: 4,
    margin: height * 0.02,
    borderRadius: 10,
  },
  history: {
    backgroundColor: "white",
    flex: 3,
    marginHorizontal: width * 0.04,
    marginBottom: height * 0.03,
    borderRadius: 10,
    elevation: 2,
  },
  titleAquaCard: {
    color: "white",
    fontWeight: "bold",
    paddingLeft: width * 0.04,
    paddingTop: height * 0.02,
    fontSize: width * 0.045,
    opacity: 0.8,
    width: "50%",
  },
  titleHistoryCard: {
    color: "#707070",
    fontWeight: "bold",
    paddingLeft: width * 0.04,
    paddingTop: height * 0.02,
    fontSize: width * 0.045,
    opacity: 0.8,
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
    marginLeft: "auto",
    marginRight: "auto",
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: height * 0.02,
    gap: width * 0.02,
    justifyContent: "center",
  },
  drinkingButton: {
    borderWidth: 1.5,
    width: width * 0.45,
    height: height * 0.06,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "white",
  },
  textDrinkingButton: {
    color: "white",
  },
  buttonSelectMl: {
    height: width * 0.13,
    width: width * 0.13,
    borderRadius: width * 0.08,
    borderWidth: 1.5,
    borderColor: "white",
    justifyContent: 'center',
    alignItems: 'center'
  },
  drink: {
    height: width * 0.1,
    width: width * 0.1,
  },
  changeMlLogo: {
    position: "absolute",
    backgroundColor: "white",
    borderRadius: width * 0.03,
    height: width * 0.05,
    width: width * 0.05,
    padding: 2.5,
    bottom: -8,
    right: -5,
  },
  semiCircleContainer: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    left: 0,
    right: 0,
    top: height * 0.05,
  },
  historiesContainer: {
    flex: 1,
  },
  registerDrink: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", 
    padding: 10,
  },
  leftInfo: {
    flexDirection: "row",
    width: "50%",
  },
  mlConsumed: {
    fontSize: 16,
    color: "#333",
    marginRight: 10, 
  },
  infoDrink: {
    flexDirection: "column",
    marginLeft: width * 0.04,
  },
  mlTrack: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "30%",
    paddingRight: 10
  },
  headerCard: {
    flexDirection: "row",
  },
  buttonSettings: {
    width: "50%",
  },
  button: {
    fontWeight: "bold",
    paddingRight: width * 0.04,
    paddingTop: height * 0.02,
    opacity: 0.8,
    textAlign: "right",
  },
  modalContainer: {
    backgroundColor: "white",
    padding: height * 0.03,
    marginHorizontal: width * 0.02,
    borderRadius: 10,
    height: "30%",
  },
  modalTitleText: {
    fontSize: width * 0.05,
    fontWeight: "bold",
    color: "#707070",
  },
  enumSelect: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: width * 0.01,
  },
  buttonSelectBottle: {
    height: width * 0.2,
    width: width * 0.2,
    borderRadius: width * 0.1,
    borderWidth: 2,
    borderColor: "#EAEAEA",
    alignItems: "center",
    justifyContent: "center",
    marginTop: height * 0.01,
  },
  mlInfo: {
    color: "#707070",
    fontSize: width * 0.03,
  },
  mlConsumedPercent: {
    alignItems: "center",
    marginTop: height * -0.04,
  },
  mlConsumedInformation: {
    color: "white",
    fontWeight: "bold",
    fontSize: width * 0.06,
  },
  mlTarget: {
    color: "white",
  },
  modalContent: {
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  modalText: {
    fontSize: 16,
    color: "#707070",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginRight: 5,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#000",
    fontSize: 16,
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#FF4444",
    padding: 10,
    borderRadius: 8,
    marginLeft: 5,
    alignItems: "center",
  },
  deleteButtonText: {
    color: "white",
    fontSize: 16,
  },
});

const separatorStyles: ViewStyle = {
  height: 1.5,
  width: "90%",
  backgroundColor: "#ddd",
  marginLeft: 15,
  marginTop: 5,
};

const Separetor = () => <View style={separatorStyles} />;
