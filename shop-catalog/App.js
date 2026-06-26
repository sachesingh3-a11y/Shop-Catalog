import React, { useEffect, useState } from 'react'; 
import {
  View, Text, StyleSheet, SafeAreaView,
  ActivityIndicator, TouchableOpacity, FlatList, Image, Modal, TextInput
} from 'react-native';
import axios from 'axios';

export default function App() {
  const [products, setProducts] = useState([]);   
  const [filteredProducts, setFilteredProducts] = useState([]);   
  const [loading, setLoading] = useState(true);   
  const [error, setError] = useState(null);      
  const [refreshing, setRefreshing] = useState(false); 
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedProduct, setSelectedProduct] = useState(null); 
  const [detailLoading, setDetailLoading] = useState(false);     
  const [modalVisible, setModalVisible] = useState(false);      

  async function fetchProducts(isRefreshing = false) {
    if (!isRefreshing) setLoading(true); 
    setError(null);
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data); 
      setFilteredProducts(response.data);
    } catch (err) {
      setError('Gagal memuat produk. Periksa koneksi internetmu.'); 
    } finally {
      setLoading(false); 
    }
  }

  async function fetchProductDetail(id) {
    setDetailLoading(true);
    setModalVisible(true); 
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setSelectedProduct(response.data); 
    } catch (err) {
      alert('Gagal memuat detail produk.');
      setModalVisible(false);
    } finally {
      setDetailLoading(false);
    }
  }

  async function onRefresh() {
    setRefreshing(true);        
    await fetchProducts(true);  
    setSearchQuery('');
    setRefreshing(false);       
  }

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((item) =>
        item.title.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🛒 ShopCatalog</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari produk..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      {loading && !refreshing && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#00b894" />
          <Text style={styles.infoText}>Memuat produk...</Text>
        </View>
      )}

      {error && !loading && (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => fetchProducts()}>
            <Text style={styles.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 12 }}
          refreshing={refreshing}   
          onRefresh={onRefresh}     
          ListHeaderComponent={     
            <Text style={styles.listHeader}>
              {filteredProducts.length} Produk Ditemukan
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.infoText}>Produk tidak ditemukan</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => fetchProductDetail(item.id)}>
              <Image
                source={{ uri: item.image }}
                style={styles.cardImage}
                resizeMode="contain"
              />
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.cardPrice}>${item.price}</Text>
                <Text style={styles.cardRating}>
                  ⭐ {item.rating?.rate ?? 0} ({item.rating?.count ?? 0})
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {detailLoading ? (
              <View style={styles.center}>
                <ActivityIndicator size="large" color="#00b894" />
                <Text style={styles.infoText}>Memuat detail produk...</Text>
              </View>
            ) : (
              selectedProduct && (
                <View>
                  <Image
                    source={{ uri: selectedProduct.image }}
                    style={styles.detailImage}
                    resizeMode="contain"
                  />
                  <Text style={styles.detailTitle}>{selectedProduct.title}</Text>
                  <Text style={styles.detailCategory}>Kategori: {selectedProduct.category}</Text>
                  <Text style={styles.detailPrice}>${selectedProduct.price}</Text>
                  <Text style={styles.detailDescription}>{selectedProduct.description}</Text>
                  
                  <TouchableOpacity 
                    style={styles.closeBtn} 
                    onPress={() => {
                      setModalVisible(false);
                      setSelectedProduct(null); 
                    }}
                  >
                    <Text style={styles.closeBtnText}>Kembali</Text>
                  </TouchableOpacity>
                </View>
              )
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0a2e0a', padding: 16, backgroundColor: '#fff' },
  searchContainer: { paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  searchInput: { height: 40, backgroundColor: '#f1f1f1', borderRadius: 8, paddingHorizontal: 12, fontSize: 15, color: '#333' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  infoText: { fontSize: 15, color: '#555', marginTop: 12, textAlign: 'center' },
  errorText: { fontSize: 16, color: '#e74c3c', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: '#00b894', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 8 },
  retryText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  listHeader: { fontSize: 16, fontWeight: 'bold', color: '#0a2e0a', marginBottom: 12 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: { width: 80, height: 80, marginRight: 12 },
  cardInfo: { flex: 1, justifyContent: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '600', color: '#0a2e0a' },
  cardPrice: { fontSize: 16, fontWeight: 'bold', color: '#00b894', marginTop: 6 },
  cardRating: { fontSize: 12, color: '#888', marginTop: 4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '85%' },
  detailImage: { width: '100%', height: 200, marginBottom: 16 },
  detailTitle: { fontSize: 18, fontWeight: 'bold', color: '#0a2e0a', marginBottom: 8 },
  detailCategory: { fontSize: 12, color: '#888', textTransform: 'uppercase', marginBottom: 8 },
  detailPrice: { fontSize: 20, fontWeight: 'bold', color: '#00b894', marginBottom: 12 },
  detailDescription: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 20 },
  closeBtn: { backgroundColor: '#e74c3c', padding: 12, borderRadius: 8, alignItems: 'center' },
  closeBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});