{/* Importações */}
import { useState, type ComponentProps } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

{/* Declarações */}
type NomeIcone = ComponentProps<typeof Ionicons>['name'];

type Tarefa = {
  id: number;
  texto: string;
  icone: NomeIcone;
  concluida: boolean;
};

const icones: NomeIcone[] = [
  'musical-notes',
  'headset',
  'mic',
  'book',
  'color-palette',
  'barbell',
];

{/* HomeScreen */}
export default function HomeScreen() {
  const [tarefa, setTarefa] = useState('');
  const [iconeEscolhido, setIconeEscolhido] = useState<NomeIcone>('musical-notes');

  const [tarefas, setTarefas] = useState<Tarefa[]>([
    {
      id: 1,
      texto: 'Montar a playlist da semana',
      icone: 'headset',
      concluida: false,
    },
    {
      id: 2,
      texto: 'Praticar violão por 20 minutos',
      icone: 'musical-notes',
      concluida: false,
    },
    {
      id: 3,
      texto: 'Estudar React-Native',
      icone: 'book',
      concluida: false,
    },
  ]);

  {/* Funções */}
  
  // Adicionar missão
  function adicionarTarefa() {
    if (!tarefa.trim()) return;

    const novaTarefa: Tarefa = {
      id: Date.now(),
      texto: tarefa,
      icone: iconeEscolhido,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
    setTarefa('');
  }

  // Concluir ou desfazer missão
  function concluirTarefa(id: number) {
    setTarefas(
      tarefas.map((item) =>
        item.id === id
          ? { ...item, concluida: !item.concluida }
          : item
      )
    );
  }

  // Excluir missão
  function excluirTarefa(id: number) {
    setTarefas(
      tarefas.filter((item) => item.id !== id)
    );
  }

  // Contadores de missões
  const totalConcluidas = tarefas.filter(
    (item) => item.concluida
  ).length;

  const totalPendentes = tarefas.length - totalConcluidas;

  // Porcentagem da barra de progresso
  const progresso = tarefas.length === 0
    ? 0
    : (totalConcluidas / tarefas.length) * 100;

  // Painel
  function mensagemPainel() {
    if (tarefas.length === 0) return 'Sua playlist está vazia. Crie a primeira faixa!';
    if (totalConcluidas === tarefas.length) return 'Playlist completa! Todas as missões concluídas.';
    if (totalConcluidas === 0) return 'Bora completar suas missões!';
    return 'Mais uma etapa concluída! Continue nesse ritmo.';
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >

        {/* Cabeçalho */}
        <View style={styles.cabecalho}>
          <Ionicons
            name="musical-notes"
            size={32}
            color="#1db954"
          />

          <View style={styles.cabecalhoTextos}>
            <Text style={styles.title}>
              VibeList
            </Text>

            <Text style={styles.subtitulo}>
              Sua rotina, no seu ritmo
            </Text>
          </View>
        </View>

        {/* Mensagem do painel */}
        <View style={styles.mensagemContainer}>
          <Text style={styles.mensagemRotulo}>
            MIX DO DIA
          </Text>

          <Text style={styles.mensagem}>
            {mensagemPainel()}
          </Text>
        </View>

        {/* Escolha do ícone */}
        <View style={styles.iconesContainer}>
          {icones.map((icone) => (
            <TouchableOpacity
              key={icone}
              style={[
                styles.iconeBotao,
                icone === iconeEscolhido && styles.iconeBotaoAtivo,
              ]}
              onPress={() => setIconeEscolhido(icone)}
            >
              <Ionicons
                name={icone}
                size={22}
                color={
                  icone === iconeEscolhido
                    ? '#000'
                    : '#b3b3b3'
                }
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Campo para adicionar missão */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#b3b3b3"
          />

          <TextInput
            style={styles.input}
            placeholder="Qual é a próxima faixa?"
            placeholderTextColor="#b3b3b3"
            value={tarefa}
            onChangeText={setTarefa}
          />
        </View>

        {/* Botão adicionar */}
        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={adicionarTarefa}
        >
          <Ionicons
            name="add-circle"
            size={20}
            color="#000"
          />

          <Text style={styles.botaoAdicionarTexto}>
            NOVA MISSÃO
          </Text>
        </TouchableOpacity>

        {/* Contadores */}
        <View style={styles.contadores}>
          <View style={styles.contadorCard}>
            <Text style={styles.contadorNumero}>
              {totalConcluidas}
            </Text>

            <View style={styles.contadorRotulo}>
              <Ionicons
                name="checkmark-circle"
                size={14}
                color="#1db954"
              />

              <Text style={styles.contadorTexto}>
                faixas concluídas
              </Text>
            </View>
          </View>

          <View style={styles.contadorCard}>
            <Text style={styles.contadorNumero}>
              {totalPendentes}
            </Text>

            <View style={styles.contadorRotulo}>
              <Ionicons
                name="time-outline"
                size={14}
                color="#b3b3b3"
              />

              <Text style={styles.contadorTexto}>
                faixas na fila
              </Text>
            </View>
          </View>
        </View>

        {/* Barra de progresso */}
        <View style={styles.barraFundo}>
          <View
            style={[
              styles.barraProgresso,
              { width: `${progresso}%` },
            ]}
          />
        </View>

        {/* Título da lista */}
        <Text style={styles.tituloLista}>
          Sua playlist · {tarefas.length} faixas
        </Text>

        {/* Lista de missões */}
        <View style={styles.lista}>
          {tarefas.map((item, indice) => (
            <View
              key={item.id}
              style={styles.itemContainer}
            >

              {/* Missão */}
              <TouchableOpacity
                style={styles.itemTexto}
                onPress={() => concluirTarefa(item.id)}
              >
                <Text style={styles.itemNumero}>
                  {indice + 1}
                </Text>

                <View
                  style={[
                    styles.capa,
                    item.concluida && styles.capaConcluida,
                  ]}
                >
                  <Ionicons
                    name={item.icone}
                    size={24}
                    color={
                      item.concluida
                        ? '#1db954'
                        : '#ffffff'
                    }
                  />
                </View>

                <View style={styles.itemInfo}>
                  <Text
                    style={[
                      styles.item,
                      item.concluida &&
                        styles.itemConcluido,
                    ]}
                  >
                    {item.texto}
                  </Text>

                  <Text
                    style={[
                      styles.itemStatus,
                      item.concluida &&
                        styles.itemStatusConcluido,
                    ]}
                  >
                    {item.concluida
                      ? 'Faixa concluída'
                      : 'Na fila'}
                  </Text>
                </View>

                <Ionicons
                  name={
                    item.concluida
                      ? 'checkmark-circle'
                      : 'add-circle-outline'
                  }
                  size={26}
                  color={
                    item.concluida
                      ? '#1db954'
                      : '#b3b3b3'
                  }
                />
              </TouchableOpacity>

              {/* Botão excluir */}
              <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={() => excluirTarefa(item.id)}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color="#b3b3b3"
                />
              </TouchableOpacity>

            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },

  conteudo: {
    padding: 20,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  cabecalhoTextos: {
    marginLeft: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subtitulo: {
    fontSize: 13,
    color: '#b3b3b3',
  },

  mensagemContainer: {
    backgroundColor: '#282828',
    borderLeftWidth: 4,
    borderLeftColor: '#1db954',
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
  },

  mensagemRotulo: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#1db954',
    marginBottom: 4,
  },

  mensagem: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  iconesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  iconeBotao: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#282828',
  },

  iconeBotaoAtivo: {
    backgroundColor: '#1db954',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#ffffff',
  },

  botaoAdicionar: {
    backgroundColor: '#1db954',
    padding: 14,
    borderRadius: 30,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  botaoAdicionarTexto: {
    color: '#000',
    fontWeight: 'bold',
    letterSpacing: 1,
    marginLeft: 6,
  },

  contadores: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  contadorCard: {
    flex: 1,
    backgroundColor: '#181818',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },

  contadorNumero: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  contadorRotulo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  contadorTexto: {
    fontSize: 12,
    color: '#b3b3b3',
    marginLeft: 4,
  },

  barraFundo: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#535353',
    marginTop: 14,
    overflow: 'hidden',
  },

  barraProgresso: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#1db954',
  },

  tituloLista: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 22,
  },

  lista: {
    marginTop: 10,
  },

  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },

  itemTexto: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  itemNumero: {
    width: 22,
    fontSize: 14,
    color: '#b3b3b3',
  },

  capa: {
    width: 48,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#282828',
    alignItems: 'center',
    justifyContent: 'center',
  },

  capaConcluida: {
    opacity: 0.6,
  },

  itemInfo: {
    flex: 1,
    marginHorizontal: 12,
  },

  item: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },

  itemConcluido: {
    textDecorationLine: 'line-through',
    color: '#b3b3b3',
  },

  itemStatus: {
    fontSize: 13,
    color: '#b3b3b3',
    marginTop: 2,
  },

  itemStatusConcluido: {
    color: '#1db954',
  },

  botaoExcluir: {
    paddingLeft: 12,
    paddingVertical: 8,
  },
});