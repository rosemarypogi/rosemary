import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CalculatorScreen() {
  const [display, setDisplay] = useState('0');
  const [stored, setStored] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [restart, setRestart] = useState(false);

  function calculate(first: number, second: number, op: string) {
    if (op === '+') return first + second;
    if (op === '-') return first - second;
    if (op === '*') return first * second;
    return op === '/' ? (second === 0 ? 0 : first / second) : second;
  }

  function press(key: string) {
    if (/\d/.test(key)) {
      setDisplay((current) => restart || current === '0' ? key : current + key);
      setRestart(false);
    } else if (key === '.') {
      setDisplay((current) => restart ? '0.' : current.includes('.') ? current : `${current}.`);
      setRestart(false);
    } else if (key === 'C') {
      setDisplay('0'); setStored(null); setOperation(null); setRestart(false);
    } else if (key === 'Del') {
      setDisplay((current) => current.length <= 1 ? '0' : current.slice(0, -1));
    } else if (['+', '-', '*', '/'].includes(key)) {
      const current = Number(display);
      if (stored !== null && operation) {
        const result = calculate(stored, current, operation);
        setStored(result); setDisplay(String(result));
      } else setStored(current);
      setOperation(key); setRestart(true);
    } else if (key === '=' && stored !== null && operation) {
      const result = calculate(stored, Number(display), operation);
      setDisplay(String(result)); setStored(null); setOperation(null); setRestart(true);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="smallBold" style={styles.eyebrow}>CALCULATOR</ThemedText>
        <ThemedText type="subtitle" style={styles.title}>Calculator</ThemedText>
        <View style={styles.card}>
          <View style={styles.displayBox}><ThemedText style={styles.display}>{display}</ThemedText></View>
          <View style={styles.keys}>
            {['C', '/', '*', 'Del', '7', '8', '9', '-', '4', '5', '6', '+', '1', '2', '3', '=', '0', '.'].map((key) => (
              <Pressable key={key} onPress={() => press(key)} style={[styles.key, key === '=' && styles.equalKey]}>
                <ThemedText style={[styles.keyText, key === '=' && styles.equalText]}>{key}</ThemedText>
              </Pressable>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' }, content: { flex: 1, maxWidth: 760, width: '100%', alignSelf: 'center', padding: 20 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.5 }, title: { marginBottom: 16 }, card: { backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 14, padding: 14 },
  displayBox: { height: 70, backgroundColor: '#f4f1ea', borderRadius: 10, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 14, marginBottom: 12 }, display: { fontSize: 32, fontWeight: '700', color: '#242321' },
  keys: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, key: { width: '23%', height: 52, borderRadius: 9, backgroundColor: '#eee8dc', alignItems: 'center', justifyContent: 'center' }, keyText: { fontSize: 18, fontWeight: '700', color: '#242321' }, equalKey: { backgroundColor: '#b4512c' }, equalText: { color: '#fff' },
});
