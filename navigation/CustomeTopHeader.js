import React from "react";
import { View, StyleSheet, FlatList, Text, Image, Alert, Dimensions, Pressable, TouchableOpacity, StatusBar, SafeAreaView, I18nManager } from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import { useNavigation} from '@react-navigation/native';
export const CustomeTopHeader = () => {
 const navigation = useNavigation();
 return (
    <SafeAreaView>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <View style={{ backgroundColor: "#fff", display: "flex", paddingVertical: 5, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 15, alignItems: "center" }}>
        {I18nManager.isRTL ?
          <Image style={{ marginLeft: 10, width: 160, height: 45 }} resizeMode="stretch" source={require('../src/assets/bg_symbol_app_ar.png')} />
          :
          <Image style={{ marginLeft: 10, width: 160, height: 40 }} resizeMode="stretch" source={require('../src/assets/logo.png')} />
        }
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity style={{ padding: 5, marginRight: 10 }} onPress={() => { navigation.navigate("Search") }}>
            <Icons name={"search"} size={25} color={"#B68A35"} />
          </TouchableOpacity>
          <View style={{ width: 1, height: 20, backgroundColor: "#d1d1d1", borderRadius: 50 }}></View>
          <TouchableOpacity style={{ padding: 5, marginLeft: 10, marginRight: 5 }} onPress={() => { navigation.navigate("CustomerPulse") }}>
            <Image style={{ width: 32, height: 32 }} resizeMode="cover" source={require('../src/assets/happiness.png')} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>

  );
};

