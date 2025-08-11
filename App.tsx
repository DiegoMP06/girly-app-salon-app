import './global.css';

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import MenuButton from './src/components/MenuButton';
import { AuthProvider } from './src/context/AuthContext';
import { Pages } from './src/types';
import HomeView from "./src/views/HomeView";
import LoadingView from './src/views/LoadingView';
import MenuView from './src/views/MenuView';
import DashboardView from './src/views/admin/DashboardView';
import EditServiceView from './src/views/admin/EditServiceView';
import NewServiceView from './src/views/admin/NewServiceView';
import ServiceDetailsView from './src/views/admin/ServiceDetailsView';
import ServicesView from './src/views/admin/ServicesView';
import AppointmentDateView from './src/views/appointments/AppointmentDateView';
import NewAppointmentView from './src/views/appointments/NewAppointmentView';
import ServiceDetailsFromUserView from './src/views/appointments/ServiceDetailsFromUserView';
import ServicesAppointmentView from './src/views/appointments/ServicesAppointmentView';
import ForgotPasswordView from './src/views/auth/ForgotPasswordView';
import LoginView from "./src/views/auth/LoginView";
import RegisterView from "./src/views/auth/RegisterView";
import EditProfileView from './src/views/profile/EditProfileView';

const Stack = createStackNavigator<Pages>();
const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="Loading"
            >
              <Stack.Screen
                name="Loading"
                component={LoadingView}
                options={{ headerShown: false }}
              />

              <Stack.Group screenOptions={{
                headerStyle: {
                  backgroundColor: "#881337",
                },
                headerTintColor: "#fff",
                headerTitleStyle: {
                  fontWeight: "bold",
                },
                headerTitleAlign: "center",
              }}>
                <Stack.Screen
                  name="Login"
                  component={LoginView}
                  options={{ title: "Iniciar Sesión" }}
                />
                <Stack.Screen
                  name="Register"
                  component={RegisterView}
                  options={{ title: "Registrarse" }}
                />
                <Stack.Screen
                  name="ForgotPassword"
                  component={ForgotPasswordView}
                  options={{ title: "Restablecer Contraseña" }}
                />
              </Stack.Group>

              <Stack.Group screenOptions={{
                headerTitleStyle: {
                  color: '#881337',
                  fontWeight: 'bold',
                },
                headerStyle: {
                  backgroundColor: '#ffe4e6',
                },
                headerTitleAlign: 'center',
                headerRight: () => (<MenuButton />),
                headerTintColor: '#881337',
              }}>
                <Stack.Group>
                  <Stack.Screen
                    name="Home"
                    component={HomeView}
                    options={{ title: "Mis Citas", headerBackImage: () => null }}
                  />

                  <Stack.Screen
                    name="ServicesAppointment"
                    component={ServicesAppointmentView}
                    options={{ title: "Selecciona los Servicios" }}
                  />

                  <Stack.Screen
                    name="AppointmentDate"
                    component={AppointmentDateView}
                    options={{ title: "Fecha y Hora" }}
                  />

                  <Stack.Screen
                    name="NewAppointment"
                    component={NewAppointmentView}
                    options={{ title: "Nueva Cita" }}
                  />
                </Stack.Group>

                <Stack.Group>
                  <Stack.Screen
                    name="Dashboard"
                    component={DashboardView}
                    options={{ title: "Dashboard", headerBackImage: () => null }}
                  />
                  <Stack.Screen
                    name="Services"
                    component={ServicesView}
                    options={{ title: "Servicios" }}
                  />
                  <Stack.Screen
                    name="NewService"
                    component={NewServiceView}
                    options={{ title: "Nuevo Servicio" }}
                  />
                  <Stack.Screen
                    name="EditService"
                    component={EditServiceView}
                    options={{ title: "Editar Servicio" }}
                  />
                </Stack.Group>

                <Stack.Group>
                  <Stack.Screen
                    name="Profile"
                    component={EditProfileView}
                    options={{ title: "Mi Perfil", headerBackImage: () => null }}
                  />
                </Stack.Group>
              </Stack.Group>

              <Stack.Group screenOptions={{ headerShown: false, presentation: 'modal' }}>
                <Stack.Screen
                  name="ServiceDetailsFromUser"
                  component={ServiceDetailsFromUserView}
                />

                <Stack.Screen
                  name="ServiceDetails"
                  component={ServiceDetailsView}
                />
              </Stack.Group>

              <Stack.Group screenOptions={{ headerShown: false, presentation: 'modal' }} >
                <Stack.Screen
                  name="Menu"
                  component={MenuView}
                />
              </Stack.Group>
            </Stack.Navigator>
          </NavigationContainer>
        </AuthProvider>
      </QueryClientProvider>
      <Toast />
    </>
  );
}

export default App;
