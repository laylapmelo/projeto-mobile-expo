import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
    label: string;
    onPress?: () => void;
};

export default function Button({label, onPress}: Props){
    
    return(
        <View style = {styles.buttonContainer}>
            <Pressable style = {[styles.button,]} onPress={onPress}>
                <Text style = {styles.buttonLabel}>{label}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    buttonContainer:{
        width:290,
        height:68,
        marginHorizontal: 20,
        alignItems: "center",
        justifyContent: "center",
        padding:3,
    },
    smallButtonContainer:{
        width: 100,
        height:50,
        marginHorizontal: 20,
        alignItems: "center",
        justifyContent: "center",
        padding:3,
    },
    button:{
        borderRadius: 10,
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        backgroundColor: "#00d9ff",
        borderWidth: 2,
        borderColor: "#009AC2",
        shadowColor: "#000",
        shadowOffset: {
            width: 5,
            height: 8,
        },
        shadowOpacity: 0.8,
        shadowRadius: 8,
        elevation: 12,
    },
    buttonLabel:{
        color: "#FFFFFF",
        fontSize: 16,
        
    },
    buttonIcon:{
        paddingRight:8,
    }
});