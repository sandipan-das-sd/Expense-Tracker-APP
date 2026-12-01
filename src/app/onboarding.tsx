import { Text,View,StyleSheet,FlatList,Animated } from "react-native";
export default function Onboarding() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the Onboarding Screen</Text>
      <Text style={styles.subtitle}>Expense Tracker</Text>
    </View>
  );


}
  const styles=StyleSheet.create({
    container:{
      flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#fff',
    },
    title:{
      fontSize:24,
      fontWeight:'bold',
        marginBottom:10,
    },
    subtitle:{
      fontSize:16,
      color:'#666',
    },
  });