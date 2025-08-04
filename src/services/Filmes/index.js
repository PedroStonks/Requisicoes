import React, { useState } from "react";

import { Text, View, Image, StyleSheet, TouchableOpacity, Modal } from "react-native";
import Modal_Filmes from '../Modal_Filmes';

export default function Filmes({data}) {
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <View>
            <View style={styles.card}>
                <Text>{data.nome}</Text>
                <Image style={styles.capa} source={{ uri: data.foto }}></Image>

                </View>



                <View style={styles.areaBotao}>
                    <TouchableOpacity style={styles.botao} onPress={() => setModalVisible(true)}>
                        <Text style={styles.textoBotao}> Ver mais </Text>
                    </TouchableOpacity>
                </View>

                <View>
                <Modal animationType="slide" visible={modalVisible} transparent={true}>
                    <Modal_Filmes filme={data} voltar={() => setModalVisible(false)} />
                </Modal>
                </View>

            </View>

        
    )
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#a6a6a6',
        margin: 15,
        elevation: 2,
        borderRadius: 10
    },

    capa: {
        height: 300,
        zIndex: 2,
        borderRadius:10
    },

    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        padding: 15
    },

    areaBotao: {
        alignItems: 'flex-end',
        marginTop: -45,
        marginRight:19,
        

    },

    botao: {
        width: 100,
        backgroundColor: '#000',
        padding: 5,
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        borderBottomRightRadius:8,
        borderTopRightRadius:8,
        opacity: 0.8
    },

    textoBotao: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
        textAlign: 'center'
    }

})





