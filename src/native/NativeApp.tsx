import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home, Users, Layers, Utensils, DollarSign, Package, ClipboardList } from "lucide-react-native";

import DashboardScreen from "./screens/DashboardScreen";
import AnimalsScreen from "./screens/AnimalsScreen";
import LotsScreen from "./screens/LotsScreen";
import DietsScreen from "./screens/DietsScreen";
import FinancialScreen from "./screens/FinancialScreen";
import InventoryScreen from "./screens/InventoryScreen";
import TasksScreen from "./screens/TasksScreen";

export type RootTabParamList = {
  Dashboard: undefined;
  Animals: undefined;
  Lots: undefined;
  Diets: undefined;
  Financial: undefined;
  Inventory: undefined;
  Tasks: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function NativeApp() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,
          tabBarActiveTintColor: "#0f172a",
          tabBarInactiveTintColor: "#64748b",
          tabBarStyle: { backgroundColor: "#ffffff", borderTopColor: "#e2e8f0" },
          headerStyle: { backgroundColor: "#ffffff" },
          headerTitleStyle: { color: "#0f172a" },
          tabBarIcon: ({ color, size }) => {
            const iconProps = { color, size };
            switch (route.name) {
              case "Dashboard":
                return <Home {...iconProps} />;
              case "Animals":
                return <Users {...iconProps} />;
              case "Lots":
                return <Layers {...iconProps} />;
              case "Diets":
                return <Utensils {...iconProps} />;
              case "Financial":
                return <DollarSign {...iconProps} />;
              case "Inventory":
                return <Package {...iconProps} />;
              case "Tasks":
                return <ClipboardList {...iconProps} />;
              default:
                return null;
            }
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: "Dashboard" }} />
        <Tab.Screen name="Animals" component={AnimalsScreen} options={{ title: "Animais" }} />
        <Tab.Screen name="Lots" component={LotsScreen} options={{ title: "Lotes" }} />
        <Tab.Screen name="Diets" component={DietsScreen} options={{ title: "Dietas" }} />
        <Tab.Screen name="Financial" component={FinancialScreen} options={{ title: "Financeiro" }} />
        <Tab.Screen name="Inventory" component={InventoryScreen} options={{ title: "Estoque" }} />
        <Tab.Screen name="Tasks" component={TasksScreen} options={{ title: "Tarefas" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
