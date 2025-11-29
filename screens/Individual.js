import React from "react";
import {View, StyleSheet, Text,TouchableOpacity,I18nManager,TextInput,Image } from "react-native";
import {useTranslation} from 'react-i18next';
import { useForm, Controller } from "react-hook-form";
import { ScrollView } from "react-native-gesture-handler";
import DatePicker from 'react-native-date-picker'
import DropDownPicker from 'react-native-dropdown-picker';
import moment from "moment";
import {useDispatch, useSelector} from 'react-redux';
import {GetIndividualDropDownData} from '../slice/IndividualSlice';
const Individual = ({route,navigation }) => {
const {t, i18n} = useTranslation();
const { control, handleSubmit, formState: { errors },reset } = useForm();
const dispatch = useDispatch();
const {DDLGender,DDLCultureCenter,DDLEmirate,loading,error} = useSelector((state) => state.Individual);
const [DOBopen, setDOBopen] = React.useState(false)
const [EmiratesIDExpiryDateopen, setEmiratesIDExpiryDateopen] = React.useState(false)
const [Genderopen, setGenderopen] = React.useState(false);
const [Emirateopen, setEmirateopen] = React.useState(false);
const [NearestMinistryOfficeopen, setNearestMinistryOfficeopen] = React.useState(false);
React.useEffect(() => {
   dispatch(GetIndividualDropDownData());
}, []);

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
                placeholder={t("First Name")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="FirstName"
          />
          {errors.FirstName && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Last Name")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="LastName"
          />
           {errors.Password && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Email")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="Email"
          />
           {errors.Email && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Mobile")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="Mobile"
          />
           {errors.Mobile && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

         
         <View style={styles.TextInputContainer}>
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <>
               <TouchableOpacity onPress={()=>setDOBopen(true)}>
                <TextInput
                  editable={false}
                  style={styles.TextInputBox}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value!=null?moment(value).format("YYYY-MM-DD"):""}
                  placeholder={t("Select Date Of Birth")}
                  placeholderTextColor={"#979797"}
                />
              </TouchableOpacity>
                <DatePicker
                  modal
                  mode='date'
                  open={DOBopen}
                  date={value!=null?value:new Date()}
                  onConfirm={(date) => {
                    setDOBopen(false)
                    onChange(date)
                  }}
                  onCancel={() => {
                    setDOBopen(false)
                  }}
                />
              </>
      
            )}
            name="DateOfBirth"
          />
           {errors.DateOfBirth && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

               
         <View style={styles.TextInputContainer}>
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
                 <DropDownPicker
                  searchable={true}
                  placeholder={t("Select Gender")}
                  searchPlaceholder={t("Search here ...")}
                  searchPlaceholderTextColor="#979797"
                  placeholderStyle={{color:"#979797"}}
                  searchTextInputStyle={{borderWidth:0.5,borderColor:"#b68a34",backgroundColor:"#f3f3f3"}}
                  searchContainerStyle={{borderBottomWidth:0.3,borderBottomColor:"#b68a34"}}
                  modalAnimationType="fade"
                  listItemContainerStyle={{paddingHorizontal:15}}
                  itemSeparator={true}
                   itemSeparatorStyle={{backgroundColor: "#d2d2d2"}}
                  style={styles.TextInputBox}
                  listMode="MODAL"
                  open={Genderopen}
                  value={value}
                  items={DDLGender.map((item, index) => ({
                    label: item.Name,
                    value: item.Id,
                  }))}
                  setOpen={setGenderopen}
                  setValue={onChange}
                />
            )}
            name="Gender"
          />
           {errors.Gender && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

         <View style={styles.TextInputContainer}>
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
                 <DropDownPicker
                  searchable={true}
                  placeholder={t("Select Emirate")}
                  searchPlaceholder={t("Search here ...")}
                  searchPlaceholderTextColor="#979797"
                  placeholderStyle={{color:"#979797"}}
                  searchTextInputStyle={{borderWidth:0.5,borderColor:"#b68a34",backgroundColor:"#f3f3f3"}}
                  searchContainerStyle={{borderBottomWidth:0.3,borderBottomColor:"#b68a34"}}
                  modalAnimationType="fade"
                  listItemContainerStyle={{paddingHorizontal:15}}
                  itemSeparator={true}
                   itemSeparatorStyle={{backgroundColor: "#d2d2d2"}}
                  style={styles.TextInputBox}
                  listMode="MODAL"
                  open={Emirateopen}
                  value={value}
                  items={DDLEmirate.map((item, index) => ({
                    label: item.Name,
                    value: item.Id,
                  }))}
                  setOpen={setEmirateopen}
                  setValue={onChange}
                />
            )}
            name="Emirate"
          />
           {errors.Emirate && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

         <View style={styles.TextInputContainer}>
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
                 <DropDownPicker
                  searchable={true}
                  placeholder={t("Select Nearest Ministry Office ")}
                  searchPlaceholder={t("Search here ...")}
                  searchPlaceholderTextColor="#979797"
                  placeholderStyle={{color:"#979797"}}
                  searchTextInputStyle={{borderWidth:0.5,borderColor:"#b68a34",backgroundColor:"#f3f3f3"}}
                  searchContainerStyle={{borderBottomWidth:0.3,borderBottomColor:"#b68a34"}}
                  modalAnimationType="fade"
                  listItemContainerStyle={{paddingHorizontal:15}}
                  itemSeparator={true}
                   itemSeparatorStyle={{backgroundColor: "#d2d2d2"}}
                  style={styles.TextInputBox}
                  listMode="MODAL"
                  open={NearestMinistryOfficeopen}
                  value={value}
                  items={DDLCultureCenter.map((item, index) => ({
                    label: item.Name,
                    value: item.Id,
                  }))}
                  setOpen={setNearestMinistryOfficeopen}
                  setValue={onChange}
                />
            )}
            name="NearestMinistryOffice"
          />
           {errors.Emirate && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Emirates ID")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="EmiratesID"
          />
           {errors.EmiratesID && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

         <View style={styles.TextInputContainer}>
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <>
               <TouchableOpacity onPress={()=>setEmiratesIDExpiryDateopen(true)}>
                <TextInput
                  editable={false}
                  style={styles.TextInputBox}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value!=null?moment(value).format("YYYY-MM-DD"):""}
                  placeholder={t("Select Emirates ID expiry date")}
                  placeholderTextColor={"#979797"}
                />
              </TouchableOpacity>
                <DatePicker
                  modal
                  mode='date'
                  open={EmiratesIDExpiryDateopen}
                  date={value!=null?value:new Date()}
                  onConfirm={(date) => {
                    setEmiratesIDExpiryDateopen(false)
                    onChange(date)
                  }}
                  onCancel={() => {
                    setEmiratesIDExpiryDateopen(false)
                  }}
                />
              </>
      
            )}
            name="EmiratesIDExpiryDate"
          />
           {errors.EmiratesIDExpiryDate && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

     
        <View style={styles.ButtonContainer}>
          <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.LoginButton}>
            <Text style={styles.LoginButtonText}>{t('SIGN IN')}</Text>
          </TouchableOpacity>
        </View>
   
  
       </ScrollView>
       
  

  );
};

const styles  = StyleSheet.create({

  Container:{
    flex:1,
    backgroundColor:"#fff",
    paddingHorizontal:15,
    paddingVertical:12
  },
  TextInputContainer:{

   marginVertical:5

  },
  TextInputBox:{
    textAlign:I18nManager.isRTL?"right":"left",
    borderWidth:0.5,
    borderColor:"#b68a34",
    padding:10,
    height:45,
    minHeight: 45,
    backgroundColor:"#f3f3f3",
    borderRadius:5,
    color:"#2e2e2e"
  },

  TextboxError:{
    color:"red",
    fontSize:10
  },
  ButtonContainer:{
   marginVertical:12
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
  
});

export default Individual;