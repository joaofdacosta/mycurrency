import { StatusBar } from 'expo-status-bar';
import { Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Logo from "../assets/logo.png";
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons'

export default function LoginScreen({navigation}) {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [token, setToken] = useState(null);

async function handleLogin() {
    try {
        const res = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                username: email.trim(), 
                password: password,
                expiresInMins: 30 
            }),
            credentials: 'include',
        });
        
        const data = await res.json();
        
        if (data.accessToken) {
            setToken(data.accessToken);
            navigation.navigate('Home', { token: data.accessToken, user: data });
        }
    } catch (error) {
        console.error('Erro ao fazer login:', error);
    }
}

    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <StatusBar style="auto" />
            <Image source={Logo} style={styles.logo} />
            <View>
                <Text style={styles.textlogo}>
                    <Text style={styles.textlogoWhite}>My</Text>
                    <Text style={styles.textlogoBlue}>Currency</Text>
                </Text>
            </View>
            <View style={styles.form}>
                <TextInput style={styles.input}
                placeholder="Usuário"
                placeholderTextColor='#FFF'
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}/>
                <View style={styles.passwordContainer}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholderTextColor= '#FFF'
                        placeholder="Senha"
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity 
                        style={styles.eyeIcon}
                        onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons
                            name={showPassword ? "eye-outline" : "eye-off-outline"}
                            size={22}
                            color="#666"
                        />
                    </TouchableOpacity>

                </View>
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Entrar</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.textlink}>Esqueci a Senha</Text>
            <Text style={styles.textlink}>Criar Conta</Text>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F1521',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
        paddingHorizontal: 32,
    },
    header: {
        alignItems: 'center',
        gap: 12,
    },
    logo: {
        width: 140,
        height: 140,
    },
    textlogo: {
        fontSize: 34,
        fontWeight: 'bold',
    },
    textlogoWhite: {
        color: '#CCCCCC',
        fontSize: 34,
        fontWeight: 'bold',
    },
    textlogoBlue: {
        color: '#4A8FD4',
        fontSize: 34,
        fontWeight: 'bold',
    },
    form: {
        width: '100%',
        gap: 16,
    },
    input: {
        backgroundColor: '#1E2431',
        borderRadius: 14,
        padding: 16,
        color: '#FFF',
        fontSize: 16,
        height: 54,
        
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E2431',
        borderRadius: 14,
    },
    passwordInput: {
        flex: 1,
        padding: 16,
        color: '#FFF',
        fontSize: 16,
        height: 54,
    },
    eyeIcon: {
        paddingHorizontal: 16,
    },
    button: {
        backgroundColor: '#4A8FD4',
        borderRadius: 14,
        padding: 18,
        alignItems: 'center',
        marginTop: 4,
        height: 54,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '600',
    },
    textlink: {
        color: '#4A8FD4',
        fontSize: 16,
    },
});