import * as SplashScreen from "expo-splash-screen";
import { Alert, Button, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { FontAwesome6 } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from "expo-image";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function index() {

    const [getImage, setImage] = useState(null);

    const [loaded, error] = useFonts(
        {
            "RobotoSlab-Regular": require("../assets/fonts/RobotoSlab-Regular.ttf"),
            "Teko-Regular": require("../assets/fonts/Teko-Regular.ttf"),
        }
    );

    const logoPath = require("../assets/images/logo.png");

    const [getMobile, setMobile] = useState("");
    const [getPassword, setPassword] = useState("");
    const [getName, setName] = useState("");

    useEffect(

        () => {

            async function checkUserInAsyncStorage() {

                try {

                    let userJson = await AsyncStorage.getItem("user");
                    if (userJson != null) {
                        router.replace("/home");
                    }

                } catch (e) {
                    console.log(e);
                }
            }

            checkUserInAsyncStorage();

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


        <LinearGradient colors={["#83a4d4", "#b6fbff"]} style={stylesheet.view1}  >

            <StatusBar hidden={true} />

            <ScrollView>

                <View style={stylesheet.view2} >

                    <Image source={logoPath} style={stylesheet.logo} contentFit={"contain"} />

                    <Text style={stylesheet.text1}>SignIn</Text>

                    <Text style={stylesheet.text2}>Hello! Welcome to Smart Chat Let's Start the Conversation</Text>

                    <View style={stylesheet.avatar1} >
                        <Text style={stylesheet.text5}>{getName}</Text>
                    </View>

                    <Text style={stylesheet.text3}>Mobile</Text>
                    <TextInput style={stylesheet.input1} inputMode={"tel"} maxLength={10} onChangeText={
                        (text) => {
                            setMobile(text);

                        }
                    } onEndEditing={
                        async () => {
                            if (getMobile.length == 10) {

                                let response = await fetch(process.env.EXPO_PUBLIC_URL+"/SmartChat/GetLetters?mobile=" + getMobile);

                                if (response.ok) {
                                    let json = await response.json();
                                    setName(json.letters);
                                }

                            }
                        }
                    } />


                    <Text style={stylesheet.text3}>Password</Text>
                    <TextInput style={stylesheet.input1} secureTextEntry={true} inputMode={"text"} maxLength={20} onChangeText={
                        (text) => {
                            setPassword(text);
                        }
                    } />

                    <Pressable style={stylesheet.pressable1} onPress={
                        async () => {
                            // Alert.alert("Message", "Sign Up");

                            let formData = new FormData();
                            formData.append("mobile", getMobile);
                            formData.append("password", getPassword);




                            let response = await fetch(
                                process.env.EXPO_PUBLIC_URL+"/SmartChat/SignIn",
                                {
                                    method: "POST",
                                    body: JSON.stringify(
                                        {
                                            mobile: getMobile,
                                            password: getPassword,
                                        }

                                    ),
                                    headers: {
                                        "Content-Type": "application/json"
                                    }

                                }
                            );

                            if (response.ok) {
                                let json = await response.json();

                                if (json.success) {
                                    //user sign in success
                                    let user = json.user;


                                    try {

                                        await AsyncStorage.setItem("user", JSON.stringify(user));
                                        router.replace("/home");

                                    } catch (e) {
                                        Alert.alert("Error", "Unable to process your request")
                                    }

                                } else {
                                    //problem occured
                                    Alert.alert("Error", json.message);
                                }


                            }
                        }
                    }>
                        <FontAwesome6 name={"right-to-bracket"} color={"white"} size={20} />
                        <Text style={stylesheet.text4}>Sign In</Text>
                    </Pressable>

                    <Pressable style={stylesheet.pressable2} onPress={
                        () => {
                            router.replace("/signup");
                        }
                    }>
                        <Text style={stylesheet.text3}>New User? Create Account</Text>
                    </Pressable>

                </View>

            </ScrollView>

        </LinearGradient>


    );

}


const stylesheet = StyleSheet.create(
    {
        view1: {
            flex: 1,
            justifyContent: "center",
        },

        logo: {
            width: 80,
            height: 80,
            alignSelf: "center",
            marginTop: 10,
        },

        text1: {
            fontSize: 40,
            color: "blue",
            fontFamily: "Teko-Regular"
        },

        text2: {
            fontSize: 18,
            color: "black",
            fontFamily: "RobotoSlab-Regular",
            marginBottom: 10,
        },

        text3: {
            fontSize: 18,
            fontWeight: "bold",
            color: "black",
        },

        text4: {
            fontSize: 18,
            fontWeight: "bold",
            color: "white",
        },

        input1: {
            width: "100%",
            height: 50,
            borderStyle: "solid",
            borderWidth: 1,
            borderRadius: 15,
            paddingStart: 10,
            fontSize: 18,
            borderColor: "#2b2f5c",

        },

        pressable1: {
            height: 50,
            backgroundColor: "#2b2f5c",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 10,
            marginTop: 10,
            flexDirection: "row",
            columnGap: 10,
        },

        pressable2: {
            height: 50,
            backgroundColor: "#b4b4cc",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 10,
            marginTop: 10,
        },

        avatar1: {
            width: 100,
            height: 100,
            borderRadius: 48,
            backgroundColor: "white",
            justifyContent: "center",
            alignSelf: "center",
        },

        view2: {
            flex: 1,
            paddingHorizontal: 15,
            rowGap: 10,
            paddingVertical: 20,
        },

        text5: {
            fontSize: 40,
            alignSelf: "center",
            color: "#b4b4cc",
            fontFamily: "Teko-Regular",

        },

    }
);