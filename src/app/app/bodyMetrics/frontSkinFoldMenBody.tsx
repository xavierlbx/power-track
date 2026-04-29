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

export default function frontSkinFoldMenBody() {
  const bodyMetricContext = useContext(BodyMetricContext)
  const {bodyMetricData, addOrUpdateDetail} = bodyMetricContext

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
        source={require("@/assets/images/Male_Base_Body_Gray_Standing.H01.watermarked.2k-transformed.png")}
        style={[styles.image, { width: imageWidth, height: imageHeight }]}
      >
        {/* Botão Peito */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.27, left: imageWidth * 0.6 }]}
          onPress={() => handleButtonPress(0, "Peito")}
        ></TouchableOpacity>

        {/* Botão biceps */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.32, left: imageWidth * 0.3 }]}
          onPress={() => handleButtonPress(4, "Biceps")}
        ></TouchableOpacity>

        {/* Botão SupraIliaca */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.4, left: imageWidth * 0.59 }]}
          onPress={() => handleButtonPress(6, "Suprailiaca")}
        ></TouchableOpacity>

        {/* Botão quadriceps direito */}
        <TouchableOpacity
          style={[
            styles.button,
            { top: imageHeight * 0.54, left: imageWidth * 0.56 },
          ]}
          onPress={() => handleButtonPress(2, "Coxa")}
        ></TouchableOpacity>

        {/* Botão Abdomen */}
        <TouchableOpacity
          style={[
            styles.button,
            { top: imageHeight * 0.41, left: imageWidth * 0.43 },
          ]}
          onPress={() => handleButtonPress(1, "Abdomen")}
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
