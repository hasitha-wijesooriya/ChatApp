import * as SplashScreen from "expo-splash-screen";
import { Alert, Button, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { FontAwesome6 } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from "expo-image";
import * as ImagePicker from 'expo-image-picker';
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function App() {

  const [getImage, setImage] = useState(null);

  const [loaded, error] = useFonts(
    {
      "RobotoSlab-Regular": require("../assets/fonts/RobotoSlab-Regular.ttf"),
      "Teko-Regular": require("../assets/fonts/Teko-Regular.ttf"),
    }
  );

  const logoPath = require("../assets/images/logo.png");

  const [getMobile, setMobile] = useState("");
  const [getFirstName, setFirstName] = useState("");
  const [getLastName, setLastName] = useState("");
  const [getPassword, setPassword] = useState("");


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

          <Text style={stylesheet.text1}>Create Account</Text>

          <Text style={stylesheet.text2}>Hello! Welcome to Smart Chat Let's Start the Conversation</Text>

          <Pressable style={stylesheet.avatar1} onPress={
            async () => {
              let result = await ImagePicker.launchImageLibraryAsync(
                {

                }
              );

              if (!result.canceled) {
                setImage(result.assets[0].uri);
              }

            }
          }>
            <Image source={getImage} style={stylesheet.avatar1} contentFit={"contain"} />
          </Pressable>

          <Text style={stylesheet.text3}>Mobile</Text>
          <TextInput style={stylesheet.input1} inputMode={"tel"} maxLength={10} onChangeText={
            (text) => {
              setMobile(text);
            }
          } />

          <Text style={stylesheet.text3}>First Name</Text>
          <TextInput style={stylesheet.input1} inputMode={"text"} onChangeText={
            (text) => {
              setFirstName(text);
            }
          } />

          <Text style={stylesheet.text3}>Last Name</Text>
          <TextInput style={stylesheet.input1} inputMode={"text"} onChangeText={
            (text) => {
              setLastName(text);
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
              formData.append("firstName", getFirstName);
              formData.append("lastName", getLastName);
              formData.append("password", getPassword);

              if (getImage != null) {

                formData.append("avatarImage",
                  {
                    name: "avater.png",
                    type: "image/png",
                    uri: getImage
                  }

                );
              }


              let response = await fetch(
                process.env.EXPO_PUBLIC_URL+"/SmartChat/SignUp",
                {
                  method: "POST",
                  body: formData

                }
              );

              if (response.ok) {
                let json = await response.json();

                if (json.success) {
                  router.replace("/");

                } else {
                  Alert.alert("Error", json.message);
                }


              }
            }
          }>
            <FontAwesome6 name={"right-to-bracket"} color={"white"} size={20} />
            <Text style={stylesheet.text4}>Sign Up</Text>
          </Pressable>

          <Pressable style={stylesheet.pressable2} onPress={
            () => {
              router.replace("/");
            }
          }>
            <Text style={stylesheet.text3}>Already Registered? Go to Sign In</Text>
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
    }

  }
);