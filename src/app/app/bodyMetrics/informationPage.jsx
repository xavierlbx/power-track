import React, { useContext, useEffect, useState } from 'react';
import { List, TextInput, Button } from 'react-native-paper';
import { View, StyleSheet, TouchableOpacity, Text, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { BodyMetricContext } from '../../contexts/bodyMetricContext';
import convertTypeToName from '../../utils/convertTypeToName';

const informationPage = () => {
    const { bodyMetricData, setBodyMetricData } = useContext(BodyMetricContext);
    const [expanded, setExpanded] = useState(false);

    const continueMsg =
        bodyMetricData.type !== 3 &&
        bodyMetricData.type !== undefined &&
        bodyMetricData.age > 0 &&
        bodyMetricData.height > 0 &&
        bodyMetricData.weight > 0;

    return (
        <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.body}
        keyboardVerticalOffset={100}>
            <ScrollView>
            <List.Section style={styles.listItens}>
                <List.Accordion
                    style={styles.principalAccordion}
                    titleStyle={styles.TitleAccordion}
                    title={convertTypeToName(bodyMetricData.type)}
                    expanded={expanded}
                    onPress={() => setExpanded(!expanded)}
                >
                    <View style={styles.itemListContainer}>
                        <TouchableOpacity
                            onPress={() => {
                                setBodyMetricData((prevData) => ({
                                    ...prevData,
                                    type: 0, // Atualiza no contexto
                                }));
                                setExpanded(false);
                            }}
                        >
                            <List.Item style={styles.itemList} title="Circunferência" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                setBodyMetricData((prevData) => ({
                                    ...prevData,
                                    type: 1, // Atualiza no contexto
                                }));
                                setExpanded(false); // Fecha o Accordion
                            }}
                        >
                            <List.Item style={styles.itemList} title="Dobra Cutanêa" />
                        </TouchableOpacity>
                    </View>
                </List.Accordion>
            </List.Section>

            <View style={styles.containerInputs}>
            <TextInput
                underlineColor={'#E2E2E2'}
                textColor={'#303342'}
                style={styles.textInputs}
                label="Idade"
                value={bodyMetricData.age?.toString() || ""}
                keyboardType="numeric"
                onChangeText={(value) => {
                    setBodyMetricData((prevData) => ({
                        ...prevData,
                        age: value ? parseInt(value) : '',
                    }));
                }}
            />
                <TextInput
                    underlineColor={'#E2E2E2'}
                    textColor={'#303342'}
                    style={styles.textInputs}
                    label="Altura"
                    value={bodyMetricData.height?.toString() || ""}
                    keyboardType="numeric"
                    onChangeText={(value) =>
                        setBodyMetricData((prevData) => ({ 
                            ...prevData,
                            height: value ? parseInt(value) : '',
                        }))
                    }
                />
                <TextInput
                    underlineColor={'#E2E2E2'}
                    textColor={'#303342'}
                    style={styles.textInputs}
                    label="Peso Kg"
                    value={bodyMetricData.weight?.toString() || ""}
                    keyboardType="numeric"
                    onChangeText={(value) =>
                        setBodyMetricData((prevData) => ({ 
                            ...prevData, 
                            weight: value ? parseInt(value) : '',
                        }))
                    }
                />
            </View>

            {!continueMsg ? (
                <Text style={styles.disableContinue}>
                    Preencha todos os dados para continuar...
                </Text>
            ) : (
                <Text style={styles.enableContinue}>Prossiga para a próxima página ---{'>'}</Text>
            )}
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    body: {
        marginTop: 70,
        flex: 1,
        backgroundColor: '#E2E2E2',
        alignItens: 'center',
    },

    listItens: {
        marginHorizontal: 65,
        borderRadius: 20,
        marginBottom: 40,
    },

    principalAccordion: {
        paddingVertical: 0,
        backgroundColor: '#F5F4FB',
    },

    itemListContainer: {},

    itemList: {
        backgroundColor: '#fff',
    },

    TitleAccordion: {
        color: '#1B54FE',
        fontSize: 16,
        fontWeight: '700',
    },

    //Inputs

    containerInputs: {
        marginHorizontal: 40,
        justifyContent: 'center',
        gap: 35,
        marginBottom: 50,
    },

    textInputs: {
        backgroundColor: '#fff',
    },

    disableContinue: {
        color: 'red',
        fontSize: 13,
        fontWeight: 'bold',
        alignSelf: 'center',
    },

    enableContinue: {
        color: 'green',
        fontSize: 14,
        fontWeight: 'bold',
        alignSelf: 'center',
    },

    buttonStyle: {
        justifyContent: 'center',
        alignContent: 'center',
        height: 60,
        backgroundColor: '#F54242',
        borderRadius: 15,
        marginHorizontal: 40,
    },

    buttonLabel: {
        fontSize: 18,
    },
});

export default informationPage;
