import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  TextInput,
  Modal,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { colors } from "../../constants/colors";
import { useFonts } from "expo-font";
import { AuthContext } from "../../contexts/authContext";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const { signIn, isLoadingUserStorageData } = useContext(AuthContext);

  const [fontsLoaded] = useFonts({
    "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
    "OpenSans-Regular": require("../../assets/fonts/OpenSans-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  async function handleSigin() {
    if (!email || !password) {
      setModalMessage("Todos os campos devem ser preenchidos.");
      setModalVisible(true);
      return;
    }
    try {
      await signIn(email, password);
      router.push("/dashboard");
    } catch (error) {
      setModalMessage("E-Mail ou Senha Inválidos");
      setModalVisible(true);
    }
  }

  if (isLoadingUserStorageData) {
    return (
      <View style={styles.loadingContainer}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Estamos preparando tudo para você...</Text>
            <Text style={{ color: '#404B52', marginBottom: 5}}>Por favor, aguarde um momento.</Text>
            <ActivityIndicator size="large" />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.returnArrow}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <Pressable style={styles.backButtonContainer} onPress={() => router.back()}>
          <Image
            source={require("../../assets/images/Back icon left.png")}
            style={styles.backButton}
          />
        </Pressable>

        <View style={styles.container}>
          <Image
            source={require("../../assets/images/dummy.png")}
            style={styles.image}
          />
        </View>

        <Text style={styles.loginLabel}>Login</Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={"#404B52"}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor={"#404B52"}
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleSigin}>
          <Text style={styles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/login/forgetpassword")}
          style={styles.forgotPasswordContainer}
        >
          <Text style={styles.forgotPasswordText}>Esqueceu a Senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/register")}
          style={styles.registerContainer}
        >
          <Text style={styles.registerText}>Cadastrar</Text>
        </TouchableOpacity>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Aviso</Text>
              <Text style={styles.modalText}>{modalMessage}</Text>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  returnArrow: {
    flex: 1,
    backgroundColor: "#E2E2E2",
  },
  scrollViewContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonContainer: {
    position: 'absolute',
    top: hp('4%'), // Ajuste para a altura desejada
    left: wp('4%'), // Alinhamento à esquerda
    zIndex: 1,
  },
  backButton: {
    width: 13, // Tamanho original do botão
    height: 23, // Tamanho original do botão
    tintColor: "#1D3BBF",
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp('5%'), // Ajuste para acomodar o botão de voltar
  },
  loginLabel: {
    fontFamily: "Poppins-SemiBold",
    fontSize: wp('6%'),
    color: "#0A0615",
    textAlign: "center",
    marginBottom: hp('2%'),
  },
  image: {
    width: wp('50%'),
    height: hp('25%'),
    marginLeft: wp('5%'),
  },
  form: {
    alignItems: "center",
  },
  input: {
    height: hp('6%'),
    width: wp('80%'),
    backgroundColor: "#F8FAFC",
    borderRadius: 4,
    marginBottom: hp('3%'),
    paddingLeft: wp('4%'),
    fontFamily: "OpenSans-Regular",
  },
  loginButton: {
    width: wp('80%'),
    height: hp('7%'),
    backgroundColor: "#F54242",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: hp('2%'),
  },
  loginButtonText: {
    color: "white",
    fontSize: wp('4%'),
    fontFamily: "Poppins-Medium",
  },
  forgotPasswordContainer: {
    width: wp('30%'),
    height: hp('3%'),
    alignSelf: "center",
    marginBottom: hp('1%'),
  },
  forgotPasswordText: {
    color: "#404B52",
    fontSize: wp('3%'),
    fontFamily: "Poppins-Medium",
    textAlign: "center",
  },
  registerContainer: {
    width: "100%",
    height: hp('3%'),
    alignSelf: "center",
    marginBottom: hp('3%'),
  },
  registerText: {
    color: "#2952E2",
    fontSize: wp('3%'),
    fontFamily: "Poppins-Medium",
    textAlign: "center",
    textDecorationLine: "underline",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 15,
    width: "80%",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalTitle: {
    fontSize: wp('6%'),
    fontFamily: "Poppins-SemiBold",
    marginBottom: 15,
    color: "#0A0615",
  },
  modalText: {
    fontSize: wp('4%'),
    fontFamily: "Poppins-Medium",
    textAlign: "center",
    marginBottom: 20,
    color: "#404B52",
  },
  modalButton: {
    backgroundColor: "#F54242",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  modalButtonText: {
    color: "white",
    fontSize: wp('4%'),
    fontFamily: "Poppins-Medium",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});