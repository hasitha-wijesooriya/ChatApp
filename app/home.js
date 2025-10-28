import { LinearGradient } from "expo-linear-gradient";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { FontAwesome6 } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FlashList } from "@shopify/flash-list";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import { router } from "expo-router";

export default function Home() {

    const [getChatArray, setChatArray] = useState([]);

    const [loaded, error] = useFonts(
        {
            "RobotoSlab-Regular": require("../assets/fonts/RobotoSlab-Regular.ttf"),
            "Teko-Regular": require("../assets/fonts/Teko-Regular.ttf"),
        }
    );


    useEffect(
        () => {
            async function fetchData() {

                let userJson = await AsyncStorage.getItem("user");
                let user = JSON.parse(userJson);

                let response = await fetch(process.env.EXPO_PUBLIC_URL+"/SmartChat/LoadHomeData?id=" + user.id);

                if (response.ok) {
                    let json = await response.json();
                    if (json.success) {
                        let chatArray = json.jsonChatArray;
                       // console.log(chatArray);
                        setChatArray(chatArray);

                    }
                }

            }

            fetchData();
        }, []
    );

    useEffect(
        () => {
            if (loaded || error) {
                SplashScreen.hideAsync();
            }
        }, [loaded, error]
    );

    if (!loaded && !error) {
        return null;
    }


    return (

        <LinearGradient colors={["#83a4d4", "#b6fbff"]} start={{ x: 0.5, y: 0 }} style={stylesheet.view1}>
            <StatusBar hidden={true} />

            <FlashList
                data={getChatArray}
                renderItem={
                    ({ item }) =>

                            <Pressable style={stylesheet.view5} onPress={
                                () =>{
                                    //Alert.alert("View Chat","User:"+item.other_user_id);
                                    router.push({
                                        pathname:"/chat",
                                        params:item
                                    });
                                }
                            }>

                            <View style={item.other_user_status == 1 ? stylesheet.view6_2 : stylesheet.view6_1}>

                                {
                                    item.avatar_image_found ?
                                        <Image
                                            source={process.env.EXPO_PUBLIC_URL+"/SmartChat/AvatarImages/" + item.other_user_mobile + ".png"}
                                            contentFit="contain"
                                            style={stylesheet.image1}
                                        />
                                        :
                                        <Text style={stylesheet.text5}>{item.other_user_avatar_letters}</Text>
                                }


                            </View>

                            <View>
                                <Text style={stylesheet.text1}>{item.other_user_name}</Text>
                                <Text style={stylesheet.text4} numberOfLines={1}>{item.message}</Text>

                                <View style={stylesheet.view7}>
                                    <Text style={stylesheet.text3}>{item.dateTime}</Text>
                                    <FontAwesome6 name={"check"} color={item.chat_status_id == 1 ? "green" : "white"} size={20} />
                                </View>

                            </View>

                            </Pressable>

                       


                }
                estimatedItemSize={200}
            />





        </LinearGradient>

    );

}



const stylesheet = StyleSheet.create(
    {

        view1: {
            flex: 1,
            paddingHorizontal: 20,
            paddingVertical: 35,
        },



        text1: {
            fontFamily: "Teko-Regular",
            fontSize: 22,
        },

        text2: {
            fontFamily: "RobotoSlab-Regular",
            fontSize: 16,
        },
        text3: {
            fontFamily: "RobotoSlab-Regular",
            fontSize: 14,
            alignSelf: "flex-end",
            paddingStart: 58,
        },

        text4: {
            fontFamily: "RobotoSlab-Regular",
            fontSize: 16,
            // height:20,
            // overflow:"hidden",
        },

        text5: {
            fontFamily: "Teko-Regular",
            fontSize: 24,
        },

        view5: {
            flexDirection: "row",
            marginVertical: 8,
            columnGap: 10,
        },

        view6_1: {
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "white",
            borderStyle: "dashed",
            borderWidth: 4,
            borderColor: "red",
            justifyContent: "center",
            alignItems: "center"
        },

        view6_2: {
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "white",
            borderStyle: "dashed",
            borderWidth: 4,
            borderColor: "green",
            justifyContent: "center",
            alignItems: "center"
        },

        scroll1: {
            //marginTop: 10,
        },

        view7: {
            flexDirection: "row",
            columnGap: 8,
            alignSelf: "flex-end",
            alignItems: "center",
        },

        image1: {
            width: 70,
            height: 70,
            borderRadius: 35,
            backgroundColor: "white",
            justifyContent: "center",
            alignSelf: "center",
        }

    }
);