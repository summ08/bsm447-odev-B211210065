import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import ListeEkran from '../ekranlar/ListeEkran';
import KaydedilenlerEkran from '../ekranlar/KaydedilenlerEkran';
import DetayEkran from '../ekranlar/DetayEkran';
import { COLORS } from '../theme/colors';
import { MainTabParamList, RootStackParamList } from '../types/breed';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();