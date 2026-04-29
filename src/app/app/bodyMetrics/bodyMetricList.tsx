import React, { useState, useContext } from 'react';
import { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Image,
    ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Footer } from '../../components/footer';
import { Header } from '../../components/header';
import { colors } from '../../constants/colors';
import { api } from '../../services/api';
import { storageUserGet } from '../../storage/storageUser';
import { BodyMetricContext } from '../../contexts/bodyMetricContext';

interface Metric {
    id: number;
    createdAt: Date;
    weight: string;
    age: string;
    image: any;
}

export default function BodyMetricList() {
    const { bodyMetricData, addOrUpdateDetail, setBodyMetricData } = useContext(BodyMetricContext);

    function convertToData(dataValue) {
        //Espera receber uma string
        if (typeof dataValue !== 'string') {
            throw new Error('O valor fornecido não é uma string.');
        }

        // Cria um objeto
        const date = new Date(dataValue);

        // Verifica se a data é válida
        if (isNaN(date)) {
            throw new Error('O valor fornecido não é uma data válida.');
        }

        // Extrai o dia, mês e ano do valor
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Os meses começam do 0
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    }

    const [userGender, setUserGender] = useState(null);

    useEffect(() => {
        async function loadUser() {
            const user = await storageUserGet();
            if (user) {
                setUserGender(user.gender);
            }
            
        }

        loadUser();
    }, []);

    const [dataBodyMetrics, setDataBodyMetrics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/BodyMetrics');
                if (response.data) {
                    setDataBodyMetrics(response.data);
                    setLoading(false);
                }
            } catch (error) {
                console.error('Body Metrics: Erro ao buscar dados: ', error);
            }
        };
        fetchData();
    }, []);

    const handleSelectedMetric = async (bodyMetricId: number) =>{
        router.push(`/bodyMetrics/${bodyMetricId}`)
    }

    const handleCreateMetric = async () =>{
        setBodyMetricData((prevData) => ({
            ...prevData,
            id: 0,
            age: '',
            height: '',
            weight: '',
            details: []      
        }))
        router.push('/bodyMetrics')
    }

    const renderItem = ({ item }: { item: Metric }) => (
        <TouchableOpacity style={styles.itemContainer} onPress={() => handleSelectedMetric(item.id)}>
            <Image source={userGender === 0 ? require("@/assets/images/Male_Base_Body_Gray_Standing.H01.watermarked.2k-transformed.png") : require("@/assets/images/Female_Base_Body_Gray_Standing.H01.watermarked.2k-transformed.png")} style={styles.image} />
            <View style={styles.infoContainer}>
                <Text style={styles.label}>Criado em:</Text>
                <Text>{convertToData(item.createdAt)}</Text>
                <Text style={styles.label}>Peso:</Text>
                <Text>{item.weight} kg</Text>
                <Text style={styles.label}>Idade:</Text>
                <Text>{item.age} anos</Text>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, color: '#333', marginBottom: 5}}>Estamos preparando tudo para você...</Text>
                    <Text style={{ color: '#404B52', marginBottom: 5}}>Por favor, aguarde um momento.</Text>
                    <ActivityIndicator size="large" />
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Header />

            <View style={styles.page}>
                <FlatList
                    data={dataBodyMetrics}
                    renderItem={renderItem}
                    keyExtractor={(item) => `${item.id}`}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    style={styles.list}
                    contentContainerStyle={{ gap: 10 }}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleCreateMetric}
                >
                    <Text style={styles.text}>+</Text>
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
    page: {
        flex: 1,
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    list: {
        flexGrow: 0,
    },
    itemContainer: {
        width: '49%',
        flexDirection: 'row',
        backgroundColor: '#D0D0CC',
        borderRadius: 14,
        paddingLeft: 5,
        alignItems: 'center',
    },
    image: {
        height: 250,
        width: 75,
        marginRight: 10,
    },
    infoContainer: {
        flex: 1,
    },
    label: {
        fontWeight: 'bold',
    },
    button: {
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D0D0CC',
        borderRadius: 14,
        marginTop: 10,
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
});
