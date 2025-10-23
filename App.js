import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import Home from "./screen/auth/Home";
import MenuItem from "./components/MenuItem";
import Login from "./screen/auth/Login";
import Register from "./screen/auth/Register";
import UpdateLocation from "./screen/auth/UpdateLocation";
import Central from "./screen/auth/DataSheets/Central";
import East from "./screen/auth/DataSheets/East";
import North_East from "./screen/auth/DataSheets/North_East";
import North from "./screen/auth/DataSheets/North";
import West from "./screen/auth/DataSheets/West";
import Dashboard from './screen/auth/Dashboard'
import Users from './screen/auth/Users'
import DeliveryEvidence from './screen/auth/DeliveryEvidence'
import DeliveryUpdate from './screen/auth/DeliveryUpdate'
import CusMain from './screen/auth/CusMain'
import TeamLogins from './screen/auth/TeamLogins'
import Payment from './screen/auth/Payment'
import Evidence from './screen/auth/Evidence'
import Contact from './screen/auth/Contact'
import AppInfo from './screen/auth/AppInfo'
import FAQ from './screen/auth/FAQ'
import TeamMain from './screen/auth/TeamMain'
import DatasheetDash from './screen/auth/DatasheetDash'
import Off from './screen/auth/DataSheets/Off'
import DeliveryReport from './screen/auth/DeliveryReport'
import OffSheet from './screen/auth/OffSheet'
import AdminLogin from './screen/auth/AdminLogin'
import AdminHome from './screen/auth/AdminHome'
import Customers from './screen/auth/Customers'
import ClearEvidence from './screen/auth/ClearEvidence'
import AdminPayments from './screen/auth/AdminPayments'
import AdminUserSelectForAdd from './screen/auth/AdminUserSelectForAdd'
import AdminLocationAdd from './screen/auth/AdminLocationAdd'
import AdminLocationEdit from './screen/auth/AdminLocationEdit'
import AdminUserSelectForEdit from './screen/auth/AdminUserSelectForEdit'
import JobsDashboard from './screen/auth/JobsDashboard'
import AddMoreCages from './screen/auth/AddMoreCages'
import SelectCagePopup from './screen/auth/SelectCagePopup'
import SelectCagePopupForAdd from './screen/auth/SelectCagePopupForAdd'
import ChatScreen from './screen/auth/ChatScreen'
import AdminChatSelect from './screen/auth/AdminChatSelect'
import AdminChatting from './screen/auth/AdminChatting'
import CreateAnnouncement from './screen/auth/CreateAnnouncement'
import Announcements from './screen/auth/Announcements'
import ManageAccount from './screen/auth/ManageAccount'
import AdminAddOff from './screen/auth/AdminAddOff'
import AdminUserSelectForAddOff from './screen/auth/AdminUserSelectForAddOff'
import PendingLocations from './screen/auth/PendingLocations'
import ClearLocations from './screen/auth/ClearLocations'
import SubmissionTime from './screen/auth/SubmissionTime'
import Algorithm from './screen/auth/Algorithm'
import Map from './screen/auth/Map'
import All from './screen/auth/DataSheets/All'
import SelectCustomersForBill from './screen/auth/SelectCustomersForBill'
import BillView from './screen/auth/BillView'
import ClearWorkingdays from './screen/auth/ClearWorkingdays'
import { Colors } from "react-native/Libraries/NewAppScreen";




const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{headerShown: false,headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="MenuItem" component={MenuItem} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Login" component={Login} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Register" component={Register} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="TeamLogins" component={TeamLogins} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Users" component={Users} options={{title:"",headerTintColor: "black"}}/>
      <Stack.Screen name="DeliveryEvidence" component={DeliveryEvidence} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="CusMain" component={CusMain} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Off" component={Off} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="UpdateLocation" component={UpdateLocation} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="DeliveryUpdate" component={DeliveryUpdate} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="Payment" component={Payment} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="Evidence" component={Evidence} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="Contact" component={Contact} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="AppInfo" component={AppInfo} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="FAQ" component={FAQ} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="TeamMain" component={TeamMain} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="DatasheetDash" component={DatasheetDash} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Central" component={Central} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="East" component={East} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="North_East" component={North_East} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="North" component={North} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="West" component={West} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="DeliveryReport" component={DeliveryReport} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="OffSheet" component={OffSheet} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminLogin" component={AdminLogin} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="AdminHome" component={AdminHome} options={{title: "",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Customers" component={Customers} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="ClearEvidence" component={ClearEvidence} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminPayments" component={AdminPayments} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminUserSelectForAdd" component={AdminUserSelectForAdd} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminLocationAdd" component={AdminLocationAdd} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminLocationEdit" component={AdminLocationEdit} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminUserSelectForEdit" component={AdminUserSelectForEdit} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="JobsDashboard" component={JobsDashboard} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="AddMoreCages" component={AddMoreCages} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="SelectCagePopup" component={SelectCagePopup} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="SelectCagePopupForAdd" component={SelectCagePopupForAdd} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="ChatScreen" component={ChatScreen} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminChatSelect" component={AdminChatSelect} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="AdminChatting" component={AdminChatting} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="CreateAnnouncement" component={CreateAnnouncement} options={{title:"",headerTransparent: true,headerTintColor: "black",}}/>
      <Stack.Screen name="Announcements" component={Announcements} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="ManageAccount" component={ManageAccount} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminAddOff" component={AdminAddOff} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="AdminUserSelectForAddOff" component={AdminUserSelectForAddOff} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="PendingLocations" component={PendingLocations} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="ClearLocations" component={ClearLocations} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="SubmissionTime" component={SubmissionTime} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="Algorithm" component={Algorithm} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="Map" component={Map} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="All" component={All} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="SelectCustomersForBill" component={SelectCustomersForBill} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="BillView" component={BillView} options={{title:"",headerTintColor: "black",}}/>
      <Stack.Screen name="ClearWorkingdays" component={ClearWorkingdays} options={{title:"",headerTintColor: "black",}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

