import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Perfil</Text>
            </View>

            <View style={styles.avatarSection}>
                <View style={styles.avatarCircle}>
                    <Ionicons name="person" size={52} color="#4A8FD4" />
                </View>
                <Text style={styles.name}>João Felipe</Text>
                <Text style={styles.email}>joao161188@edu.unipar.br</Text>
            </View>

            <View style={styles.card}>
                <View style={styles.row}>
                    <Ionicons name="wallet-outline" size={20} color="#4A8FD4" />
                    <Text style={styles.rowLabel}>Carteira</Text>
                    <Text style={styles.rowValue}>R$ 0,00</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.row}>
                    <Ionicons name="star-outline" size={20} color="#4A8FD4" />
                    <Text style={styles.rowLabel}>Favoritos</Text>
                    <Text style={styles.rowValue}>0 moedas</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.row}>
                    <Ionicons name="notifications-outline" size={20} color="#4A8FD4" />
                    <Text style={styles.rowLabel}>Alertas</Text>
                    <Text style={styles.rowValue}>0 ativos</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#111424' },
    header: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
    },
    headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
    avatarSection: {
        alignItems: 'center',
        paddingVertical: 32,
        gap: 8,
    },
    avatarCircle: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: '#1E2235',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    name: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
    email: { color: '#8A8F9E', fontSize: 14 },
    card: {
        backgroundColor: '#1E2235',
        borderRadius: 16,
        marginHorizontal: 16,
        padding: 4,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 12,
    },
    rowLabel: { flex: 1, color: '#FFFFFF', fontSize: 15 },
    rowValue: { color: '#8A8F9E', fontSize: 14 },
    divider: { height: 1, backgroundColor: '#2A2F45', marginHorizontal: 16 },
});
