import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import ListeEkran from '../ekranlar/ListeEkran';
import KaydedilenlerEkran from '../ekranlar/KaydedilenlerEkran';
import DetayEkran from '../ekranlar/DetayEkran';
import { renkler } from '../theme/renkler';
import { MainTabParamList, RootStackParamList } from '../types/breed';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerStyle: {
                    backgroundColor: function MainTabs() {
                        return (
                            <Tab.Navigator
                                screenOptions={({ route }) => ({
                                    headerStyle: { backgroundColor: renkler.primary },
                                    headerTintColor: renkler.white,
                                    headerTitleStyle: { fontWeight: '800', fontSize: 18 },
                                    headerShadowVisible: false,
                                    tabBarActiveTintColor: renkler.accent,
                                    tabBarInactiveTintColor: renkler.textSecondary,
                                    tabBarStyle: {
                                        backgroundColor: function MainTabs() {
                                            return (
                                                <Tab.Navigator
                                                    screenOptions={({ route }) => ({
                                                        headerStyle: { backgroundColor: renkler.primary },
                                                        headerTintColor: renkler.white,
                                                        headerTitleStyle: { fontWeight: '800', fontSize: 18 },
                                                        headerShadowVisible: false,
                                                        tabBarActiveTintColor: renkler.accent,
                                                        tabBarInactiveTintColor: renkler.textSecondary,
                                                        tabBarStyle: {
                                                            backgroundColor: renkler.surface,
                                                            borderTopColor: renkler.border,
                                                            borderTopWidth: 1,
                                                            height: 62,
                                                            paddingBottom: 8,
                                                            paddingTop: 6,
                                                        },
                                                        tabBarLabelStyle: {
                                                            fontSize: 12,
                                                            fontWeight: '700',
                                                        },
                                                        tabBarIcon: ({ color, size, focused }) => {
                                                            const iconName =
                                                                route.name === 'Liste'
                                                                    ? focused
                                                                        ? 'paw'
                                                                        : 'paw-outline'
                                                                    : focused
                                                                        ? 'bookmark'
                                                                        : 'bookmark-outline';.surface,
                                        borderTopColor: renkler.border,
                                        borderTopWidth: 1,
                                        height: 62,
                                        paddingBottom: 8,
                                        paddingTop: 6,
                                    },
                                    tabBarLabelStyle: {
                                        fontSize: 12,
                                        fontWeight: '700',
                                    },
                                    tabBarIcon: ({ color, size, focused }) => {
                                        const iconName =
                                            route.name === 'Liste'
                                                ? focused
                                                    ? 'paw'
                                                    : 'paw-outline'
                                                : focused
                                                    ? 'bookmark'
                                                    : 'bookmark-outline';.primary },
                headerTintColor: function MainTabs() {
                    return (
                        <Tab.Navigator
                            screenOptions={({ route }) => ({
                                headerStyle: { backgroundColor: renkler.primary },
                                headerTintColor: renkler.white,
                                headerTitleStyle: { fontWeight: '800', fontSize: 18 },
                                headerShadowVisible: false,
                                tabBarActiveTintColor: renkler.accent,
                                tabBarInactiveTintColor: renkler.textSecondary,
                                tabBarStyle: {
                                    backgroundColor: renkler.surface,
                                    borderTopColor: renkler.border,
                                    borderTopWidth: 1,
                                    height: 62,
                                    paddingBottom: 8,
                                    paddingTop: 6,
                                },
                                tabBarLabelStyle: {
                                    fontSize: 12,
                                    fontWeight: '700',
                                },
                                tabBarIcon: ({ color, size, focused }) => {
                                    const iconName =
                                        route.name === 'Liste'
                                            ? focused
                                                ? 'paw'
                                                : 'paw-outline'
                                            : focused
                                                ? 'bookmark'
                                                : 'bookmark-outline';.white,
                headerTitleStyle: { fontWeight: '800', fontSize: 18 },
                headerShadowVisible: false,
                tabBarActiveTintColor: renkler.accent,
                tabBarInactiveTintColor: renkler.textSecondary,
                tabBarStyle: {
                    backgroundColor: renkler.surface,
                    borderTopColor: renkler.border,
                    borderTopWidth: 1,
                    height: 62,
                    paddingBottom: 8,
                    paddingTop: 6,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '700',
                },
                tabBarIcon: ({ color, size, focused }) => {
                    const iconName =
                        route.name === 'Liste'
                            ? focused
                                ? 'paw'
                                : 'paw-outline'
                            : focused
                                ? 'bookmark'
                                : 'bookmark-outline';

return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
                                component={ListeEkran}
        options={{ title: 'Köpek Irklarý (R–Z)', tabBarLabel: 'Liste' }}
      />
                            <Tab.Screen
        name="Kaydedilenler"
                                component={KaydedilenlerEkran}
        options={{ title: 'Kaydedilenler', tabBarLabel: 'Kaydedilenler' }}
      />
    </Tab.Navigator >
  );
                }
                export default function AppNavigator() {
  return (
      <NavigationContainer>
          <Stack.Navigator
              screenOptions={{
                  headerStyle: { backgroundColor: renkler.primary },
                  headerTintColor: renkler.white,
                  headerTitleStyle: { fontWeight: '800', fontSize: 18 },
                  headerShadowVisible: false,
              }}
          >
              <Stack.Screen
                  name="MainTabs"
                  component={MainTabs}
                  options={{ headerShown: false }}
              />
              <Stack.Screen
                  name="Detay"
                  component={DetayEkran}
                  options={{ title: 'Irk Detayý' }}
              />
          </Stack.Navigator>
      </NavigationContainer>
  );
                    }