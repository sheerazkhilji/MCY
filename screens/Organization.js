import React from "react";
import {View, StyleSheet, Text,TouchableOpacity,I18nManager,TextInput,Image } from "react-native";
import {useTranslation} from 'react-i18next';
import { useForm, Controller } from "react-hook-form";
import { ScrollView } from "react-native-gesture-handler";
import DatePicker from 'react-native-date-picker'
import DropDownPicker from 'react-native-dropdown-picker';
import moment from "moment";
const Organization = ({route,navigation }) => {
const {t, i18n} = useTranslation();
const { control, handleSubmit, formState: { errors },reset } = useForm();
const [DOBopen, setDOBopen] = React.useState(false)
const [EmiratesIDExpiryDateopen, setEmiratesIDExpiryDateopen] = React.useState(false)
const [Genderopen, setGenderopen] = React.useState(false);
const [Emirateopen, setEmirateopen] = React.useState(false);
const [NearestMinistryOfficeopen, setNearestMinistryOfficeopen] = React.useState(false);
const [NearestMinistryOfficeitems, setNearestMinistryOfficeitems] = React.useState([
  {label: 'Female', value: '2'},
  {label: 'Male', value: '1'}
]);
const [Emirateitems, setEmirateitems] = React.useState([
  {label: 'Female', value: '2'},
  {label: 'Male', value: '1'}
]);
const [Genderitems, setGenderitems] = React.useState([
  {label: 'Female', value: '2'},
  {label: 'Male', value: '1'}
]);

const onSubmit = data => console.log(data);

return (
  
       <ScrollView style={styles.Container}>
        
        <View style={styles.BoxContainer}>
            
        <Text style={styles.LoginDetailsHeading}>Login Details</Text>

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
                placeholder={t("Organization Name")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="OrganizationName"
          />
          {errors.OrganizationName && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                  placeholder={t("Select Organization Activity")}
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
                  items={Genderitems}
                  setOpen={setGenderopen}
                  setValue={onChange}
                  setItems={setGenderitems}
                />
            )}
            name="OrganizationActivity"
          />
           {errors.OrganizationActivity && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                  placeholder={t("Organization Type")}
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
                  items={Emirateitems}
                  setOpen={setEmirateopen}
                  setValue={onChange}
                  setItems={setEmirateitems}
                />
            )}
            name="OrganizationType"
          />
           {errors.OrganizationType && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Organization Phone")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="Organization Phone"
          />
           {errors.OrganizationPhone && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Password")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="Password"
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
                placeholder={t("Confirm Password")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="ConfirmPassword"
          />
           {errors.ConfirmPassword && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                  placeholder={t("Security Question")}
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
                  items={Emirateitems}
                  setOpen={setEmirateopen}
                  setValue={onChange}
                  setItems={setEmirateitems}
                />
            )}
            name="SecurityQuestion"
          />
           {errors.SecurityQuestion && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                placeholder={t("Security Answer")}
                placeholderTextColor={"#979797"}
              />
      
            )}
            name="SecurityAnswer"
          />
           {errors.SecurityAnswer && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
         </View>

        </View>

        <View style={styles.BoxContainer}>
            
            <Text style={styles.LoginDetailsHeading}>Registration Details</Text>
    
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
                    placeholder={t("Organization Registration Number")}
                    placeholderTextColor={"#979797"}
                  />
          
                )}
                name="OrganizationRegistrationNumber"
              />
              {errors.OrganizationRegistrationNumber && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      placeholder={t("Select Organization Registration Type")}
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
                      items={Genderitems}
                      setOpen={setGenderopen}
                      setValue={onChange}
                      setItems={setGenderitems}
                    />
                )}
                name="OrganizationRegistrationType"
              />
               {errors.OrganizationRegistrationType && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      placeholder={t("Registration Place")}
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
                      items={Emirateitems}
                      setOpen={setEmirateopen}
                      setValue={onChange}
                      setItems={setEmirateitems}
                    />
                )}
                name="RegistrationPlace"
              />
               {errors.RegistrationPlace && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      placeholder={t("Select Commercial Date")}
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
                name="CommercialDate"
              />
               {errors.CommercialDate && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
             </View>

             <View style={styles.TextInputContainer}>
              <Controller
                control={control}
                rules={{
                required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                  <Text style={styles.FileInputLabel}>Commercial Certificate File</Text>
                  <View style={styles.FileContainer}>
                   <TouchableOpacity style={styles.FileButton}>
                    <Text style={styles.FileText}>CHOOSE</Text>
                   </TouchableOpacity>
                  <TextInput
                    style={[styles.TextInputBox,{borderBottomLeftRadius:0,borderTopLeftRadius:0}]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder={t("No file selected")}
                    placeholderTextColor={"#979797"}
                  />
                  </View>
                   <Text style={styles.FileTypeText}>Supports file format: .doc, .docx, .png, .jpeg, .jpg, .bmp, .pdf</Text>
                 </>
                )}
                name="CommercialCertificateFile"
              />
               {errors.CommercialCertificateFile && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
              </View>
    
         </View>

         <View style={styles.BoxContainer}>
            
            <Text style={styles.LoginDetailsHeading}>Primary Contact Details</Text>
    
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
                name="PCFirstName"
              />
              {errors.PCFirstName && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                name="PCLastName"
              />
               {errors.PCLastName && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                name="PCEmail"
              />
               {errors.PCEmail && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                name="PCMobile"
              />
               {errors.PCMobile && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                name="PCDateOfBirth"
              />
               {errors.PCDateOfBirth && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      placeholder={t("Select Country")}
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
                      items={Genderitems}
                      setOpen={setGenderopen}
                      setValue={onChange}
                      setItems={setGenderitems}
                    />
                )}
                name="Country"
              />
               {errors.Country && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      open={Emirateopen}
                      value={value}
                      items={Emirateitems}
                      setOpen={setEmirateopen}
                      setValue={onChange}
                      setItems={setEmirateitems}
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
                 
                  <TextInput
                    style={styles.TextInputBox}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder={t("Emirates ID *: 123-1234-1234567-1")}
                    placeholderTextColor={"#979797"}
                  />
          
                )}
                name="PCEmiratesIDNumber"
              />
               {errors.PCEmiratesIDNumber && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      placeholder={t("Select Preferred Language")}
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
                      items={Genderitems}
                      setOpen={setGenderopen}
                      setValue={onChange}
                      setItems={setGenderitems}
                    />
                )}
                name="PreferredLanguage"
              />
               {errors.PreferredLanguage && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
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
                      placeholder={t("Select Preferred Contact Method")}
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
                      items={Genderitems}
                      setOpen={setGenderopen}
                      setValue={onChange}
                      setItems={setGenderitems}
                    />
                )}
                name="PreferredContactMethod"
              />
               {errors.PreferredContactMethod && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
             </View>
              
             <View style={styles.TextInputContainer}>
              <Controller
                control={control}
                rules={{
                required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                  <Text style={styles.FileInputLabel}>Upload Emirates ID</Text>
                  <View style={styles.FileContainer}>
                   <TouchableOpacity style={styles.FileButton}>
                    <Text style={styles.FileText}>CHOOSE</Text>
                   </TouchableOpacity>
                  <TextInput
                    style={[styles.TextInputBox,{borderBottomLeftRadius:0,borderTopLeftRadius:0}]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder={t("No file selected")}
                    placeholderTextColor={"#979797"}
                  />
                  </View>
                   <Text style={styles.FileTypeText}>Supports file format: .doc, .docx, .png, .jpeg, .jpg, .bmp, .pdf</Text>
                 </>
                )}
                name="UploadEmiratesID"
              />
               {errors.UploadEmiratesID && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
              </View>

              <View style={styles.TextInputContainer}>
              <Controller
                control={control}
                rules={{
                required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                  <Text style={styles.FileInputLabel}>Official Delegation letter</Text>
                  <View style={styles.FileContainer}>
                   <TouchableOpacity style={styles.FileButton}>
                    <Text style={styles.FileText}>CHOOSE</Text>
                   </TouchableOpacity>
                  <TextInput
                    style={[styles.TextInputBox,{borderBottomLeftRadius:0,borderTopLeftRadius:0}]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder={t("No file selected")}
                    placeholderTextColor={"#979797"}
                  />
                  </View>
                   <Text style={styles.FileTypeText}>Supports file format: .doc, .docx, .png, .jpeg, .jpg, .bmp, .pdf</Text>
                 </>
                )}
                name="OfficialDelegationletter"
              />
               {errors.OfficialDelegationletter && <Text style={styles.TextboxError}>{t('The field is required.')}</Text>}
              </View>
    
         </View>
     
        <View style={styles.ButtonContainer}>
          <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.LoginButton}>
            <Text style={styles.LoginButtonText}>{t('Submit')}</Text>
          </TouchableOpacity>
        </View>
   
  
         </ScrollView>
       
  

  );
};

const styles  = StyleSheet.create({

  Container:{
    flex:1,
    backgroundColor:"#fff",
    paddingVertical:12
  },
  TextInputContainer:{
   marginVertical:5,
   marginHorizontal:15,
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
    color:"#2e2e2e",
    flex:1
   
  },

  TextboxError:{
    color:"red",
    fontSize:10
  },
  ButtonContainer:{
   marginVertical:15,
   marginHorizontal:15
  },
  LoginButton:{
    padding:12,
    flexDirection:"row",
    backgroundColor:"#b73949",
    justifyContent:"center",
    borderRadius:5,
    
  },
  LoginButtonText:{
    textAlign:"center",
    fontSize:16,
    textAlignVertical:"center",
    color:"#fff"
  },

  BoxContainer:{
   marginVertical:5
  },
  LoginDetailsHeading:{
    textAlign:"left",
    fontSize:18,
    fontWeight:"600",
    color:"#2e2e2e",
    borderBottomWidth:0.6,
    borderBottomColor:"#d2d2d2",
    paddingHorizontal:15,
    lineHeight:35,
    marginBottom:10
  },
  FileInputLabel:{
    textAlign:"left",
    fontSize:11,
    fontWeight:"500",
    color:"#2e2e2e",
    marginBottom:5
  },
  FileText:{
    textAlign:"center",
    fontSize:11,
    fontWeight:"600",
    color:"#2e2e2e",
  },
  FileContainer:{
    width:"100%",
    display:"flex",
    flexDirection:"row",
    justifyContent:"flex-start",
    alignItems:"center"
  },
  FileButton:{
    paddingVertical:14.5,
    paddingHorizontal:25,
    borderBottomLeftRadius:5,
    borderTopLeftRadius:5,
    borderWidth:0.5,
    borderRightWidth:0.3,
    borderColor:"#b68a34",
  },
  FileTypeText:{
    textAlign:"left",
    fontSize:10,
    fontWeight:"600",
    color:"#d2d2d2",
    marginTop:5
  }
});

export default Organization;