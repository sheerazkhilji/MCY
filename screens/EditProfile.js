import React from "react";
import { View, StyleSheet,I18nManager, Text,TextInput, Pressable,Alert } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Icons from 'react-native-vector-icons/FontAwesome';
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from "react-hook-form";
import CheckBox from '@react-native-community/checkbox';
import DocumentPicker from 'react-native-document-picker';
import {useTranslation} from 'react-i18next';
import DatePicker from 'react-native-date-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import moment from 'moment';
import 'moment/locale/ar-sa';
import axios from "axios";
import ProgressLoader from 'rn-progress-loader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TextInputMask from 'react-native-text-input-mask';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from "react-native-safe-area-context";

  const EditProfile = () => {
  const [ActiveLoader, setActiveLoader] = React.useState(false);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const { control, handleSubmit,setValue, formState: { errors },reset } = useForm({
    defaultValues: {
      FirstName: '',
      LastName: '',
      DOB: '',
      MartialStatus: '',
      Nationality: '',
      PreferredLanguage: '',
      Qualifications: '',
      JobTitle: '',
      CultureCenter: '',
      Gender: '',
      SecurityQuestion: '',
      SecurityAnswer: '',
      ActivateSecurityCheck: false,
      EmiratesIDNumber: '',
      EmiratesIDExpiry: '',
      PassportNumber: '',
      PlaceofIssue: '',
      PassportExpiryDate: '',
      PatronID: '',
      MembershipExpiryDate: '',
      Announcement: false,
      Events: false,
      News: false,
      NewsLater: false,
      EmailAlert: false,
      SMSAlert: false,
      Services: false,
      file:""
    }
  });
  const onSubmit = values => UpdateProfileForIndividual(values);
 
  const selectOneFile = async (onChange) => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.images,DocumentPicker.types.pdf]
      });
       onChange(res);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('Canceled from single doc picker');
        onChange("");
      } else {
        alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };


  //------MartialStatus------\\
  const [MartialStatusopen, setMartialStatusopen] = React.useState(false);
  const [MartialStatusitems, setMartialStatusitems] = React.useState([]);
  const [MartialStatusValue, setMartialStatusValue] = React.useState(null);
  //------MartialStatus------\\

  //------Nationality------\\
  const [Nationalityopen,  setNationalityopen] = React.useState(false);
  const [Nationalityitems, setNationalityitems] = React.useState([]);
  const [NationalityValue, setNationalityValue] = React.useState(null);
  //------Nationality------\\
  
  //------Preferred Language------\\
  const [PreferredLanguageopen,  setPreferredLanguageopen] = React.useState(false);
  const [PreferredLanguageitems, setPreferredLanguageitems] = React.useState([]);
  const [PreferredLanguageValue, setPreferredLanguageValue] = React.useState(null);
  //------Preferred Language------\\
  
  //------Qualifications------\\
  const [Qualificationsopen,  setQualificationsopen] = React.useState(false);
  const [Qualificationsitems, setQualificationsitems] = React.useState([]);
  const [QualificationsValue, setQualificationsValue] = React.useState(null);
  //------Qualifications------\\
  
  //------CultureCenter------\\
  const [CultureCenteropen,  setCultureCenteropen] = React.useState(false);
  const [CultureCenteritems, setCultureCenteritems] = React.useState([]);
  const [CultureCenterValue, setCultureCenterValue] = React.useState(null);
  //------CultureCenter------\\
  
  //------Gender------\\
  const [Genderopen,  setGenderopen] = React.useState(false);
  const [Genderitems, setGenderitems] = React.useState([]);
  const [GenderValue, setGenderValue] = React.useState(null);
  //------Gender------\\
  
  //------SecurityQuestion------\\
  const [SecurityQuestionopen,  setSecurityQuestionopen] = React.useState(false);
  const [SecurityQuestionitems, setSecurityQuestionitems] = React.useState([]);
  const [SecurityQuestionValue, setSecurityQuestionValue] = React.useState(null);
  //------SecurityQuestion------\\
  
  //------Place of Issue------\\
  const [PlaceofIssueopen,  setPlaceofIssueopen] = React.useState(false);
  const [PlaceofIssueitems, setPlaceofIssueitems] = React.useState([]);
  const [PlaceofIssueValue, setPlaceofIssueValue] = React.useState(null);
  //------Place of Issue------\\
  
  
//-------DatePicker Section----------\\

const [DOBopen, setDOBOpen] = React.useState(false)
const [EmiratesIDExpiryopen, setEmiratesIDExpiryOpen] = React.useState(false)
const [PassportExpiryDateopen, setPassportExpiryDateOpen] = React.useState(false)
const [MembershipExpiryDateopen, setMembershipExpiryDateOpen] = React.useState(false)

//-------DatePicker Section----------\\

React.useEffect(() => {
 let IsMounted=true;
 if(IsMounted)
 {
  I18nManager.isRTL?moment.locale('ar-sa'):moment.locale('en');
  EditProfileDataLoad();
 }
 return(()=>{
  IsMounted=false;  
 })
}, []);

function toTimestamp(strDate)
{

  if(strDate=="" || strDate=='' || strDate==null)
  {

   return 0;
  }
  else{

    var datum = moment(strDate);

    return datum.valueOf()
  }


}

const EditProfileDataLoad = async () => {
setActiveLoader(true);
 await axios({
  method: 'Get',
  url: `https://api.mcy.gov.ae/prodsrvcswp/MCKDRegistration/CustomerIntegration.svc/LoadIndividualRegistrationForm?languageCode=${I18nManager.isRTL?1025:1033}`,
 })
  .then(function (response) {
   
    var NationalityArr=[];
     response.data.LoadIndividualRegistrationFormResult.Countries.map(data =>{
      NationalityArr.push({label:data.Name, value: data.Id});
   })
   setNationalityitems(NationalityArr);
   setPlaceofIssueitems(NationalityArr);

   var MaritalStatusArr=[];
   response.data.LoadIndividualRegistrationFormResult.MaritalStatus.map(data =>{
    MaritalStatusArr.push({label:data.Name, value: data.Id});
  })
   setMartialStatusitems(MaritalStatusArr)

   var SMSAlerLanguageArr=[];
    response.data.LoadIndividualRegistrationFormResult.SMSAlerLanguage.map(data =>{
    SMSAlerLanguageArr.push({label:data.Name, value: data.Id});
  })
   setPreferredLanguageitems(SMSAlerLanguageArr)
  

   var EducationArr=[];
    response.data.LoadIndividualRegistrationFormResult.Education.map(data =>{
      EducationArr.push({label:data.Name, value: data.Id});
   })
   setQualificationsitems(EducationArr)

   var CulturalCenterArr=[];
    response.data.LoadIndividualRegistrationFormResult.CulturalCenter.map(data =>{
      CulturalCenterArr.push({label:data.Name, value: data.Id});
   })
   setCultureCenteritems(CulturalCenterArr)

   var GenderArr=[];
    response.data.LoadIndividualRegistrationFormResult.Gender.map(data =>{
      GenderArr.push({label:data.Name, value: data.Id});
   })
   setGenderitems(GenderArr)
  
   var SecurityQuestionArr=[];
    response.data.LoadIndividualRegistrationFormResult.SecurityQuestion.map(data =>{
      SecurityQuestionArr.push({label:data.Name, value: data.Id});
   })
   setSecurityQuestionitems(SecurityQuestionArr)
   setActiveLoader(false);
   ShowProfile();
  })
  .catch(function (error) {
   setActiveLoader(false);
    Alert.alert(  
      'Oops!',  
      error.message,  
      [  
          {text: 'OK', onPress: () => console.log('OK Pressed')},  
      ]  
  );  
  });
};

const ShowProfile = async () => {
  
  setActiveLoader(true);

  let CustomerId=JSON.parse(await AsyncStorage.getItem("_User")).CustomerGUID;

   await axios({
    method: 'Get',
    url: `https://api.mcy.gov.ae/prodsrvcswp/MCKDRegistration/CustomerIntegration.svc/ShowIndividualProfile?customerId=${CustomerId}`,
   })
    .then(function (response) {
      var User= response.data.ShowIndividualProfileResult;
      setValue("FirstName",User.FirstName);     
      setValue("LastName",User.LastName); 
    
      if(User.BirthDate==null || User.BirthDate=="" ||User.BirthDate==undefined)
      {
        setValue("DOB",""); 
      }
      else{
        var Dob=new Date(Number(User.BirthDate.split('/Date')[1].split('(')[1].split(')/')[0]));
        Dob=moment(Dob).format('YYYY-MM-DD');
        setValue("DOB",Dob); 
      }
       setMartialStatusValue(User.MaritalStatusValue);     
       setValue("MartialStatus",MartialStatusValue); 
       setNationalityValue(User.Nationality);     
       setValue("Nationality",NationalityValue);   
       setPreferredLanguageValue(User.PrefferedLanguage);     
       setValue("PrefferedLanguage",PreferredLanguageValue); 
       setQualificationsValue(User.QualificationValue);     
       setValue("QualificationValue",QualificationsValue); 
       setValue("JobTitle",User.Profession);
       setCultureCenterValue(User.CultureCenter);     
       setValue("CultureCenter",CultureCenterValue); 
       setGenderValue(User.GenderValue);     
       setValue("Gender",GenderValue);
       setSecurityQuestionValue(User.SecurityQuestionValue);     
       setValue("SecurityQuestion",SecurityQuestionValue);
       setValue("SecurityAnswer",User.SecurityAnswer);
       setValue("ActivateSecurityCheck",User.SecurityCheck);
       setValue("EmiratesIDNumber",User.EmirateIDNumber);
      
       if(User.EmirateIdExpiry==null || User.EmirateIdExpiry=="" ||User.EmirateIdExpiry==undefined)
       {
        setValue("EmiratesIDExpiry","");   
       }
       else{
        var emirateIdexpiry=new Date(Number(User.EmirateIdExpiry.split('/Date')[1].split('(')[1].split(')/')[0]));
        emirateIdexpiry=moment(emirateIdexpiry).format('YYYY-MM-DD');
        setValue("EmiratesIDExpiry",emirateIdexpiry);   
       }      

       setValue("PassportNumber",User.PassportNo);   
       setPlaceofIssueValue(User.PassportPlaceofissue);   
       setValue("PlaceofIssue",PlaceofIssueValue);   
       
        if(User.PassportExpiry==null || User.PassportExpiry=="" ||User.PassportExpiry==undefined)
        {
          setValue("PassportExpiryDate","");
        }else{
          
          var Passportexpiry=new Date(Number(User.PassportExpiry.split('/Date')[1].split('(')[1].split(')/')[0]));
          Passportexpiry=moment(Passportexpiry).format('YYYY-MM-DD');
          setValue("PassportExpiryDate",Passportexpiry); 
        }
                
        setValue("PatronID",User.PatronID);  
       
       if(User.LibraryMembershipExpiryDate==null || User.LibraryMembershipExpiryDate=="" ||User.LibraryMembershipExpiryDate==undefined){
         setValue("MembershipExpiryDate","");  
       }
       else{
        var Membership_expiry_date=new Date(Number(User.LibraryMembershipExpiryDate.split('/Date')[1].split('(')[1].split(')/')[0]));
        Membership_expiry_date=moment(Membership_expiry_date).format('YYYY-MM-DD');
        setValue("MembershipExpiryDate",Membership_expiry_date);
      }

       setValue("Announcement",User.Annoucement);  
       setValue("Events",User.Events);  
       setValue("News",User.News);  
       setValue("NewsLater",User.NewsLetter);  
       setValue("EmailAlert",User.EmailAlerts);  
       setValue("SMSAlert",User.SMSAlerts);  
       setValue("Services",User.Services);  
       setActiveLoader(false);
    })
    .catch(function (error) {
     setActiveLoader(false);
      Alert.alert(  
        'Oops!',  
        error.message,  
        [  
            {text: 'OK', onPress: () => console.log('OK Pressed')},  
        ]  
    );  
    });
  };

const UpdateProfileForIndividual = async (data) => {

   let UserInfo=JSON.parse(await AsyncStorage.getItem("_User"));

   var RequestBody={
        "request": {
        "ContactGUID":UserInfo.CustomerGUID,
        "FirstName":data.FirstName,
        "LastName":data.LastName,
         "BirthDate":`/Date(${toTimestamp(data.DOB)})/`,
         "MaritalStatusValue":Number(data.MartialStatus),
         "Nationality":data.Nationality,
         "Country":data.Nationality,
         "PrefferedLanguage":Number(data.PreferredLanguage),
         "QualificationValue":Number(data.Qualifications),
         "Profession":data.JobTitle,
         "MobilePhone":UserInfo.MobileNumber,
         "CultureCenter":data.CultureCenter,
         "GenderValue":Number(data.Gender),
         "SecurityQuestionValue":Number(data.SecurityQuestion),
         "SecurityCheck":data.ActivateSecurityCheck,
         "SecurityAnswer":data.SecurityAnswer,
         "EmirateIDNumber":data.EmiratesIDNumber,
         "EmirateIdExpiry":`/Date(${toTimestamp(data.EmiratesIDExpiry)})/`,
         "EmiratesIDFile":{},
         "PassportNo":data.PassportNumber,
         "PassportPlaceofissue":data.PlaceofIssue,
         "PassportExpiry":`/Date(${toTimestamp(data.PassportExpiryDate)})/`,
         "PatronID":Number(data.PatronID),
          "LibraryMembershipExpiryDate":`/Date(${toTimestamp(data.MembershipExpiryDate)})/`,
            "Annoucement":data.Announcement,
            "Events":data.Events,
            "News":data.News,
            "NewsLetter":data.NewsLater,
            "EmailAlerts":data.EmailAlert,
            "Services":data.Services,
            "SMSAlerts":data.SMSAlert,
            "EmailAlertsLanguageValue": 2,
            "SMSAlertsLanguageValue": 2,
            "LanguageCode": I18nManager.isRTL?1025:1033
    }
}
 
  setActiveLoader(true);
    
   await axios({
      method: 'Post',
      url: 'https://api.mcy.gov.ae/prodsrvcswp/MCKDRegistration/CustomerIntegration.svc/EditIndividualProfile',
      data:RequestBody
    }).then(function (response) {
       
       setActiveLoader(false);

        Alert.alert(  
          response.data.EditIndividualProfileResult.BusinessRuleObject.ErrorTitle,  
          response.data.EditIndividualProfileResult.BusinessRuleObject.ErrorMessage,  
          [  
              {text: 'OK', onPress: () =>ShowProfile()},  
          ]  
      );  
      })
      .catch(function (error) {
       setActiveLoader(false);
        Alert.alert(  
          'Oops!',  
          error.message,  
          [  
              {text: 'OK', onPress: () => console.log('OK Pressed')},  
          ]  
      );  
      });
  };

  return (
    <KeyboardAwareScrollView> 
     <SafeAreaView style={styles.conatainer}>  
       <CustomeTopHeader/>
       <ProgressLoader visible={ActiveLoader}  isModal={true} isHUD={true} hudColor={"#B68A35"} color={"#FFFFFF"} />
       <View style={{backgroundColor:"#fff",paddingHorizontal:10,width:"100%",paddingVertical:5}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5,marginRight:10}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
        </View>
        <View style={{paddingHorizontal:3,paddingVertical:10}}>
        <Text style={{fontWeight:"600",fontSize:33,color:"#000"}}>{t('Edit Profile')}</Text>
       </View>
       </View>

      
        <View style={{marginHorizontal:15,borderBottomWidth:.2,paddingBottom:10,borderBottomColor:"#d2d2d2"}}>
        <Text style={{fontWeight:"600",fontSize:22,color:"#000"}}>{t('Personal Information')}</Text>
       </View>
       <View style={{flex:1,backgroundColor:"#ffff",marginTop:15,paddingHorizontal:15,marginBottom:20}}>
          
           <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
              <TextInput
                style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder={t("FirstName *")}
              />
      
            )}
            name="FirstName"
          />
           {errors.FirstName && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The first name field is required.')}</Text>}



          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
              <TextInput
                style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder={t("LastName *")}
              />
      
            )}
            name="LastName"
          />
          {errors.LastName && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The last name field is required.')}</Text>}


          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (

             <Pressable onPress={()=>setDOBOpen(true)}>
             <View pointerEvents="none">
              <TextInput
                pointerEvents="none"
                style={{textAlign:I18nManager.isRTL?"right":"left",color:"#000", borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                value={value==""?"":moment(value).format("DD MMM YYYY")}
                editable={false}
                placeholder={t("Date of Birth *")}
              />
               <DatePicker
                modal
                mode="date"
                locale={I18nManager.isRTL?"ar":"en"}
                open={DOBopen}
                date={value==""? new Date() : new Date(moment(value, "DD MMM YYYY").locale("en").format("YYYY/MM/DD"))}
                onBlur={onBlur}
                onConfirm={(val) => {
                  setDOBOpen(false)
                  onChange(val.toLocaleDateString());
                }}
                onCancel={() => {
                  setDOBOpen(false)
                }}
              />
              </View>
            </Pressable >

            )}
            name="DOB"
          />
          {errors.DOB && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The day of birth field is required.')}</Text>}

      
          <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: {onChange, onBlur}}) => (
             
            <DropDownPicker
              open={MartialStatusopen}
              value={MartialStatusValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={MartialStatusitems}
              setOpen={setMartialStatusopen}
              setValue={setMartialStatusValue}
              setItems={setMartialStatusitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Martial Status")}
              listItemContainerStyle={{marginBottom:10}}
              zIndex={1000}
              zIndexInverse={3000}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
             
            />
         
            )}
            name="MartialStatus"
          />
        
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
              <DropDownPicker
              open={Nationalityopen}
              value={NationalityValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={Nationalityitems}
              setOpen={setNationalityopen}
              setValue={setNationalityValue}
              setItems={setNationalityitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Nationality *")}
              listItemContainerStyle={{marginBottom:10}}
              zIndex={1000}
              zIndexInverse={3000}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
            />
      
            )}
            name="Nationality"
          />
          {errors.Nationality && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The oranization name field is required.')}</Text>}


          <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
            
              <DropDownPicker
              open={PreferredLanguageopen}
              value={PreferredLanguageValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={PreferredLanguageitems}
              setOpen={setPreferredLanguageopen}
              setValue={setPreferredLanguageValue}
              setItems={setPreferredLanguageitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Preferred Language")}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
              zIndex={1000}
              zIndexInverse={3000}
            />
            )}
            name="PreferredLanguage"
          />

           <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
            
              <DropDownPicker
              open={Qualificationsopen}
              value={QualificationsValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={Qualificationsitems}
              setOpen={setQualificationsopen}
              setValue={setQualificationsValue}
              setItems={setQualificationsitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Select Qualifications")}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
              zIndex={1000}
              zIndexInverse={3000}
            />
            )}
            name="Qualifications"
          />

         <Controller
                control={control}
                rules={{
                required: false,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                
                  <TextInput
                    style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder={t("Job Title")}
                  />
          
                )}
                name="JobTitle"
          />
             

          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
            
              <DropDownPicker
              open={CultureCenteropen}
              value={CultureCenterValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={CultureCenteritems}
              setOpen={setCultureCenteropen}
              setValue={setCultureCenterValue}
              setItems={setCultureCenteritems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Culture Center *")}
              zIndex={1000}
              zIndexInverse={3000}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
            />
            )}
            name="CultureCenter"
          />
          {errors.CultureCenter && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The culture center field is required.')}</Text>}

          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
            
              <DropDownPicker
              open={Genderopen}
              value={GenderValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={Genderitems}
              setOpen={setGenderopen}
              setValue={setGenderValue}
              setItems={setGenderitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Gender *")}
              zIndex={1000}
              zIndexInverse={3000}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
            />
            )}
            name="Gender"
          />
          {errors.Gender && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The Gender field is required.')}</Text>}

          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
            
              <DropDownPicker
              open={SecurityQuestionopen}
              value={SecurityQuestionValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={SecurityQuestionitems}
              setOpen={setSecurityQuestionopen}
              setValue={setSecurityQuestionValue}
              setItems={setSecurityQuestionitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Security Question *")}
              zIndex={1000}
              zIndexInverse={3000}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
            />
            )}
            name="SecurityQuestion"
          />
          {errors.SecurityQuestion && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The Security Question field is required.')}</Text>}

          
          <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur,value} }) => (

            <TextInput
              style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder={t("Security Answer *")}
            />
            )}
            name="SecurityAnswer"
          />
          {errors.SecurityAnswer && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The Security Answer field is required.')}</Text>}

          <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
            
           <View style={{display:"flex",flexDirection:"row",borderBottomWidth:.2,paddingBottom:10,borderBottomColor:"#d2d2d2"}}>
            <CheckBox
                onBlur={onBlur}
                onValueChange={onChange}
                value={value}
                disabled={false}
                tintColors={{ true: 'gray', false: '#d2d2d2'}}
                style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
              />
               <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('Activate Security Check')}</Text>
            </View>
            )}
            name="ActivateSecurityCheck"
          />
          <View style={{borderBottomWidth:.2,paddingVertical:10,borderBottomColor:"#d2d2d2"}}>
          <Text style={{fontWeight:"600",fontSize:22,color:"#000"}}>{t('Emirate ID Information')}</Text>
          </View>

          <Controller
                control={control}
                rules={{
                required: false,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
              
               <TextInputMask
                  onChangeText={(formatted, extracted) => {onChange(formatted)}}
                  onBlur={onBlur}
                  style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                  mask={'[000]-[0000]-[0000000]-[0]'}
                  placeholder={t("Emirates ID Number")}
                  keyboardType="numeric"
                  value={value}
                  />
          
                )}
                name="EmiratesIDNumber"
          />

           <Controller
            control={control}
            rules={{
            required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
         
              <Pressable onPress={()=>setEmiratesIDExpiryOpen(true)}>
              <View pointerEvents="none">
               <TextInput
                 style={{textAlign:I18nManager.isRTL?"right":"left",color:"#000", borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                 value={value==""?"":moment(value).format("DD MMM YYYY")}
                 editable={false}
                 placeholder={t("Emirates ID Expiry *")}
               />
               <DatePicker
                 modal
                 mode="date"
                 open={EmiratesIDExpiryopen}
                 date={value==""? new Date() :new Date(moment(value, "DD MMM YYYY").locale("en").format("YYYY/MM/DD"))}
                 onBlur={onBlur}
                 locale={I18nManager.isRTL?"ar":"en"}
                 onConfirm={(val) => {
                   setEmiratesIDExpiryOpen(false)
                   onChange(val.toLocaleDateString());
                 }}
                 onCancel={() => {
                   setEmiratesIDExpiryOpen(false)
                 }}
               />
               </View>
             </Pressable>
             
      
            )}
            name="EmiratesIDExpiry"
          />
          {errors.EmiratesIDExpiry && <Text style={{color:"red",fontSize:10,position:"relative",top:-10}}>{t('The emirates id expiry field is required.')}</Text>}

         {/* File Upload Section View Start */}
         <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
          <View style={{borderBottomWidth:.2,paddingBottom:10,borderBottomColor:"#d2d2d2"}}>
              <Text style={{color:"#000",fontSize:16}}>{t('Emirates ID')}</Text>
              <View style={{display:"flex",flexDirection:"row",width:"100%",borderWidth:1,borderColor:"gray",marginTop:15}}>
              <TouchableOpacity onBlur={onBlur}  onPress={ async () =>await selectOneFile(onChange)} style={{borderRightWidth:1,borderColor:"gray",padding:12,flexDirection:"row",backgroundColor:"#fff",justifyContent:"center"}}>
              <Text style={{textAlign:"center",fontSize:16,textAlignVertical:"center",color:"#000"}}>{t('UPLOAD')}</Text>
              </TouchableOpacity>
             <TouchableOpacity disabled={true} style={{padding:12,flexDirection:"row",backgroundColor:"#fff",justifyContent:"center"}}>
              <Text style={{textAlign:"center",fontSize:15,textAlignVertical:"center",color:"gray"}}>{value.length > 0?value[0].name:t("No File Selected")}</Text>
              </TouchableOpacity>
            </View>
            <Text style={{color:"gray",fontSize:16,marginVertical:15}}>{t('Support file formate:jpg,png,bmp,pdf')}</Text>
          </View>
      
            )}
            name="file"
          />
        
         {/* File Upload Section View End*/}

          <View style={{borderBottomWidth:.2,paddingVertical:10,borderBottomColor:"#d2d2d2"}}>
          <Text style={{fontWeight:"600",fontSize:22,color:"#000"}}>{t('Passport Information')}</Text>
          </View>
          
          <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
              <TextInput
                style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder={t("Passport Number")}
              />
      
            )}
            name="PassportNumber"
          />

           <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur,value} }) => (
            
              <DropDownPicker
              open={PlaceofIssueopen}
              value={PlaceofIssueValue}
              onBlur={onBlur}
              dropDownDirection={"TOP"}
              items={PlaceofIssueitems}
              setOpen={setPlaceofIssueopen}
              setValue={setPlaceofIssueValue}
              setItems={setPlaceofIssueitems}
              onChangeValue={onChange}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center"}}
              placeholder={t("Place of Issue")}
              zIndex={1000}
              zIndexInverse={3000}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
            />
            )}
            name="PlaceofIssue"
          />

           <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur,value} }) => (

              <Pressable onPress={()=>setPassportExpiryDateOpen(true)}>
              <View pointerEvents="none">
               <TextInput
                 style={{textAlign:I18nManager.isRTL?"right":"left",color:"#000", borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                 value={value==""?"":moment(value).format("DD MMM YYYY")}
                 editable={false}
                 placeholder={t("Passport Expiry Date")}
               />
             <DatePicker
                 modal
                 mode="date"
                 open={PassportExpiryDateopen}
                 date={value==""? new Date() : new Date(moment(value, "DD MMM YYYY").locale("en").format("YYYY/MM/DD"))}
                 locale={I18nManager.isRTL?"ar":"en"}
                 onBlur={onBlur}
                 onConfirm={(val) => {
                   setPassportExpiryDateOpen(false)
                   onChange(val.toLocaleDateString());
                 }}
                 onCancel={() => {
                   setPassportExpiryDateOpen(false)
                 }}
               />
             </View>
             </Pressable>
            )}
            name="PassportExpiryDate"
          />

          <View style={{borderBottomWidth:.2,paddingBottom:10,borderBottomColor:"#d2d2d2"}}>
          <Text style={{fontWeight:"600",fontSize:22,color:"#000"}}>{t('Libraries Membership Information')}</Text>
         </View>
         
         <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
             
              <TextInput
                style={{textAlign:I18nManager.isRTL?"right":"left",borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder={t("Patron ID")}
              />
      
            )}
            name="PatronID"
          />

           <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur,value} }) => (

            <Pressable onPress={()=>setMembershipExpiryDateOpen(true)}>
            <View pointerEvents="none">
             <TextInput
               style={{textAlign:I18nManager.isRTL?"right":"left",color:"#000", borderWidth:1,borderColor:"#ced4da",padding:10,backgroundColor:"#f5f5f5",borderRadius:1 ,marginBottom:15}}
               value={value==""?"":moment(value).format("DD MMM YYYY")}
               editable={false}
               placeholder={t("Membership Expiry Date")}
             />
           </View>
           <DatePicker
               modal
               mode="date"
               open={MembershipExpiryDateopen}
               date={value==""? new Date() : new Date(moment(value, "DD MMM YYYY").locale("en").format("YYYY/MM/DD"))}
               locale={I18nManager.isRTL?"ar":"en"}
               onBlur={onBlur}
               onConfirm={(val) => {
                 setMembershipExpiryDateOpen(false)
                 onChange(val.toLocaleDateString());
               }}
               onCancel={() => {
                 setMembershipExpiryDateOpen(false)
               }}
             />
           </Pressable>
            )}
            name="MembershipExpiryDate"
          />

        <View style={{width:"100%",justifyContent:"space-between"}}>
         <View style={{borderBottomWidth:.2,paddingBottom:10,borderBottomColor:"#d2d2d2"}}>
          <Text style={{fontWeight:"600",fontSize:22,color:"#000"}}>{t('Notification information')}</Text>
         </View>

         <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
            
           <View style={{display:"flex",flexDirection:"row"}}>
            <CheckBox
                onBlur={onBlur}
                onValueChange={onChange}
                value={value}
                disabled={false}
                tintColors={{ true: 'gray', false: '#d2d2d2'}}
                style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
              />
               <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('Annoucement')}</Text>
            </View>
            )}
            name="Announcement"
          />
          <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
            
           <View style={{display:"flex",flexDirection:"row"}}>
            <CheckBox
                onBlur={onBlur}
                onValueChange={onChange}
                value={value}
                disabled={false}
                tintColors={{ true: 'gray', false: '#d2d2d2'}}
                style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
              />
               <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('Events')}</Text>
            </View>
            )}
            name="Events"
          />

           <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
            
           <View style={{display:"flex",flexDirection:"row"}}>
            <CheckBox
                onBlur={onBlur}
                onValueChange={onChange}
                value={value}
                disabled={false}
                tintColors={{ true: 'gray', false: '#d2d2d2'}}
                style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
              />
               <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('News')}</Text>
            </View>
            )}
            name="News"
          />
          <Controller
            control={control}
            rules={{
            required: false,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
            
           <View style={{display:"flex",flexDirection:"row"}}>
            <CheckBox
                onBlur={onBlur}
                onValueChange={onChange}
                value={value}
                disabled={false}
                tintColors={{ true: 'gray', false: '#d2d2d2'}}
                style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}] }}
              />
               <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",marginLeft:5}}>{t('News Letter')}</Text>
            </View>
            )}
            name="NewsLater"
          />



           <Controller
                control={control}
                rules={{
                required: false,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                
              <View style={{display:"flex",flexDirection:"row"}}>
                <CheckBox
                    onBlur={onBlur}
                    onValueChange={onChange}
                    value={value}
                    disabled={false}
                    tintColors={{ true: 'gray', false: '#d2d2d2'}}
                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
                  />
                  <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('Email Alerts')}</Text>
                </View>
                )}
                name="EmailAlert"
              />
              <Controller
                control={control}
                rules={{
                required: false,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                
              <View style={{display:"flex",flexDirection:"row"}}>
                <CheckBox
                    onBlur={onBlur}
                    onValueChange={onChange}
                    value={value}
                    disabled={false}
                    tintColors={{ true: 'gray', false: '#d2d2d2'}}
                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
                  />
                  <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('SMS Alerts')}</Text>
                </View>
                )}
                name="SMSAlert"
              />

                   <Controller
                    control={control}
                    rules={{
                    required: false,
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                    
                  <View style={{display:"flex",flexDirection:"row"}}>
                    <CheckBox
                        onBlur={onBlur}
                        onValueChange={onChange}
                        value={value}
                        disabled={false}
                        tintColors={{ true: 'gray', false: '#d2d2d2'}}
                        style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3}],marginRight:5 }}
                      />
                      <Text style={{textAlign:I18nManager.isRTL?"right":"left",textAlignVertical:"center",fontSize:16}}>{t('Services')}</Text>
                    </View>
                    )}
                    name="Services"
                  />
      
       </View>
         <View style={{marginTop:10,width:"100%"}}>
          <Pressable  onPress={handleSubmit(onSubmit)} style={{padding:16,flexDirection:"row",backgroundColor:"#B68A35",justifyContent:"center"}}>
            <Text style={{textAlign:"center",fontSize:16,textAlignVertical:"center",color:"#fff"}}>{t('UPDATE')}</Text>
          </Pressable>
        </View>
       </View>
       </SafeAreaView> 
      </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  conatainer: {
    flex: 1,
    backgroundColor:"#FFFFFF"
  },
  dropdown: {
    paddingVertical:12,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity:  0.21,
    shadowRadius: 6.65,
    elevation: 9
      },
});

export default EditProfile;