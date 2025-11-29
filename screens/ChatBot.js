import React from "react";
import { View, StyleSheet,TouchableOpacity,ActivityIndicator,I18nManager,Text} from "react-native";
import { WebView } from 'react-native-webview';
import Icons from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from "react-native-safe-area-context";

const ChatBot = ({navigation}) => {
  return (
    <SafeAreaView style={{flex:1,backgroundColor:"#e9eef4"}}>  
       <WebView source={{uri:'https://direct.lc.chat/11486923/'}}
        allowUniversalAccessFromFileURLs={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        showsHorizontalScrollIndicator={false}
        scalesPageToFit={true}
        style={{flex:1}}
       />
    </SafeAreaView>

  );
};
export default ChatBot;