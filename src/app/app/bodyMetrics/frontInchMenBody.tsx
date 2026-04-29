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

export default function frontInchMenBody() {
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
          style={[styles.button, { top: imageHeight * 0.27 }]}
          onPress={() => handleButtonPress(8, "Tórax")}
        ></TouchableOpacity>

        {/* Botão biceps direito */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.32, left: imageWidth * 0.65 }]}
          onPress={() => handleButtonPress(11, "Biceps - Direito")}
        ></TouchableOpacity>

        {/* Botão biceps esquerdo */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.32, left: imageWidth * 0.3 }]}
          onPress={() => handleButtonPress(12, "Biceps - Esquerdo")}
        ></TouchableOpacity>

        {/* Botão Quadril */}
        <TouchableOpacity
          style={[styles.button, { top: imageHeight * 0.44 }]}
          onPress={() => handleButtonPress(10, "Quadril")}
        ></TouchableOpacity>

        {/* Botão quadriceps direito */}
        <TouchableOpacity
          style={[
            styles.button,
            { top: imageHeight * 0.54, left: imageWidth * 0.56 },
          ]}
          onPress={() => handleButtonPress(13, "Quadriceps - Direito")}
        ></TouchableOpacity>

        {/* Botão quadriceps esquerdo */}
        <TouchableOpacity
          style={[
            styles.button,
            { top: imageHeight * 0.54, left: imageWidth * 0.39 },
          ]}
          onPress={() => handleButtonPress(14, "Quadriceps - Esquerdo")}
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
