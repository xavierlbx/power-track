import React from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, Image, ViewBase } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';

// Importando ícones locais
const trashCanIcon = require('../../assets/images/trashCan2.png');
const editIcon = require('../../assets/images/editdata-icon2.png');

// Componente que exibe uma lista de planos de treino
// Recebe uma lista de planos e funções para edição e exclusão como props
const TrainingPlanList = ({ plans, onEdit, onDelete, onPress }) => {
  return (
    <FlatList
      data={plans} // Dados a serem renderizados, lista de planos de treino
      keyExtractor={(item) => item.id.toString()} // Chave única para cada item baseado em sua ID
      renderItem={({ item }) => ( // Função para renderizar cada item da lista
          <TouchableOpacity onPress={() => onPress(item.id)}>
            <View style={styles.trainingPlan}>
              {/* Aplica um gradiente de cor de fundo no item */}
              <LinearGradient
                colors={["#303342", "#F54242"]} // Cores do gradiente
                style={styles.gradient}
                start={{ x: 0.3, y: 0 }} // Ponto inicial do gradiente
                end={{ x: 1, y: 0 }} // Ponto final do gradiente
              >
                {/* Nome do plano de treino */}
                <Text style={styles.planText} numberOfLines={1}>{item.name}</Text>
                <View style={styles.iconContainer}>
                  {/* Botão de edição com ícone */}
                  <TouchableOpacity onPress={() => onEdit(item.id)}>
                    <Image source={editIcon} style={styles.editIcon} />
                  </TouchableOpacity>
                  {/* Botão de exclusão com ícone */}
                  <TouchableOpacity onPress={() => onDelete(item.id)}>
                    <Image source={trashCanIcon} style={styles.icon} />
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          </TouchableOpacity>
      )}
    />
  );
};

// Estilos para o componente usando StyleSheet
const styles = StyleSheet.create({
  trainingPlan: {
    marginVertical: 10, 
    marginHorizontal: 16, 
    borderRadius: 10, 
    overflow: 'hidden', 
  },
  gradient: {
    width: '100%', 
    height: 60, 
    justifyContent: 'space-between', 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
  },
  planText: {
    color: 'white', 
    fontSize: 16,
    fontWeight: 'bold', 
    flex: 1, 
  },
  iconContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
  },
  editIcon: {
    width: 30, 
    height: 30, 
    marginLeft: 16, 
    shadowColor: 'rgba(0, 0, 0, 0.5)', 
    shadowOffset: { width: 2, height: 2 }, 
    shadowOpacity: 1, 
    shadowRadius: 3, 
    elevation: 6, 
  },
  icon: {
    width: 31, 
    height: 31, 
    marginLeft: 16, 
    shadowColor: 'rgba(0, 0, 0, 0.5)', 
    shadowOffset: { width: 2, height: 2 }, 
    shadowOpacity: 1, 
    shadowRadius: 3, 
    elevation: 6, 
  },
});

export default TrainingPlanList;