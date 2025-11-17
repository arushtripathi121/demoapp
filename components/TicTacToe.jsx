import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const TicTacToe = () => {

    const [arr, setArr] = useState(['-', '-', '-', '-', '-', '-', '-', '-', '-']);
    const [turn, setTurn] = useState(1);
    const [message, setMessage] = useState('');
    const [completed, setCompleted] = useState(false);

    const check = (arr) => {
        const wins = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        for (let [a, b, c] of wins) {
            if (arr[a] !== '-' && arr[a] === arr[b] && arr[b] === arr[c]) {
                return true;
            }
        }

        return false;
    };


    const game = (idx) => {

        if (completed) return;

        const newArr = [...arr];

        if (newArr[idx] !== '-') return;

        const currentPlayer = turn;

        if (currentPlayer === 1) {
            newArr[idx] = 'X';
            setTurn(2);
        } else {
            newArr[idx] = 'O';
            setTurn(1);
        }

        if (check(newArr)) {
            setCompleted(true);

            if (currentPlayer === 1) {
                setMessage("Player 1 wins");
            } else {
                setMessage("Player 2 wins");
            }
        }

        setArr(newArr);
    };

    const reset = () => {
        const newArr = ['-', '-', '-', '-', '-', '-', '-', '-', '-'];
        setArr(newArr);
        setCompleted(false);
        setTurn(1);
    }


    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Tic Tac Toe</Text>

            <View style={styles.player_details_container}>
                <Text style={styles.player_details_text}>Player 1: X</Text>
                <Text style={styles.player_details_text}>Player 2: O</Text>
            </View>

            {!completed ? <View style={styles.grid}>
                {
                    arr.map((el, idx) => (
                        <TouchableOpacity onPress={() => game(idx)} style={styles.cell} key={idx}>
                            <Text style={styles.cell_text}>{el}</Text>
                        </TouchableOpacity>
                    ))
                }
            </View> :
                message.length > 0 &&
                <View style={styles.result_container}>
                    <Text style={styles.result_text}>{message}</Text>
                </View>
            }

            <TouchableOpacity style={styles.reset_btn} onPress={() => reset()}>
                <Text style={styles.reset_btn_text}>Reset Game</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        gap: 40
    },
    player_details_container: {

    },
    player_details_text: {
        fontSize: 20,
        letterSpacing: 10,
        fontFamily: 'serif',
        fontWeight: 600,
        color: '#FFFFFF'
    },
    heading: {
        fontSize: 48,
        marginTop: 50,
        fontFamily: 'serif',
        fontWeight: 'semibold',
        letterSpacing: 8,
        color: '#FFFFFF'
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: 300,
        height: 300,
    },
    cell: {
        flexDirection: 'column',
        width: 100,
        height: 100,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#FFFFFF',
    },
    cell_text: {
        fontSize: 22,
        color: '#FFFFFF',
    },
    result_container: {
        width: 300,
        height: 300,
        margintop: 30,
        borderWidth: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    },
    result_text: {
        fontSize: 20,
        fontFamily: 'serif',
        color: '#FFFFFF'
    },
    reset_btn: {
        paddingHorizontal: 30,
        paddingVertical: 5,
        backgroundColor: '#2979FF',
        borderRadius: 40,
    },
    reset_btn_text: {
        fontSize: 22,
        color: 'white',
        fontFamily: 'serif',
        fontWeight: 800,
    }
})

export default TicTacToe