import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Calendar as RNCalendar, LocaleConfig } from 'react-native-calendars';

// Configuração do calendário para o idioma português.
// Define os nomes completos e abreviados dos meses e dias da semana.
LocaleConfig.locales['pt'] = {
  monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  monthNamesShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  dayNames: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
  dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  today: 'Hoje'
};
LocaleConfig.defaultLocale = 'pt';

// Interface que define as propriedades aceitas pelo componente Calendar.
interface CalendarProps {
  current: string; // Data a ser mostrada inicialmente no calendário.
  markedDates: { [key: string]: any }; // Datas a serem marcadas no calendário, geralmente para indicar seleção ou eventos.
  onDayPress: (day: any) => void; // Função de callback a ser chamada quando um dia é pressionado.
  minDate?: string; // Data mínima permitida para seleção.
  maxDate?: string; // Data máxima permitida para seleção.
}

// Componente de calendário personalizado.
const Calendar: React.FC<CalendarProps> = ({ current, markedDates, onDayPress, minDate, maxDate }) => {
  return (
    <View style={styles.calendarOverlay}>
      <RNCalendar
        current={current}
        markedDates={markedDates}
        onDayPress={onDayPress}
        minDate={minDate}
        maxDate={maxDate}
        hideExtraDays={true} // Esconde os dias que pertencem aos meses anteriores ou posteriores.
        theme={calendarTheme} // Aplicação de temas personalizados definidos abaixo.
      />
    </View>
  );
};

// Tema personalizado do calendário, definindo cores e estilos.
const calendarTheme = {
  calendarBackground: '#f0f0f0',
  textSectionTitleColor: '#303342',
  selectedDayBackgroundColor: '#303342',
  selectedDayTextColor: '#ffffff',
  todayTextColor: '#00adf5',
  dayTextColor: '#2d4150',
  textDisabledColor: '#e1e1e1',
  arrowColor: '#303342',
  monthTextColor: '#303342',
  indicatorColor: '#303342',
  textDayFontWeight: '300',
  textMonthFontWeight: 'bold',
  textDayHeaderFontWeight: '300',
  textDayFontSize: 16,
  textMonthFontSize: 16,
  textDayHeaderFontSize: 14, // Ajustado para garantir que abreviações como "Dom" sejam exibidas corretamente.
  borderColor: '#303342',
  separatorLineColor: '#d9e1e8',
  'stylesheet.day.basic': {
    base: {
      width: 38,
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  'stylesheet.calendar.header': {
    week: {
      marginVertical: 5,
      flexDirection: 'row',
      justifyContent: 'space-around',
      borderBottomWidth: 0.5,
      borderBottomColor: '#303342',
    }
  }
};

// Estilos para o componente de calendário, incluindo posicionamento e aparência.
const styles = StyleSheet.create({
  calendarOverlay: {
    position: 'absolute', // Permite que o calendário flutue sobre outros elementos.
    top: Dimensions.get('window').height * 0.15, // Posicionamento vertical.
    left: Dimensions.get('window').width * 0.03, // Margem à esquerda para centralização.
    right: Dimensions.get('window').width * 0.03, // Margem à direita para centralização.
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    borderColor: '#303342',
    borderWidth: 1,
    zIndex: 1000, // Garante que o calendário fique acima de outros elementos na hierarquia de camadas.
  },
});

export default Calendar;