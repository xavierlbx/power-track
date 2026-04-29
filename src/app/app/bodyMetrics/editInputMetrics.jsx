import React, { useContext, useEffect, useState } from 'react';
import { List, TextInput, Button } from 'react-native-paper';
import { View, StyleSheet, TouchableOpacity, Text, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { BodyMetricContext } from '../../contexts/bodyMetricContext';
import { api } from '../../services/api';
import { useRouter } from 'expo-router';
import convertTypeToName from '../../utils/convertTypeToName';

const textInputsMetrics = () => {
    const { bodyMetricData, addOrUpdateDetail } = useContext(BodyMetricContext);
    const [toraxValue, setToraxValue] = useState();
    const [rightBicepsValue, setRightBicepsValue] = useState();
    const [leftBicepsValue, setLeftBicepsValue] = useState();
    const [hipValue, setHipValue] = useState();
    const [rightThighValue, setRightThighValue] = useState();
    const [leftThighValue, setLeftThighValue] = useState();
    const [waistValue, setWaistValue] = useState();
    const [rightCalfValue, setRightCalfValue] = useState();
    const [leftCalfValue, setLeftCalfValue] = useState();
    const [chestSkinFoldValue, setChestSkinFoldValue] = useState();
    const [abdomenValue, setAbdomenValue] = useState();
    const [thingValue, setThingValue] = useState();
    const [tricepsValue, setTricepsValue] = useState();
    const [bicepsValue, setBicepsValue] = useState();
    const [subscapularValue, setSubscapularValue] = useState();
    const [suprailiacValue, setSuprailiacValue] = useState();
    const [midaxillaryValue, setMidaxillaryValue] = useState();

    const router = useRouter();

    useEffect(() => {
        const chestMetric = bodyMetricData.details.find((detail) => detail.type === 0);
        if (chestMetric) {
            setChestSkinFoldValue(chestMetric.value.toString());
        }
        const abdomenMetric = bodyMetricData.details.find((detail) => detail.type === 1);
        if (abdomenMetric) {
            setAbdomenValue(abdomenMetric.value.toString());
        }
        const thingMetric = bodyMetricData.details.find((detail) => detail.type === 2);
        if (thingMetric) {
            setThingValue(thingMetric.value.toString());
        }
        const tricepsMetric = bodyMetricData.details.find((detail) => detail.type === 3);
        if (tricepsMetric) {
            setTricepsValue(tricepsMetric.value.toString());
        }
        const bicepsMetric = bodyMetricData.details.find((detail) => detail.type === 4);
        if (bicepsMetric) {
            setBicepsValue(bicepsMetric.value.toString());
        }
        const subscapularMetric = bodyMetricData.details.find((detail) => detail.type === 5);
        if (subscapularMetric) {
            setSubscapularValue(subscapularMetric.value.toString());
        }
        const suprailiacMetric = bodyMetricData.details.find((detail) => detail.type === 6);
        if (suprailiacMetric) {
            setSuprailiacValue(suprailiacMetric.value.toString());
        }
        const midaxillaryMetric = bodyMetricData.details.find((detail) => detail.type === 7);
        if (midaxillaryMetric) {
            setMidaxillaryValue(midaxillaryMetric.value.toString());
        }
        const toraxMetric = bodyMetricData.details.find((detail) => detail.type === 8);
        if (toraxMetric) {
            setToraxValue(toraxMetric.value.toString());
        }
        const WaistMetric = bodyMetricData.details.find((detail) => detail.type === 9);
        if (WaistMetric) {
            setWaistValue(WaistMetric.value.toString());
        }
        const hipMetric = bodyMetricData.details.find((detail) => detail.type === 10);
        if (hipMetric) {
            setHipValue(hipMetric.value.toString());
        }
        const rightBicepsMetric = bodyMetricData.details.find((detail) => detail.type === 11);
        if (rightBicepsMetric) {
            setRightBicepsValue(rightBicepsMetric.value.toString());
        }
        const leftBicepsMetric = bodyMetricData.details.find((detail) => detail.type === 12);
        if (leftBicepsMetric) {
            setLeftBicepsValue(leftBicepsMetric.value.toString());
        }
        const RightThighMetric = bodyMetricData.details.find((detail) => detail.type === 13);
        if (RightThighMetric) {
            setRightThighValue(RightThighMetric.value.toString());
        }
        const LeftThighMetric = bodyMetricData.details.find((detail) => detail.type === 14);
        if (LeftThighMetric) {
            setLeftThighValue(LeftThighMetric.value.toString());
        }
        const RightCalfMetric = bodyMetricData.details.find((detail) => detail.type === 15);
        if (RightCalfMetric) {
            setRightCalfValue(RightCalfMetric.value.toString());
        }
        const LefttCalfMetric = bodyMetricData.details.find((detail) => detail.type === 16);
        if (LefttCalfMetric) {
            setLeftCalfValue(LefttCalfMetric.value.toString());
        }
    }, [bodyMetricData.details]);

    const handleUpdate = async () => {
        await api.put(`/BodyMetrics/${bodyMetricData.id}`, bodyMetricData);
        router.push('/bodyMetrics/bodyMetricList');
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.body}

        >
            <ScrollView contentContainerStyle={{ flexGrow: 1}}>
                {/* Tipo de Medida Selecionada */}
                <Text style={styles.textSelecionado}>
                    Selecionado: {convertTypeToName(bodyMetricData.type)}
                </Text>

                {/* Container de todos os Itens */}
                {bodyMetricData.type == 0 ? (
                    /* Circunferência */
                    <View style={styles.containerInputs}>
                        {/* Itens separados */}
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Tórax:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={toraxValue}
                                onChangeText={(value) => addOrUpdateDetail(8, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Cintura:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={waistValue}
                                onChangeText={(value) => addOrUpdateDetail(9, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Quadril:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={hipValue}
                                onChangeText={(value) => addOrUpdateDetail(10, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Biceps D:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={rightBicepsValue}
                                onChangeText={(value) => addOrUpdateDetail(11, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Biceps E:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={leftBicepsValue}
                                onChangeText={(value) => addOrUpdateDetail(12, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Quadriceps D:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={rightThighValue}
                                onChangeText={(value) => addOrUpdateDetail(13, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Quadriceps E:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={leftThighValue}
                                onChangeText={(value) => addOrUpdateDetail(14, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Panturrilha D:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={rightCalfValue}
                                onChangeText={(value) => addOrUpdateDetail(15, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Panturrilha E:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={leftCalfValue}
                                onChangeText={(value) => addOrUpdateDetail(16, parseFloat(value))}
                            />
                        </View>
                    </View>
                ) : (
                    /* Dobra Cutânea */
                    <View style={styles.containerInputs}>
                        {/* Itens separados */}
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Peitoral:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={chestSkinFoldValue}
                                onChangeText={(value) => addOrUpdateDetail(0, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Biceps:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={bicepsValue}
                                onChangeText={(value) => addOrUpdateDetail(4, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Suprailíaca:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={suprailiacValue}
                                onChangeText={(value) => addOrUpdateDetail(6, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Abdominal:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={abdomenValue}
                                onChangeText={(value) => addOrUpdateDetail(1, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Coxa:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={thingValue}
                                onChangeText={(value) => addOrUpdateDetail(2, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Subescapular:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={subscapularValue}
                                onChangeText={(value) => addOrUpdateDetail(5, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Axilar Média:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={midaxillaryValue}
                                onChangeText={(value) => addOrUpdateDetail(7, parseFloat(value))}
                            />
                        </View>
                        <View style={styles.containerInputsIndividual}>
                            <Text style={styles.textForInput}>Triceps:</Text>
                            <TextInput
                                mode="outlined"
                                activeUnderlineColor="#6D6DFF"
                                textColor="#303342"
                                outlineColor={'#5533FF'}
                                keyboardType="numeric"
                                style={styles.textInput}
                                value={tricepsValue}
                                onChangeText={(value) => addOrUpdateDetail(3, parseFloat(value))}
                            />
                        </View>
                    </View>
                )}

                {/* Botão de Salvar */}
                <TouchableOpacity style={styles.buttonSave} onPress={handleUpdate}>
                    <Text style={styles.textSalvar}>Salvar</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    body: {
        flex: 1,
        backgroundColor: '#E2E2E2',
        alignItens: 'center',
        marginTop: 10,
    },

    textSelecionado: {
        marginTop: 70,
        marginVertical: 20,
        color: '#5533FF',
        fontSize: 18,
        alignSelf: 'center',
    },

    containerInputs: {
        flexDirection: 'column',
        marginHorizontal: 25,
    },

    containerInputsIndividual: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#32343A',
        paddingVertical: 11,
    },

    textForInput: {
        color: '#707070',
        fontSize: 18,
        marginLeft: 25,
        fontWeight: 'bold',
    },

    textInput: {
        height: 27,
        width: 121,
        marginRight: 35,
    },

    buttonSave: {
        marginTop: 25,
        alignSelf: 'center',
        height: 55,
        width: 300,
        borderRadius: 15,
        backgroundColor: '#1B54FE',
        alignItems: 'center',
        justifyContent: 'center',
    },

    textSalvar: {
        color: '#fff',
        fontSize: 18,
        paddingBottom: 3,
    },
});

export default textInputsMetrics;
