import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Text
} from "react-native";
import { BodyMetricContext } from "../../contexts/bodyMetricContext";
import ModalDinamico  from '../../components/modalBodyMetric/modalBodyMetric'
import convertTypeToName from '../../utils/convertTypeToName';

export default function backSkinFoldWomanBody() {
  const bodyMetricContext = useContext(BodyMetricContext);
  const { bodyMetricData, addOrUpdateDetail } = bodyMetricContext;

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<number | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  const imageWidth = screenWidth;
  const imageHeight = screenHeight * 0.8;

  const handleButtonPress = (type: number, locationName: string) => {
    setSelectedType(type);
    setSelectedLocation(locationName);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <View style={{ height: 80 }}></View>
      <Text style={styles.textSelecionado}>Selecionado: {convertTypeToName(bodyMetricData.type)}</Text>
      <ImageBackground
        source={require("@/assets/images/Female_Base_Body_Gray_Standing.H09.watermarked.2k-transformed.png")}
        style={[styles.image, { width: imageWidth, height: imageHeight }]}
      >
        {/* Botão Subescapular */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.27, left: imageWidth * 0.52 }]}
          onPress={() => handleButtonPress(5, "Subscapular")}
        ></TouchableOpacity>

        {/* Botão Triceps */}
        <TouchableOpacity
          style={[
            styles.button,
            { top: imageHeight * 0.29, left: imageWidth * 0.345 },
          ]}
          onPress={() => handleButtonPress(3, "Triceps")}
        ></TouchableOpacity>

        {/* Botão Axiliar média */}
        <TouchableOpacity
          style={[
            styles.button,
            { top: imageHeight * 0.32, left: imageWidth * 0.55 },
          ]}
          onPress={() => handleButtonPress(7, "Áxilar Média")}
        ></TouchableOpacity>
      </ImageBackground>

      <ModalDinamico
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        type={selectedType || 0}
        locationName={selectedLocation}
        onSubmit={addOrUpdateDetail}
        existingDetails={bodyMetricData.details}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: "#F54242",
    position: "absolute",
  },
  textSelecionado: {
    color: '#5533FF',
    fontSize: 18,
    alignSelf: 'center',
    marginBottom: -20,
    marginTop: -30
},
});
