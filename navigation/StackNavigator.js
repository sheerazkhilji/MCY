import React from "react";
import {createStackNavigator,CardStyleInterpolators} from '@react-navigation/stack';
import Home from "../screens/Home";
import About from "../screens/About";
import Projects from "../screens/Projects";
import Service from "../screens/Service";
import Menu from "../screens/Menu";
import AdvancedSearch from "../screens/AdvancedSearch";
import SubProject from "../screens/SubProject";
import News from "../screens/News";
import SubNews from "../screens/SubNews";
import Event from "../screens/Event";
import SubEvent from "../screens/SubEvent";
import ServiceRequest from "../screens/ServiceRequest";
import MyRequests from "../screens/MyRequests";
import ServiceDetails from "../screens/ServiceDetails";
import CustomerPulse from "../screens/CustomerPulse";
import ChatBot from "../screens/ChatBot";
import PageWebView from "../screens/PageWebView";
import Search from "../screens/Search";
import Login from "../screens/Login";
import Individual from "../screens/Individual";
import Organization from "../screens/Organization";
import UAEPassWebView from "../screens/UAEPassWebView";


const Stack = createStackNavigator();


const LoginStackNavigator = () => {
  return (
    <Stack.Navigator  screenOptions={{cardStyleInterpolator:CardStyleInterpolators.forVerticalIOS}}>
      <Stack.Screen name="Login"  component={Login} options={{headerTitle:"Login for Individual and Organization",headerTitleStyle:{fontSize:16}}} />
      <Stack.Screen name="Individual"  component={Individual} options={{headerTitle:"Individual Registration",headerTitleStyle:{fontSize:16}}} />
      <Stack.Screen name="Organization"  component={Organization} options={{headerTitle:"Organization Registration",headerTitleStyle:{fontSize:16}}} />
      <Stack.Screen name="UAEPassWebView"  component={UAEPassWebView} options={{headerTitle:"Login to UAE PASS",headerTitleStyle:{fontSize:16}}} />
    </Stack.Navigator>
  );
}

const MainStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="LoginAndRegistration" screenOptions={{headerShown:false, cardStyleInterpolator:CardStyleInterpolators.forVerticalIOS}}>
      <Stack.Screen name="Home"  component={Home} />
      <Stack.Screen name="About" component={About}/>    
      <Stack.Screen  name="AdvancedSearch" component={AdvancedSearch} /> 
      <Stack.Screen  name="ServiceDetails" component={ServiceDetails} />   
      <Stack.Screen name="SubNews" component={SubNews}/>
      <Stack.Screen name="SubEvent" component={SubEvent}/> 
      <Stack.Screen  name="SubProject" component={SubProject} /> 
      <Stack.Screen  name="CustomerPulse" component={CustomerPulse} />
      <Stack.Screen  name="ChatBot" component={ChatBot} />
      <Stack.Screen  name="PageWebView" component={PageWebView} />
      <Stack.Screen  name="ServiceRequest" component={ServiceRequest} />
      <Stack.Screen  name="Search" component={Search} />
      <Stack.Screen  name="LoginAndRegistration" component={LoginStackNavigator} />
    </Stack.Navigator>
  );
}

const ProjectsStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown:false, cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS}}>
      <Stack.Screen  name="Projects" component={Projects} />
      <Stack.Screen  name="AdvancedSearch" component={AdvancedSearch} />
      <Stack.Screen  name="SubProject" component={SubProject} /> 
      <Stack.Screen  name="ServiceRequest" component={ServiceRequest} />
      <Stack.Screen  name="ServiceDetails" component={ServiceDetails} />
      <Stack.Screen  name="CustomerPulse" component={CustomerPulse} />
      <Stack.Screen  name="PageWebView" component={PageWebView} />
      <Stack.Screen  name="Search" component={Search} />
    </Stack.Navigator>
  );
}
const ServiceStackNavigator = () => {
  return (
    <Stack.Navigator  screenOptions={{headerShown:false, cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS}}>
      <Stack.Screen  name="Service" component={Service}/>
      <Stack.Screen  name="AdvancedSearch" component={AdvancedSearch} />
      <Stack.Screen  name="ServiceRequest" component={ServiceRequest} />
      <Stack.Screen  name="MyRequests" component={MyRequests} />
      <Stack.Screen  name="ServiceDetails" component={ServiceDetails} />
      <Stack.Screen  name="CustomerPulse" component={CustomerPulse} />
      <Stack.Screen  name="PageWebView" component={PageWebView} />
      <Stack.Screen  name="Search" component={Search} />
    </Stack.Navigator>
  );
  }

const MenuStackNavigator = () => {
  return (
    <Stack.Navigator  screenOptions={{headerShown:false, cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS}}>
      <Stack.Screen  name="Menu" component={Menu} />
      <Stack.Screen  name="AdvancedSearch" component={AdvancedSearch} />
      <Stack.Screen name="About" component={About}/>  
      <Stack.Screen name="News" component={News}/>  
      <Stack.Screen name="SubNews" component={SubNews}/>  
      <Stack.Screen name="Event" component={Event}/>  
      <Stack.Screen name="SubEvent" component={SubEvent}/>  
      <Stack.Screen name="MyRequests" component={MyRequests} />
      <Stack.Screen name="ServiceRequest" component={ServiceRequest} />
      <Stack.Screen  name="ServiceDetails" component={ServiceDetails} />
      <Stack.Screen  name="CustomerPulse" component={CustomerPulse} />
      <Stack.Screen  name="PageWebView" component={PageWebView} />
      <Stack.Screen  name="Search" component={Search} />
    </Stack.Navigator>
  );
}

export { MainStackNavigator, ProjectsStackNavigator,ServiceStackNavigator,MenuStackNavigator,LoginStackNavigator};