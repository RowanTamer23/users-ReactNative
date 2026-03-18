import { createStackNavigator } from "@react-navigation/stack";
import UsersScreen from "../Screens/UsersScreen";
import DetailsScreen from "../Screens/DetailsScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerTintColor: "#900" }}>
      <Stack.Screen
        name="users"
        component={UsersScreen}
        options={{ title: "User List" }}
      />
      <Stack.Screen
        name="details"
        component={DetailsScreen}
        options={{ title: "Profile" }}
      />
    </Stack.Navigator>
  );
}
