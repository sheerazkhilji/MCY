import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {Image} from "react-native";
import { MainStackNavigator, ProjectsStackNavigator,ServiceStackNavigator,MenuStackNavigator } from "./StackNavigator";
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
const Tab = createBottomTabNavigator();
const BottomTabNavigator = () => {

function getTabBarVisible(route) {
    const routeName = getFocusedRouteNameFromRoute(route);
    const hideOnScreens = ['CustomerPulse','ChatBot','Search','LoginAndRegistration'];
    if(hideOnScreens.indexOf(routeName) > -1) return false;
    return true;

}

const {t, i18n} = useTranslation();
  return (
    <Tab.Navigator  backBehavior="none"  screenOptions={({ route }) => ({
          
          tabBarIcon: ({ focused, color}) => {

            if (route.name === 'Home'|| route.name === 'الرئيسية') {
            return focused ?<Image style={{width:25,height:25,aspectRatio:1}}source={require("../src/assets/ic_tab_home_selected.png")}/>:<Image style={{width:25,height:25,aspectRatio:1}}source={require("../src/assets/ic_tab_home.png")}/>;
            }
             else if (route.name === 'Services'||route.name === 'الخدمات') {
            
              return focused ?<Image style={{width:30,height:25}}source={require("../src/assets/ic_tab_service_selected.png")}/>:<Image style={{width:30,height:25}}source={require("../src/assets/ic_tab_service.png")}/>;

            }
            
            else if (route.name === 'Our Initiatives'||  route.name ==='مبادراتنا') {
          
              return focused ?<Image style={{width:25,height:25,aspectRatio:1}}source={require("../src/assets/ic_tab_initiatives_selected.png")}/>:<Image style={{width:25,height:25,aspectRatio:1}}source={require("../src/assets/ic_tab_initiatives.png")}/>;

            }

            else if (route.name === 'Menu'|| route.name === 'قائمة') {

              return focused ?<Image style={{width:25,height:25,aspectRatio:1}}source={require("../src/assets/ic_tab_settings_selected.png")}/>:<Image style={{width:25,height:25,aspectRatio:1}}source={require("../src/assets/ic_tab_settings.png")}/>;

            }
            
          },
          
          headerShown:false,
        })}
        
         tabBarOptions={{
          style:{height:"10%"},
          activeTintColor: '#B68A35',
          inactiveTintColor: '#000',
          keyboardHidesTabBar: true,
          tabStyle:{borderTopWidth:.2,borderTopColor:"#000"},
          labelStyle:{fontSize:12}
          
        }}>
      <Tab.Screen name={t("Home")} component={MainStackNavigator}   options={({ route }) => ({tabBarVisible: getTabBarVisible(route)})}  />
      <Tab.Screen name={t("Services")} component={ServiceStackNavigator} options={({ route }) => ({ tabBarVisible: getTabBarVisible(route)})}  />
      <Tab.Screen name={t("Our Initiatives")} component={ProjectsStackNavigator} options={({ route }) => ({ tabBarVisible: getTabBarVisible(route)})}   />
      <Tab.Screen name={t("Menu")} component={MenuStackNavigator}  options={({ route }) => ({ tabBarVisible: getTabBarVisible(route)})}/>

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;