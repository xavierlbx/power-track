import {
  StyleSheet,
  Text,
  View,
  Switch,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { colors } from "@/constants/colors";

export default function Index() {
  const [isEnabledAlert, setIsEnabledAlert] = useState(false);
  const toggleAlertSwitch = () =>
    setIsEnabledAlert((previousState) => !previousState);

  const [isEnabledAutoCalc, setIsEnabledAutoCalc] = useState(true);
  const toggleAutoCalcSwitch = () =>
    setIsEnabledAutoCalc((previousState) => !previousState);

  const [selectedInterval, setSelectedInterval] = useState<string>("");

  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");

  const handleIntervalChange = (itemValue: string) => {
    setSelectedInterval(itemValue);
  };

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.title}>
        <ScrollView>
          <Text style={styles.titleText}>Configuração de Hidratação</Text>
          <Separator />

          <View style={styles.toggleAutoCalc}>
            <Switch
              trackColor={{ false: "#767577", true: "#F54242" }}
              thumbColor={"white"}
              ios_backgroundColor="white"
              onValueChange={toggleAutoCalcSwitch}
              value={isEnabledAutoCalc}
            />
            <Text style={styles.autoCalc}>
              Calcular Automaticamente meta de Hidratação
            </Text>
          </View>

          {!isEnabledAutoCalc && (
            <View>
              <TextInput
                style={styles.input}
                placeholder="Registrar Meta em mL de Hidratação"
                keyboardType="numeric"
              />
            </View>
          )}

          <View style={styles.remember}>
            <Text style={styles.titleText}>Lembrete de Hidratação</Text>

            <View style={styles.switch}>
              <Switch
                trackColor={{ false: "#767577", true: "#F54242" }}
                thumbColor={"white"}
                ios_backgroundColor="white"
                onValueChange={toggleAlertSwitch}
                value={isEnabledAlert}
              />
            </View>
          </View>

          {isEnabledAlert && (
            <View>
              <Picker
                style={styles.input}
                selectedValue={selectedInterval}
                onValueChange={handleIntervalChange}
                placeholder="Intervalo de Notificações"
              >
                <Picker.Item
                  label="Intervalo de Notificações"
                  value=""
                  enabled={false}
                />
                <Picker.Item label="30 min" value="30min" />
                <Picker.Item label="1:00 hr" value="1hr" />
                <Picker.Item label="1:30 hr" value="1:30hr" />
                <Picker.Item label="2:00 hr" value="2hr" />
              </Picker>

              <TextInput
                style={styles.input}
                placeholder="Início das Notificações"
                keyboardType="numeric"
                value={startTime}
              />

              <TextInput
                style={styles.input}
                placeholder="Fim das Notificações"
                keyboardType="numeric"
                value={endTime}
              />
            </View>
          )}
        </ScrollView>
      </View>

      <View style={styles.containerButton}>
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.textButton}>Salvar</Text>
        </TouchableOpacity>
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
  title: {
    flex: 1,
  },
  titleText: {
    fontSize: 22,
    color: colors.hotBar,
    fontWeight: "bold",
    marginLeft: 25,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  switch: {
    marginLeft: 10,
    marginTop: 12,
  },
  remember: {
    flexDirection: "row",
  },
  autoCalc: {
    width: "70%",
    fontSize: 18,
  },
  toggleAutoCalc: {
    flexDirection: "row",
    marginLeft: 15,
    gap: 20,
  },
  input: {
    height: 50,
    margin: 25,
    padding: 10,
    backgroundColor: "#F8FAFC",
    borderRadius: 4,
    fontSize: 15,
  },
  containerButton: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 50,
  },
  saveButton: {
    backgroundColor: "#1B54FE",
    width: "60%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },
  textButton: {
    color: "white",
    fontSize: 18,
    fontWeight: '600'
  },
});

const separatorStyles: ViewStyle = {
  height: 1.1,
  width: "80%",
  backgroundColor: "#303342",
  marginLeft: 25,
  marginTop: 5,
  marginBottom: 20,
};

const Separator = () => <View style={separatorStyles} />;
