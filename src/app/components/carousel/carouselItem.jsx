import React, { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Quicksand_600SemiBold, Quicksand_700Bold } from '@expo-google-fonts/quicksand';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    Image,
    useWindowDimensions,
    Dimensions,
    Linking,
    Alert,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    useAnimatedScrollHandler,
    interpolate,
} from 'react-native-reanimated';

import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { RFValue } from 'react-native-responsive-fontsize';
import { TouchableOpacity } from 'react-native';

export function CarouselItem({ data, onFocusChange }) {
    const [newData] = useState([
        { key: 'spacer-left' },
        ...data.activities,
        { key: 'spacer-right' },
    ]);
    const [focusedIndex, setFocusedIndex] = useState(0);

    const [fontsLoaded] = useFonts({
        Quicksand_700Bold,
    });

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    useEffect(() => {
        // Chama sempre que o focusedItem é atualizado
        if (onFocusChange) {
            onFocusChange(focusedIndex);
        }
    }, [focusedIndex]);

    const { width } = useWindowDimensions();
    const SIZE = 270;
    const SPACER = (width - SIZE) / 2;
    const x = useSharedValue(0);
    const onScroll = useAnimatedScrollHandler((event) => {
        x.value = event.contentOffset.x;
    });

    const onMomentumScrollEnd = (event) => {
        //Identifica a posição para enviar interpolar
        const index = Math.round(event.nativeEvent.contentOffset.x / SIZE);
        setFocusedIndex(index);
    };
    // {
    //     newData.map((item, index) => {
    //         if (item.activity) {
    //             console.log('map', item.activity.link);
    //         } else {
    //             console.log('item sem activity');
    //         }
    //         console.log('index', index);
    //     });
    // }

    return (
        <Animated.ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            bounces={false}
            scrollEventThrottle={16}
            snapToInterval={SIZE}
            decelerationRate="fast"
            onScroll={onScroll}
            onMomentumScrollEnd={onMomentumScrollEnd}
            style={{ height: 'auto' }}
        >
            {newData.map((item, index) => {
                const activity = item.activity || item;
                /* Animando rolamento Carousel */
                const style = useAnimatedStyle(() => {
                    const scale = interpolate(
                        x.value,
                        [(index - 2) * SIZE, (index - 1) * SIZE, index * SIZE],
                        [0.8, 1, 0.8]
                    );

                    const opacity = interpolate(
                        x.value,
                        [(index - 2) * SIZE, (index - 1) * SIZE, index * SIZE],
                        [0.7, 1, 0.7] // Ajusta a opacidade
                    );

                    return {
                        transform: [{ scale }],
                        opacity,
                    };
                });

                if (!activity.name) {
                    return <View style={{ width: SPACER }} key={index} />;
                }

                return (
                    <View style={{ width: SIZE }} key={index}>
                        <Animated.View style={[styles.imageContainer, style]}>
                            <LinearGradient
                                colors={['#2F59ED', '#485ECC']}
                                style={styles.background}
                                start={{
                                    x: 0,
                                    y: 0.5,
                                }}
                                end={{
                                    x: 0.5,
                                    y: 0,
                                }}
                            >
                                {/* Iniciando o conteúdo */}
                                <View style={styles.content}>
                                    {/* Parte Superior */}
                                    <View style={styles.itemTop}>
                                        <View style={styles.textContainer}>
                                            <Text
                                                style={[
                                                    styles.colorFont,
                                                    styles.cardTitle,
                                                    {
                                                        /* Alterando a fonte com relação ao tamanho do Texto */
                                                        fontSize:
                                                            activity.name.length > 13 ? 18 : 22,
                                                    },
                                                ]}
                                                numberOfLines={2}
                                            >
                                                {activity.name}
                                            </Text>
                                        </View>

                                        {activity.type == 0 ? (
                                            <Image
                                                source={require('../../assets/images/Dumbbell.png')}
                                                style={{
                                                    width: 42,
                                                    height: 42,
                                                    transform: [{ rotate: '-20deg' }],

                                                    marginBottom: 10,
                                                }}
                                            ></Image>
                                        ) : (
                                            <Image
                                                source={require('../../assets/images/Treadmill.png')}
                                                style={{
                                                    width: 38,
                                                    height: 38,
                                                    marginBottom: 10,
                                                }}
                                            ></Image>
                                        )}
                                    </View>

                                    {/* Imagem */}
                                    <View style={styles.itemMidTop}>
                                        <View style={styles.midImage}>
                                            {activity.media ? (
                                                <Image source={{ uri: `data:image/png;base64,${activity.media}` }} style={styles.image} />
                                            ) : (
                                                <Image
                                                    source={require('../../assets/images/Image.png')}
                                                ></Image>
                                            )}
                                        </View>
                                    </View>

                                    {/* Container de informações - Inputs */}
                                    <View style={styles.itemMid}>
                                        {activity.type == 0 ? (
                                            <>
                                                <View style={styles.itemMidRow}>
                                                    <Text style={styles.textMid}>
                                                        Séries: {item.series}
                                                    </Text>
                                                    <Text style={styles.textMid}>
                                                        Repetições: {item.reps}
                                                    </Text>
                                                </View>
                                                <Text style={[styles.textMid]}>
                                                    Carga: {item.weight}Kg
                                                </Text>
                                            </>
                                        ) : (
                                            <>
                                                <View style={styles.itemMidRow}>
                                                    <Text style={styles.textMid}>
                                                        Velocidade: {item.speed}
                                                    </Text>
                                                    <Text style={styles.textMid}>
                                                        Distância: {item.distance / 1000}km
                                                    </Text>
                                                </View>
                                                <Text style={styles.textMid}>
                                                    Tempo: {item.time} min
                                                </Text>
                                            </>
                                        )}
                                    </View>
                                    <View style={styles.linkContainer}>
                                        <TouchableOpacity
                                            onPress={() => {
                                                const link = item.activity.link;
                                                if (link) {
                                                    Linking.openURL(link).catch((err) =>
                                                        Alert.alert(
                                                            'Link inválido!',
                                                            'O link fornecido não pode ser acessado.',
                                                            [
                                                                {
                                                                    text: 'OK',
                                                                    onPress: () =>
                                                                        console.log('OK Pressed'),
                                                                },
                                                            ]
                                                        )
                                                    );
                                                } else {
                                                    console.error('Erro ao abrir o link:', err);
                                                }
                                            }}
                                        >
                                            <Text style={styles.textMid}>
                                                Link:{' '}
                                                <Text style={styles.url}>
                                                    {item.activity.link?.length > 20
                                                        ? `${item.activity.link.substring(
                                                              0,
                                                              20
                                                          )}...`
                                                        : item.activity.link}
                                                </Text>
                                            </Text>
                                        </TouchableOpacity>
                                    </View>

                                    {/* Container de Observações */}
                                    <View style={styles.itemBottom}>
                                        <Text style={[styles.colorFont, styles.observationsTitle]}>
                                            Observação
                                        </Text>
                                        <View style={styles.bottomBorder}>
                                            <ScrollView>
                                                <Text
                                                    style={[
                                                        styles.colorFont,
                                                        styles.observationsContent,
                                                    ]}
                                                >
                                                    {activity.description}
                                                </Text>
                                            </ScrollView>
                                        </View>
                                    </View>
                                </View>
                            </LinearGradient>
                        </Animated.View>
                    </View>
                );
            })}
        </Animated.ScrollView>
    );
}

const windowHeight = Math.round(Dimensions.get('window').height);
const lightBlue = '#6D6DFF';

function heightContainer(windowHeight) {
    if (windowHeight <= 800) {
        return 360;
    } else {
        return 400;
    }
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },

    content: {
        flex: 1,
        paddingHorizontal: 20,
    },

    imageContainer: {
        minHeight: heightContainer(windowHeight),
        marginTop: 20,
        borderRadius: 10,
        overflow: 'hidden',
        elevation: 10,
    },

    /* -Title- */
    itemTop: {
        flex: 1.3,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 13,
        paddingBottom: 5,
    },

    textContainer: {
        flex: 1,
        flexDirection: 'column',
        marginRight: 10,
    },

    cardTitle: {
        marginBottom: 5,
        width: '100%',
        flexWrap: 'wrap',
    },

    /* -Imagem Container- */
    itemMidTop: {
        flex: 2.7,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },

    midImage: {
        borderWidth: 0.8,
        borderColor: lightBlue,
        aspectRatio: 4 / 3,
        width: '70%',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
    },

    midImageSize: {
        flex: 1,
        width: '100%',
    },

    image: {
        flex: 1,
        width: 300,
        height: 200,
        resizeMode: 'contain',
    },

    /* Inputs */

    itemMid: {
        marginTop: 20,
        flex: 1.3,
    },

    itemMidRow: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    textMid: {
        color: '#fff',
        fontFamily: 'Quicksand_700Bold',
        fontSize: 16.5,
    },

    linkContainer: {
        marginTop: 5,
    },

    url: {
        textDecorationLine: 'underline',
    },

    /* Observações */
    itemBottom: {
        flex: 2.5,
        marginTop: 10,
        marginBottom: 14,
    },

    bottomBorder: {
        flex: 1,
        borderWidth: 1,
        borderColor: lightBlue,
        borderRadius: 4,
        marginTop: 13,
    },

    observationsTitle: {
        position: 'absolute',
        top: 0,
        color: 'white',
        zIndex: 1,
    },

    observationsContent: {
        padding: 8,
        fontSize: RFValue(9),
        color: '#DEDEDE',
    },

    /* Cores */
    colorFont: {
        fontFamily: 'Quicksand_700Bold',
        color: 'white',
    },
});
