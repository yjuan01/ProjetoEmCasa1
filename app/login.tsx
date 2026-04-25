import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
} from 'react-native';
import { useAuth } from './contexts/AuthContext';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    const success = await login(email, password);
    if (success) {
      // @ts-ignore
      router.replace('/(tabs)/index');
    } else {
      Alert.alert('Erro', 'Credenciais inválidas');
    }
  };

  return (
    <View style={styles.outerContainer}>
      {/* Fundo texturizado */}
      <View style={styles.bgTexture} />

      {/* Card de madeira */}
      <View style={styles.card}>

        {/* Pregos nos cantos */}
        <View style={[styles.nail, styles.nailTL]} />
        <View style={[styles.nail, styles.nailTR]} />
        <View style={[styles.nail, styles.nailBL]} />
        <View style={[styles.nail, styles.nailBR]} />

        {/* Faixa dourada no topo */}
        <View style={styles.topAccent} />

        {/* Cabeçalho */}
        <View style={styles.brand}>
          <Text style={styles.titleMain}>Bem-vindo</Text>
          <Text style={styles.titleSub}>FAÇA SEU LOGIN</Text>
        </View>

        {/* Divisor */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerIcon}>✦</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Campo E-mail */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>E-MAIL</Text>
          <TextInput
            style={[styles.input, emailFocused && styles.inputFocused]}
            placeholder="seu@email.com"
            placeholderTextColor="#6b4a28"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
          />
        </View>

        {/* Campo Senha */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>SENHA</Text>
          <TextInput
            style={[styles.input, passwordFocused && styles.inputFocused]}
            placeholder="••••••••"
            placeholderTextColor="#6b4a28"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
          />
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>⟶  ENTRAR</Text>
        </TouchableOpacity>

        {/* Link para cadastro */}
        <TouchableOpacity
          style={styles.registerLink}
          // @ts-ignore
          onPress={() => router.push('/register')}
          activeOpacity={0.6}
        >
          <Text style={styles.registerText}>Não tem conta? Cadastrar-se</Text>
        </TouchableOpacity>
       
      </View>
    </View>
  );
}

const WOOD_DARK = '#3b1f0c';
const WOOD_MID = '#5c2e10';
const WOOD_LIGHT = '#8b5a2b';
const GOLD = '#c8882a';
const GOLD_LIGHT = '#e8b84b';
const GOLD_TEXT = '#e8c97a';
const CREAM = '#f5e9d3';
const TAN = '#e8d5b0';
const MUTED = '#a07840';
const INPUT_BG = 'rgba(20, 8, 0, 0.5)';
const INPUT_TEXT = '#f0d89a';

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: TAN,
    padding: 24,
  },

  bgTexture: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: CREAM,
    opacity: 0.8,
  },

  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: WOOD_MID,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: WOOD_LIGHT,
    paddingHorizontal: 28,
    paddingVertical: 32,
    position: 'relative',
    // Sombra estilo "card levantado"
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 0,
    elevation: 10,
  },

  topAccent: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: GOLD_LIGHT,
    borderRadius: 1,
  },

  // Pregos
  nail: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: GOLD,
    borderWidth: 1,
    borderColor: '#6b4810',
    zIndex: 10,
  },
  nailTL: { top: 10, left: 12 },
  nailTR: { top: 10, right: 12 },
  nailBL: { bottom: 10, left: 12 },
  nailBR: { bottom: 10, right: 12 },

  // Cabeçalho
  brand: {
    alignItems: 'center',
    marginBottom: 20,
  },
  brandIcon: {
    fontSize: 30,
    marginBottom: 6,
  },
  titleMain: {
    fontSize: 26,
    color: GOLD_TEXT,
    letterSpacing: 2,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 0,
  },
  titleSub: {
    fontSize: 11,
    color: MUTED,
    letterSpacing: 4,
    marginTop: 4,
    fontStyle: 'italic',
  },

  // Divisor
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: WOOD_LIGHT,
    opacity: 0.6,
  },
  dividerIcon: {
    color: GOLD,
    fontSize: 14,
  },

  // Campos
  fieldGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 10,
    color: MUTED,
    letterSpacing: 3,
    marginBottom: 6,
    fontStyle: 'italic',
  },
  input: {
    backgroundColor: INPUT_BG,
    borderWidth: 1,
    borderColor: '#7a4a1a',
    borderBottomWidth: 2,
    borderBottomColor: GOLD,
    borderRadius: 1,
    color: INPUT_TEXT,
    fontSize: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  inputFocused: {
    borderBottomColor: GOLD_LIGHT,
    backgroundColor: 'rgba(30, 12, 0, 0.6)',
  },

  // Botão
  button: {
    marginTop: 20,
    backgroundColor: GOLD,
    borderWidth: 1,
    borderColor: GOLD_LIGHT,
    borderBottomWidth: 3,
    borderBottomColor: '#4a2a04',
    borderRadius: 2,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 0,
    elevation: 4,
  },
  buttonText: {
    color: '#fff8e8',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 0,
  },

  // Rodapé
  footer: {
    marginTop: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#7a5030',
    fontStyle: 'italic',
  },
  footerLink: {
    color: GOLD,
  },

  registerLink: {
    marginTop: 16,
    alignItems: 'center',
  },
  registerText: {
    fontSize: 14,
    color: GOLD_TEXT,
    textDecorationLine: 'underline',
  },
});