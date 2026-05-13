import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from './style';

import { useState, useEffect } from 'react'; // Hooks
import { Button } from '@/components/Button';

const tableData = [
  { id: 1, name: 'João Silva', role: 'Desenvolvedor' },
  { id: 2, name: 'Maria Souza', role: 'Designer' },
  { id: 3, name: 'Carlos Costa', role: 'Gerente' },
  { id: 4, name: 'Ana Pereira', role: 'Analista' },
  { id: 5, name: 'Daniel Costa', role: 'Professor' }
];

export default function Home() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    setContador(contador + 1)
  }, [])

  const [user, setUser] = useState<any[]>([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUser(data))
      .catch(error => console.error(error))
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.navbarText}>Home - Dashboard</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Lista de Funcionários</Text>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, styles.col1]}>ID</Text>
            <Text style={[styles.tableHeaderText, styles.col2]}>Nome</Text>
            <Text style={[styles.tableHeaderText, styles.col3]}>Email</Text>
          </View>

          {
            user.map((user, index) =>
              <View
                key={user.id}
                style={[styles.tableRow, index % 2 === 0 ? styles.tableRowEven : styles.tableRowOdd]}
              >
                <Text style={[styles.tableCell, styles.col1]}>{user.id}</Text>
                <Text style={[styles.tableCell, styles.col2]}>{user.name} - {user.username}</Text>
                <Text style={[styles.tableCell, styles.col3]}>{user.email}</Text>
                <Text style={[styles.tableCell, styles.col3]}></Text>

              </View>
            )
          }
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 App Aula - Todos os direitos reservados</Text>
      </View>
    </View>
  );
}
