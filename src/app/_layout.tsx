import { Stack } from 'expo-router';

export default function Layout( ) {
  return(
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#121212' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
        contentStyle: { backgroundColor: '#121212' },
      }}
    >
      <Stack.Screen
      name='index'
      options={{
        title:  "VibeList",
      }}
      />

      <Stack.Screen
      name='nova-tarefa'
      options={{
        title: "Nova Missão",
      }}
      />
    </Stack>
  );
};