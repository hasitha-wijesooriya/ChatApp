import { View, Text, StyleSheet, TextInput, Pressable, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import { FontAwesome } from "@expo/vector-icons";
import { FontAwesome6 } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { FlashList } from "@shopify/flash-list";
import { useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Chat() {

  //getr parameters
  const item = useLocalSearchParams();


  //store chat array
  const [getChatArray, setChatArray] = useState([]);

  const [getChatText, setChatText] = useState("");

  //fetch chat array from server
  useEffect(
    () => {
      async function fetchChatArray() {

        let userJson = await AsyncStorage.getItem("user");
        let user = JSON.parse(userJson);

        let response = await fetch(process.env.EXPO_PUBLIC_URL+"/SmartChat/LoadChat?logged_user_id=" + user.id + "&other_user_id=" + item.other_user_id);

        if (response.ok) {
          let chatArray = await response.json();
          //console.log(chatArray);
          setChatArray(chatArray);
        }

      }
      fetchChatArray();

      setInterval(
        () => {
          fetchChatArray();
        }, 5000);

    }, []
  );

  return (
    <LinearGradient colors={["#83a4d4", "#b6fbff"]} style={styles.view1}>
      <StatusBar hidden={true} />

      <View style={styles.view2}>
        <View style={styles.view3}>
          {item.avatar_image_found == "true" ? (
            <Image
              source={
                process.env.EXPO_PUBLIC_URL+"/SmartChat/AvatarImages/" + item.other_user_mobile + ".png"
              }
              style={styles.image1}
            />
          ) : (
            <Text style={styles.text1}>{item.other_user_avatar_letters}</Text>
          )}
        </View>
        <View style={styles.view4}>
          <Text style={styles.text2}>{item.other_user_name}</Text>
          <Text style={styles.text3}>{item.other_user_status == 1 ? "Online" : "Offline"}</Text>
        </View>
      </View>

      <View style={styles.centerView}>

        <FlashList
          data={getChatArray}
          renderItem={
            ({ item }) =>

              <View style={item.side == "right" ? styles.view5_1 : styles.view5_2}>
                <Text style={styles.text3}>{item.message}</Text>
                <View style={styles.view6}>
                  <Text style={styles.text4}>{item.datetime}</Text>
                  {item.side == "right" ? (
                    <FontAwesome
                      name="check"
                      size={18}
                      color={true ? "green" : "white"}
                    />
                  ) : null}

                </View>
              </View>

          }
          estimatedItemSize={200}
        />





      </View>

      <View style={styles.view7}>
        <TextInput style={styles.input1} value={getChatText} onChangeText={
          (text) => {
            setChatText(text);
          }
        } />
        <Pressable style={styles.pressable1} onPress={
          async () => {

            if (getChatText.length == 0) {
              Alert.alert("Error", "Please Enter Your Message");
            } else {

              let userJson = await AsyncStorage.getItem("user");
              let user = JSON.parse(userJson);
              let response = await fetch(process.env.EXPO_PUBLIC_URL+"/SmartChat/SendChat?logged_user_id=" + user.id + "&other_user_id=" + item.other_user_id+"&message="+getChatText);

              if (response.ok) {

                let json = await response.json();

                if (json.success) {
                  console.log("Message Send");
                  setChatText("");
                }

              }

            }

          }
        } >
          <FontAwesome6
            name={"paper-plane"}
            size={18}
            color={"white"}
          />
        </Pressable>
      </View>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  view1: {
    flex: 1,
  },

  view2: {
    marginTop: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    columnGap: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  view3: {
    backgroundColor: "white",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    borderStyle: "solid",
    borderColor: "red",
    borderWidth: 2,
  },

  image1: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  text1: {
    fontSize: 50,
  },

  view4: {
    rowGap: 4,
  },

  text2: {
    fontSize: 20,
  },

  view5_1: {
    backgroundColor: "white",
    borderRadius: 10,
    marginHorizontal: 20,
    marginVertical: 5,
    padding: 10,
    justifyContent: "center",
    alignSelf: "flex-end",
    rowGap: 5,
  },

  view5_2: {
    backgroundColor: "white",
    borderRadius: 10,
    marginHorizontal: 20,
    marginVertical: 5,
    padding: 10,
    justifyContent: "center",
    alignSelf: "flex-start",
    rowGap: 5,
  },

  view6: {
    flexDirection: "row",
    columnGap: 10,
  },

  text4: {
    fontSize: 14,
  },

  view7: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    columnGap: 10,
    paddingHorizontal: 20,
    marginBottom: 20,

  },

  input1: {
    height: 40,
    borderRadius: 10,
    borderStyle: "solid",
    borderColor: "red",
    borderWidth: 1,
    fontSize: 20,
    flex: 1,
    paddingStart: 10,
  },

  pressable1: {
    backgroundColor: "gray",
    borderRadius: 20,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  centerView: {
    flex: 1,
    marginVertical: 20,
  },

});
