import { Stack } from 'expo-router';

export default function TaskLayout() {
  return (
    <Stack>
      <Stack.Screen name="create" options={{ title: 'Add Transaction' }} />
      <Stack.Screen name="[id]" options={{ title: 'Transaction Details' }} />
    </Stack>
  );
}
