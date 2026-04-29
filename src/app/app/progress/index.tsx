import React, { useState, useLayoutEffect, useEffect } from "react";
import { View, StyleSheet, Text, TextInput, TouchableOpacity, FlatList, TouchableHighlight, Modal, Pressable, Dimensions, Image, ActivityIndicator } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { useNavigation } from '@react-navigation/native';
import { api } from "../../services/api"; 
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { colors } from '@/constants/colors';
import Calendar from "../../components/calendar";

// Importando ícones locais
const feelingBad = require('../../assets/images/feelingBad.png');
const feelingRegular = require('../../assets/images/feelingRegular.png');
const feelingHappinnes = require('../../assets/images/feelingHappinnes.png');
const feelingExtremeHappy = require('../../assets/images/feelingExtremeHappy.png');

export default function Progress() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activityName, setActivityName] = useState('');
  const [activityId, setActivityId] = useState('');
  const [activityType, setActivityType] = useState('');
  const [showCalendar, setShowCalendar] = useState({ start: false, end: false });
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [sortOrder, setSortOrder] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await api.get('/activities');
        setActivities(response.data);
      } catch (error) {
        console.error('Error fetching activities:', error);
      }
    };
    fetchActivities();
  }, []);

  const formatDateForAPI = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return "Selecionar";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const handleDayPress = (day) => {
    if (showCalendar.start) {
      setStartDate(day.dateString);
    } else if (showCalendar.end) {
      setEndDate(day.dateString);
    }
    setShowCalendar({ start: false, end: false });
  };

  const handleActivityInputChange = (text) => {
    if (!startDate || !endDate) {
      setModalVisible(true);
      return;
    }
    setActivityName(text);
    if (text) {
      const filtered = activities.filter(activity =>
        activity.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredActivities(filtered);
    } else {
      setFilteredActivities([]);
    }
  };

  const handleActivitySelect = (activity) => {
    setActivityName(activity.name);
    setActivityId(activity.id);
    setActivityType(activity.type);
    setFilteredActivities([]);
  };

  useEffect(() => {
    const fetchData = async () => {
      if (startDate && endDate && activityName && activityId) {
        setLoading(true);
        try {
          const formattedStartDate = formatDateForAPI(startDate);
          const formattedEndDate = formatDateForAPI(endDate);
  
          const response = await api.get(`/Progresses/period/${activityId}`, {
            params: {
              dataInicial: formattedStartDate,
              dataFinal: formattedEndDate,
            },
          });
  
          const processedData = response.data.map(entry => ({
            dataProgresso: entry.createdAt,
            repProgresso: entry.reps,
            serieProgresso: entry.series,
            pesoProgresso: entry.weight,
            tempoProgresso: entry.time,
            velocidadeProgresso: entry.speed,
            distanciaProgresso: entry.distance > 100 ? entry.distance / 1000 : entry.distance,
            sentimentoProgresso: entry.feeling,
          }));
          setProgressData(processedData);
        } catch (error) {
          console.error('Error fetching progress data:', error);
          if (error.response) {
            console.error('Error response data:', error.response.data);
            console.error('Error response status:', error.response.status);
          } else if (error.request) {
            console.error('No response received:', error.request);
          } else {
            console.error('Error in setup:', error.message);
          }
        } finally {
          setLoading(false);
        }
      }
    };
    fetchData();
  }, [startDate, endDate, activityName, activityId]);

  const toggleSortOrder = () => {
    setSortOrder(!sortOrder);
  };

  const sortedProgressData = [...progressData].sort((a, b) => {
    const dateA = new Date(a.dataProgresso);
    const dateB = new Date(b.dataProgresso);
    return sortOrder ? dateA - dateB : dateB - dateA;
  });

  const calculateAverages = (data, numPoints) => {
    const step = Math.ceil(data.length / numPoints);
    const averages = [];
    for (let i = 0; i < numPoints; i++) {
      const start = i * step;
      const end = Math.min((i + 1) * step, data.length);
      const subset = data.slice(start, end);
      if (subset.length > 0) {
        const average = subset.reduce((acc, val) => acc + val, 0) / subset.length;
        averages.push(average);
      }
    }
    return averages;
  };

  const getVerticalData = () => {
    const values = progressData.map(item => activityType === 0 ? item.pesoProgresso : item.distanciaProgresso);
    return calculateAverages(values, Math.min(5, values.length));
  };

  const getHorizontalDates = () => {
    const dates = progressData.map(item => new Date(item.dataProgresso).getDate().toString());
    return calculateAverages(dates.map(date => parseInt(date, 10)), Math.min(5, dates.length)).map(day => day.toFixed(0));
  };

  const getFeelingImage = (feeling) => {
    switch (feeling) {
      case 0:
        return feelingBad;
      case 1:
        return feelingRegular;
      case 2:
        return feelingHappinnes;
      case 3:
        return feelingExtremeHappy;
      default:
        return null;
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const initialDate = showCalendar.start ? startDate : showCalendar.end ? endDate : today;

  const chartWidth = Math.max(Dimensions.get('window').width * 0.8, 300);
  const chartHeight = 220;

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.content}>
        <FlatList
          data={[{ key: 'main' }]}
          renderItem={() => (
            <>
              <View style={styles.datePickerContainer}>
                <TouchableOpacity
                  style={[styles.dateButton, showCalendar.start ? styles.activeButton : styles.shadowEffect]}
                  onPress={() => {
                    setShowCalendar({ start: !showCalendar.start, end: false });
                  }}
                >
                  <Text style={styles.label}>Data Inicial</Text>
                  <Text style={styles.dateText}>{formatDisplayDate(startDate)}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.dateButton, showCalendar.end ? styles.activeButton : styles.shadowEffect]}
                  onPress={() => {
                    setShowCalendar({ start: false, end: !showCalendar.end });
                  }}
                >
                  <Text style={styles.label}>Data Final</Text>
                  <Text style={styles.dateText}>{formatDisplayDate(endDate)}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.activityInputContainer}>
                <TextInput
                  style={[styles.activityInput, styles.shadowEffect]}
                  placeholder="Nome da Atividade"
                  placeholderTextColor="#878787"
                  value={activityName}
                  onChangeText={handleActivityInputChange}
                  onFocus={() => {
                    if (activityName) {
                      setActivityName('');
                    }
                    if (!startDate || !endDate) {
                      setModalVisible(true);
                    }
                  }}
                />
                {filteredActivities.length > 0 && (
                  <FlatList
                    style={styles.suggestionList}
                    data={filteredActivities}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                      <TouchableHighlight
                        underlayColor="#ddd"
                        onPress={() => handleActivitySelect(item)}
                      >
                        <View style={styles.suggestionItem}>
                          <Text>{item.name}</Text>
                        </View>
                      </TouchableHighlight>
                    )}
                  />
                )}
              </View>

              {progressData.length > 0 && (
                <>
                  <View style={[styles.chartContainer, { marginTop: 20 }]}>
                    <Text style={styles.activityName}>{activityName}</Text>
                    <Text style={styles.activityDetail}>{activityType === 0 ? 'Peso' : 'Distância'}</Text>
                    <LineChart
                      data={{
                        labels: getHorizontalDates(),
                        datasets: [
                          {
                            data: getVerticalData(),
                            color: () => `#407BF1`, 
                            strokeWidth: 4,
                          }
                        ]
                      }}
                      yAxisSuffix={activityType === 0 ? ' Kg' : ' Km'}
                      fromZero
                      width={chartWidth}
                      height={chartHeight}
                      chartConfig={{
                        backgroundColor: "#303342",
                        backgroundGradientFrom: "#303342",
                        backgroundGradientTo: "#303342",
                        decimalPlaces: 1,
                        color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                        labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                        style: {
                          borderRadius: 16,
                          overflow: 'hidden',
                        },
                        propsForDots: {
                          r: "0",
                          strokeWidth: "2",
                          stroke: "#ffa726"
                        }
                      }}
                      bezier={true}
                      withInnerLines={false}
                      style={[styles.chartStyle, { overflow: 'hidden' }]}
                    />
                    <View style={{ alignItems: 'center', marginTop: 5 }}>
                      <Text style={styles.xAxisLabel}>Dia do mês</Text>
                    </View>
                  </View>

                  <View style={styles.releaseContainer}>
                    <View style={styles.releaseHeader}>
                      <Text style={styles.releaseHeaderText}>Dia</Text>
                      <Text style={styles.releaseHeaderText}>Atividade</Text>
                      <TouchableOpacity onPress={toggleSortOrder}>
                        <Text style={styles.sortButton}>⇅</Text>
                      </TouchableOpacity>
                    </View>
                    {sortedProgressData.map((item, index) => (
                      <View key={index} style={styles.releaseItem}>
                        <View style={styles.dateContainer}>
                          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={{ flex: 1 }}>
                              <Text style={styles.dateTextGrid}>
                                {new Date(item.dataProgresso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                              </Text>
                              <Text style={styles.dateTextGrid}>
                                {new Date(item.dataProgresso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                              </Text>
                            </View>
                            <Image source={getFeelingImage(item.sentimentoProgresso)} style={styles.feelingImage} />
                          </View>
                        </View>
                        <View style={[styles.activityContainer, { backgroundColor: index % 2 === 0 ? '#407BF1' : '#DAE2C7' }]}>
                          <View style={styles.activityRow}>
                            {activityType === 0 ? (
                              <>
                                <Text style={[styles.activityText, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  {item.serieProgresso}
                                </Text>
                                <Text style={[styles.activityText, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  {item.repProgresso}
                                </Text>
                                <Text style={[styles.activityText, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  {item.pesoProgresso}
                                </Text>
                              </>
                            ) : (
                              <>
                                <Text style={[styles.activityText, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  {item.velocidadeProgresso}
                                </Text>
                                <Text style={[styles.activityText, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  {item.distanciaProgresso}
                                </Text>
                                <Text style={[styles.activityText, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  {item.tempoProgresso}
                                </Text>
                              </>
                            )}
                          </View>
                          <View style={styles.activityRow}>
                            {activityType === 0 ? (
                              <>
                                <Text style={[styles.activityLabel, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  Séries
                                </Text>
                                <Text style={[styles.activityLabel, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  Repetições
                                </Text>
                                <Text style={[styles.activityLabel, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  Carga
                                </Text>
                              </>
                            ) : (
                              <>
                                <Text style={[styles.activityLabel, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  Velocidade
                                </Text>
                                <Text style={[styles.activityLabel, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  Distância
                                </Text>
                                <Text style={[styles.activityLabel, { color: index % 2 === 0 ? '#FFFFFF' : '#000000', textAlign: 'center', flex: 1 }]}>
                                  Tempo
                                </Text>
                              </>
                            )}
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </>
              )}
            </>
          )}
          keyExtractor={item => item.key}
        />

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalText}>Por favor, selecione as datas de início e fim antes de escolher uma atividade.</Text>
              <Pressable
                style={styles.okButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.okButtonText}>OK</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        {/* Modal para o calendário */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={showCalendar.start || showCalendar.end}
          onRequestClose={() => {
            setShowCalendar({ start: false, end: false });
          }}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.calendarModalContent}>
              <Calendar
                current={initialDate}
                markedDates={{
                  [initialDate]: { selected: true, selectedColor: '#303342' }
                }}
                onDayPress={handleDayPress}
                minDate={showCalendar.end ? startDate : undefined}
                maxDate={showCalendar.start ? (endDate || today) : today}
              />
            </View>
          </View>
        </Modal>

        {/* Modal de Carregamento */}
        {loading && (
          <Modal
            animationType="none"
            transparent={true}
            visible={loading}
            onRequestClose={() => {}}
          >
            <View style={styles.loadingOverlay}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Carregando progresso...</Text>
                <ActivityIndicator size="large" />
            </View>
            </View>
          </Modal>
        )}
      </View>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    padding: 16,
    marginTop: 10,
    alignItems: 'center',
    position: 'relative',
  },
  datePickerContainer: {
    flexDirection: 'row',
    justifyContent: 'center', 
    width: '100%', 
    marginBottom: 20,
  },
  dateButton: {
    backgroundColor: '#303342',
    borderRadius: 10,
    padding: 5,
    width: '40%', 
    alignItems: 'center',
    marginHorizontal: 11,
  },
  activeButton: {
    backgroundColor: '#797E9A',
    borderRadius: 10,
    padding: 5,
    width: '40%',
    alignItems: 'center',
    marginHorizontal: 11,
  },
  shadowEffect: {
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  label: {
    fontSize: 12,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  dateText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  dateTextGrid: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  activityInputContainer: {
    width: '90%', 
    position: 'relative',
    marginBottom: 10,
    alignSelf: 'center', 
  },
  activityInput: {
    width: '100%',
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    paddingHorizontal: 10,
    textAlign: 'center',
    fontSize: 15,
    color: '#878787',
  },
  suggestionList: {
    marginTop: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
    width: '100%',
    maxHeight: 150,
  },
  suggestionItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  chartContainer: {
    width: '90%', 
    backgroundColor: '#303342',
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
    overflow: 'hidden',
    position: 'relative',
    alignSelf: 'center', // Centralizar
  },
  activityName: {
    fontSize: 22.67,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  activityDetail: {
    fontSize: 9.82,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  chartStyle: {
    marginVertical: 8,
    borderRadius: 16,
  },
  xAxisLabel: {
    fontSize: 9.82,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  releaseContainer: {
    width: '90%',
    backgroundColor: '#303342',
    borderRadius: 20,
    padding: 10,
    marginTop: 20,
    alignSelf: 'center',
  },
  releaseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    paddingBottom: 5,
  },
  releaseHeaderText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  sortButton: {
    fontSize: 28,
    color: '#FFFFFF',
  },
  releaseItem: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  dateContainer: {
    width: 90,
    justifyContent: 'center',
  },
  activityContainer: {
    flex: 1,
    borderRadius: 10,
    padding: 10,
    marginLeft: 5,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  activityText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  activityLabel: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  feelingImage: {
    width: 30,
    height: 30,
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-start", // Alinhar no topo
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: 340,
    padding: 30,
    backgroundColor: "#fff",
    borderRadius: 15,
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  calendarModalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginTop: 0, 
  },
  modalText: {
    marginBottom: 30,
    fontSize: 18,
    textAlign: "center",
  },
  okButton: {
    backgroundColor: "#FF4444",
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 30,
    elevation: 5,
  },
  okButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 18,
    color: '#FFFFFF',
  },
});