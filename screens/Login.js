import React from "react";
import {View, StyleSheet, Text,TouchableOpacity,I18nManager,TextInput,Image } from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import {useTranslation} from 'react-i18next';
import { useForm, Controller } from "react-hook-form";
import { ScrollView } from "react-native-gesture-handler";
const Login = ({route,navigation }) => {
const {t, i18n} = useTranslation();
const { control, handleSubmit, formState: { errors },reset } = useForm({
  defaultValues: {
    Email: 'msabaq@gmail.com',
    Password: 'uy8072',
  }
});

const onSubmit = data => console.log(data);

return (
  
       <ScrollView style={styles.Container}>
       
        <View style={styles.TextInputContainer}>
        <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
              <TextInput
                style={styles.TextInputBox}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder={t("Email")}
              />
      
            )}
            name="Email"
          />
          {errors.Email && <Text style={styles.TextboxError}>{t('The Email field is required.')}</Text>}
          </View>

          <View style={styles.TextInputContainer}>
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
              <TextInput
                style={styles.TextInputBox}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                secureTextEntry={true}
                placeholder={t("Password")}
              />
      
            )}
            name="Password"
          />
           {errors.Password && <Text style={styles.TextboxError}>{t('The password field is required.')}</Text>}
          </View>
     
        <View style={styles.ButtonContainer}>
          <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.LoginButton}>
            <Text style={styles.LoginButtonText}>{t('SIGN IN')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.RegistrationButtonContainer}>
          <Text style={styles.RegistrationTextHeading}>{t('New User Sign Up')}</Text>

          <TouchableOpacity  onPress={()=>{navigation.navigate("Individual")}} style={styles.RegistrationButton}>
           <Icons name={"user"} size={22} color={"#B68A35"}/>
            <Text style={styles.RegistrationButtonText}>{t('INDIVIDUAL USER')}</Text>
          </TouchableOpacity>

          <TouchableOpacity  onPress={()=>{navigation.navigate("Organization")}} style={styles.RegistrationButton}>
           <Icons name={"building-o"} size={22} color={"#B68A35"}/>
            <Text style={styles.RegistrationButtonText}>{t('ORGANIZATION USER')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.UaePassContainer}>
          <TouchableOpacity  onPress={()=>{navigation.navigate("UAEPassWebView")}} style={styles.UAEPassButton}>
            <Image style={{width:"100%",height:50}} source={require("../src/assets/uaepass-login-btn-EN.png")} resizeMode='center'/>
          </TouchableOpacity>
          <Text style={styles.UaePassText}>A single trusted digital identity for all citizens, residents and visitors.</Text>
        </View>
  
         </ScrollView>
       
  

  );
};

const styles  = StyleSheet.create({
 

  Container:{
    flex:1,
    backgroundColor:"#fff",
    paddingHorizontal:20,
    paddingVertical:20
  },
  TextInputContainer:{

   marginVertical:10

  },
  TextInputBox:{
    textAlign:I18nManager.isRTL?"right":"left",
    borderWidth:0.5,
    borderColor:"#b68a34",
    padding:10,
    backgroundColor:"#f3f3f3",
    borderRadius:5,
    color:"#2e2e2e"
  },

  TextboxError:{
    color:"red",
    fontSize:10
  },
  ButtonContainer:{
   marginVertical:20
  },
  LoginButton:{
    padding:12,
    flexDirection:"row",
    backgroundColor:"#b73949",
    justifyContent:"center",
    borderRadius:5
  },
  LoginButtonText:{
    textAlign:"center",
    fontSize:16,
    textAlignVertical:"center",
    color:"#fff"
  },
  RegistrationButtonContainer:{
    marginVertical:10
  },
  RegistrationTextHeading:{
    fontWeight:"600",
    fontSize:16,
    color:"#2e2e2e",
    fontWeight:"600",
    marginVertical:10
  },
  RegistrationButton:{
    padding:12,
    borderColor:"#b68a34",
    flexDirection:"row",
    borderWidth:0.5,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:5,
    marginVertical:10
  },
  RegistrationButtonText:{

    textAlign:"center",
    fontSize:13,
    fontWeight:"500",
    textAlignVertical:"center",
    color:"#2e2e2e",
    paddingLeft:12
  },
  UaePassContainer:{

    borderWidth:0.5,
    borderColor:"#b68a34",
    paddingHorizontal:10,
    paddingVertical:5
  },
  UaePassText:{
    textAlign:"center",
    fontSize:12,
    fontWeight:"400",
    textAlignVertical:"center",
    color:"#2e2e2e",
    lineHeight:18
  },
    UAEPassButton:{
      padding:12,
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
    }
 
});

export default Login;