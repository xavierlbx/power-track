import React, { useState, useEffect, useContext } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { colors } from "@/constants/colors";
import { Link, useRouter } from "expo-router";
import { api } from "../services/api";
import { PaperProvider } from "react-native-paper";
import { storageAuthTokenGet } from "../storage/storageAuthToken";
import { AuthContextProvider, AuthContext } from "../contexts/authContext";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const route = useRouter();

  useEffect(() =>{
    async function checkToken(){
      const { token } = await storageAuthTokenGet();

      if(token){
        setIsAuthenticated(true);
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`
        route.push('/dashboard')
      }
      else{
        setIsAuthenticated(true)
      }
    }

    checkToken()
  }, [])

  if(!isAuthenticated){
    return(
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.backgroundLogin} />
      </View>
    )
  }

  return (
      <PaperProvider>
        <View style={styles.container}>
          <Image
            source={require("@/assets/images/a96111e7-6135-482b-ab39-702be6b4b148.png")}
            style={styles.logo}
          />

          <Text style={styles.title}>PowerTrack</Text>
          <Text style={styles.subtitle}>O Poder em Suas Mãos</Text>

          <TouchableOpacity
            style={styles.buttonGradient}
            onPress={() => route.push("/login")}
          >
            <LinearGradient
              colors={[
                "rgba(192,69,81,100)",
                "rgba(187,69,84,90)",
                "rgba(182,70,86,81)",
                "rgba(172,70,91,62)",
                "rgba(172,70,91,49)",
                "rgba(172,70,91,27)",
                "rgba(172,70,91,0)",
              ]}
              style={styles.gradient}
              end={{ x: 1, y: 0 }}
              locations={[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1]}
            >
              <Text style={styles.textButton}>Entrar</Text>
            </LinearGradient>
          </TouchableOpacity>

          <Link href={"/register"} asChild>
            <TouchableOpacity style={styles.button}>
              <Text>Inscreva-se</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLogin,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 350,
    height: 350,
  },
  title: {
    color: "white",
    marginBottom: 20,
    fontSize: 45,
    fontWeight: "bold",
  },
  subtitle: {
    marginBottom: 80,
    color: "white",
  },
  button: {
    backgroundColor: "white",
    width: "60%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderRadius: 14,
  },
  buttonGradient: {
    height: 50,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderRadius: 14,
  },
  gradient: {
    height: 50,
    width: "60%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderRadius: 14,
  },
  textButton: {
    fontSize: 15,
    color: "white",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
