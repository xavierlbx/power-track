import React, { useContext, useState, useEffect, useMemo } from 'react';
import {
    SafeAreaView,
    Image,
    StyleSheet,
    FlatList,
    View,
    Text,
    StatusBar,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { useLocalSearchParams } from "expo-router";
import { api } from "../../services/api";
import EditInformationPage from './editInformationPage';
import EditInputMetrics from './editInputMetrics';
import FrontInchMenBody from './frontInchMenBody';
import BackInchMenBody from './backInchMenBody';
import FrontSkinFoldMenBody from './frontSkinFoldMenBody';
import BackSkinFoldMenBody from './backSkinFoldMenBody';
import FrontInchWomanBody from './frontInchWomanBody';
import BacktInchWomanBody from './backtInchWomanBody';
import FrontSkinFoldWomanBody from './frontSkinFoldWomanBody';
import BackSkinFoldWomanBody from './backSkinFoldWomanBody';
import { Header } from '../../components/header';
import { Footer } from '../../components/footer';
import { colors } from '../../constants/colors';
import { BodyMetricContext } from '../../contexts/bodyMetricContext';
import { storageUserGet } from '../../storage/storageUser';

const { width, height } = Dimensions.get('window');

const COLORS = { primary: '#282534', white: '#fff' };

const slides = [
    {
        id: '1',
        customComponent: <EditInformationPage />,
    },
    {
        id: '2',
        customComponent: <FrontInchMenBody />,
    },
    {
        id: '3',
        customComponent: <BackInchMenBody />,
    },
    {
        id: '4',
        customComponent: <FrontSkinFoldMenBody />,
    },
    {
        id: '5',
        customComponent: <BackSkinFoldMenBody />,
    },
    {
        id: '6',
        customComponent: <FrontInchWomanBody />,
    },
    {
        id: '7',
        customComponent: <BacktInchWomanBody />,
    },
    {
        id: '8',
        customComponent: <FrontSkinFoldWomanBody />,
    },
    {
        id: '9',
        customComponent: <BackSkinFoldWomanBody />,
    },
    {
        id: '10',
        customComponent: <EditInputMetrics />,
    },
];

const Slide = ({ item }) => {
    if (item.customComponent) {
        return <View style={[styles.slideContainer]}>{item.customComponent}</View>;
    }
};

const OnboardingScreen = () => {
    const { bodyMetricId } = useLocalSearchParams()
    const { bodyMetricData, addOrUpdateDetail, setBodyMetricData } = useContext(BodyMetricContext);
    const [userGender, setUserGender] = useState(null);
    const [enableScroll, setEnableScroll] = useState(false);

    useEffect(() => {
        async function loadUser() {
            const user = await storageUserGet();
            if (user) {
                setUserGender(user.gender);
            }
        }

        loadUser();
    }, []);

    useEffect(() =>{
        async function loadBodyMetricData(){
            const response = await api.get(`/BodyMetrics/${bodyMetricId}`)
            const data = response.data

            setBodyMetricData((prevData) => ({
                ...prevData,
                id: data.id,
                age: data.age,
                height: data.height,
                weight: data.weight,
                type: data.type,
                details: data.details
            }))            
        }
        loadBodyMetricData()
    }, [ bodyMetricId ])

    const filteredSlides = useMemo(() => {
        if (bodyMetricData.type === 0) {
            return slides.filter((_, index) => {
                if (userGender === 0) return [0, 1, 2, 9].includes(index);
                if (userGender === 1) return [0, 5, 6, 9].includes(index);
            });
        } else {
            return slides.filter((_, index) => {
                if (userGender === 0) return [0, 3, 4, 9].includes(index);
                if (userGender === 1) return [0, 7, 8, 9].includes(index);
            });
        }
    }, [userGender, bodyMetricData.type]);

    function isValidData(bodyMData) {
        return (
            bodyMData.type !== 3 &&
            bodyMData.type !== undefined &&
            bodyMData.age > 0 &&
            bodyMData.height > 0 &&
            bodyMData.weight > 0
        );
    }
    
    useEffect(() => {
        setEnableScroll(isValidData(bodyMetricData));
    }, [bodyMetricData]);

    useEffect(() => {
    }, [enableScroll]);

    const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
    const ref = React.useRef();

    const updateCurrentSlideIndex = (e) => {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(contentOffsetX / width);
        setCurrentSlideIndex(currentIndex);
    };

    const FooterSlide = ({ currentSlideIndex, filteredSlides }) => {
        return (
            <View
                style={{
                    height: 30,
                    paddingHorizontal: 5,
                    backgroundColor: colors.background,
                }}
            >
                {/* Indicator container */}
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                    }}
                >
                    {/* Render indicator */}
                    {filteredSlides.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.indicator,
                                currentSlideIndex == index && {
                                    backgroundColor: colors.backgroundLogin,
                                    width: 10,
                                    height: 10,
                                    borderRadius: 10,
                                },
                            ]}
                        />
                    ))}
                </View>
            </View>
        );
    };

    return (
        <View style={{ backgroundColor: colors.background, flex: 1 }}>
            <Header />
            <StatusBar backgroundColor={COLORS.primary} />
            <FlatList
                ref={ref}
                onMomentumScrollEnd={updateCurrentSlideIndex}
                contentContainerStyle={{ alignItems: 'center' }}
                showsHorizontalScrollIndicator={false}
                horizontal
                data={filteredSlides}
                pagingEnabled
                renderItem={({ item }) => (
                    <Slide item={item} currentSlideIndex={currentSlideIndex} />
                )}
                scrollEnabled={enableScroll}
            />
            <FooterSlide currentSlideIndex={currentSlideIndex} filteredSlides={filteredSlides} />
            <Footer />
        </View>
    );
};

const styles = StyleSheet.create({
    slideContainer: {
        width,
        height,
        justifyContent: 'center',
    },
    textSelecionado: {
        marginTop: 50,
        color: '#5533FF',
        fontSize: 18,
        alignSelf: 'center',
    },
    subtitle: {
        color: COLORS.white,
        fontSize: 13,
        marginTop: 10,
        maxWidth: '70%',
        textAlign: 'center',
        lineHeight: 23,
    },
    title: {
        color: COLORS.white,
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center',
    },
    image: {
        height: '100%',
        width: '100%',
        resizeMode: 'cover',
    },
    indicator: {
        height: 10,
        width: 10,
        backgroundColor: '#A4A2AA',
        marginHorizontal: 3,
        borderRadius: 10,
    },
});
export default OnboardingScreen;