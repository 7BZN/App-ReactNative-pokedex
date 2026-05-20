import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';

export default function App() {
  const [pokemon, setPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPokemon();
  }, []);

  async function loadPokemon() {
    try {
      const response = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=20'
      );

      const data = await response.json();

      const pokemonData = await Promise.all(
        data.results.map(async (item) => {
          const res = await fetch(item.url);
          return await res.json();
        })
      );

      setPokemon(pokemonData);
      setFilteredPokemon(pokemonData);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  }

  function handleSearch(text) {
    setSearch(text);

    const filtered = pokemon.filter((poke) =>
      poke.name.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredPokemon(filtered);
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="red" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  if (selectedPokemon) {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => setSelectedPokemon(null)}
        >
          <Text style={styles.back}>
            ← Voltar
          </Text>
        </TouchableOpacity>

        <Image
          source={{
            uri: selectedPokemon.sprites.front_default,
          }}
          style={styles.detailsImage}
        />

        <Text style={styles.detailsName}>
          {selectedPokemon.name.toUpperCase()}
        </Text>

        <Text style={styles.info}>
          Tipo: {selectedPokemon.types[0].type.name}
        </Text>

        <Text style={styles.info}>
          Peso: {selectedPokemon.weight}
        </Text>

        <Text style={styles.info}>
          Altura: {selectedPokemon.height}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Pokédex
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Buscar Pokémon"
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        data={filteredPokemon}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => setSelectedPokemon(item)}
          >
            <Image
              source={{
                uri: item.sprites.front_default,
              }}
              style={styles.image}
            />

            <View>
              <Text style={styles.name}>
                {item.name.toUpperCase()}
              </Text>

              <Text style={styles.type}>
                {item.types[0].type.name}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
    paddingTop: 50,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 80,
    height: 80,
    marginRight: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  type: {
    color: 'gray',
    marginTop: 5,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  back: {
    color: 'red',
    fontSize: 18,
    marginBottom: 20,
  },

  detailsImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
  },

  detailsName: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  info: {
    fontSize: 18,
    marginBottom: 10,
  },
});