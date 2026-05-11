import { useState, useEffect } from 'react';
import { useDebounce } from 'use-debounce';
import { api } from './api';
import logoImg from './assets/logo_multisearch.png';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

  // Estados do Formulário de Materiais
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newMaterialId, setNewMaterialId] = useState('');
  const [newMaterialName, setNewMaterialName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedSearchTerm.trim()) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      try {
        const response = await api.get(`/search?q=${debouncedSearchTerm}`);
        setResults(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchResults();
  }, [debouncedSearchTerm]);

  const handleCreateMaterial = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await api.post('/Materials', {
        materialID: newMaterialId.toUpperCase(),
        materialName: newMaterialName
      });
      
      alert('Produto cadastrado com sucesso!');
      
      setSearchTerm(newMaterialId.toUpperCase());
      
      setNewMaterialId('');
      setNewMaterialName('');
      setIsFormOpen(false);
      
    } catch (err) {
      console.error(err);
      alert(err.response?.data || 'Erro ao cadastrar produto. Verifique se o ID já existe.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoriesMap = [
    { key: 'SalesOrder', label: 'Pedidos de Venda' },
    { key: 'PurchaseOrder', label: 'Pedidos de Compra' },
    { key: 'Materials', label: 'Produtos' },
    { key: 'Equipments', label: 'Equipamentos' },
    { key: 'Workforces', label: 'Mão de obra' }
  ];

  const getItemsByCategory = (categoryKey) => {
    return results.filter(r => r.category === categoryKey);
  };

  return (
    <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', padding: '40px 20px', fontFamily: 'Arial, sans-serif', color: '#333' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        {/* Header / Logo  */}
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <img src={logoImg} alt="MultiSearch Logo" style={{ height: '200px', objectFit: 'contain' }} />
        </div>

        {/* Input de Busca */}
        <div style={{ display: 'flex', marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Busque por termos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: 1, padding: '12px', border: '1px solid #ccc', borderRadius: '4px 0 0 4px', fontSize: '15px' }}
          />
          <button style={{ padding: '0 20px', border: '1px solid #ccc', borderLeft: 'none', background: '#fff', borderRadius: '0 4px 4px 0', cursor: 'pointer' }}>
            🔍
          </button>
        </div>

        <div style={{ fontSize: '12px', color: '#666', marginBottom: '20px' }}>
          Foram encontrados {results.length} resultados:
        </div>

        {/* Renderização dos Blocos */}
        {categoriesMap.map(cat => {
          const items = getItemsByCategory(cat.key);
          const count = items.length;

          return (
            <div key={cat.key} style={{ border: '1px solid #e0e0e0', borderRadius: '6px', marginBottom: '20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              
              {/* Cabeçalho da Categoria com o Botão Embutido */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', borderBottom: '1px solid #eee' }}>
                <strong style={{ fontSize: '14px', color: '#444' }}>{cat.label}</strong>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {/* O Botão agora fica sutilmente no canto direito, apenas na categoria certa */}
                  {cat.key === 'Materials' && !isFormOpen && (
                    <button 
                      onClick={() => setIsFormOpen(true)}
                      style={{ fontSize: '11px', padding: '4px 8px', cursor: 'pointer', backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px', color: '#555' }}
                    >
                      + Cadastrar
                    </button>
                  )}
                  <span style={{ fontSize: '12px', color: '#999' }}>
                    {count === 0 ? '(nenhum item)' : `(${count} item${count > 1 ? 's' : ''})`}
                  </span>
                </div>
              </div>

              {/* O Formulário aparece aqui quando o botão é clicado */}
              {cat.key === 'Materials' && isFormOpen && (
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', backgroundColor: '#fafafa' }}>
                  <form onSubmit={handleCreateMaterial} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <input 
                      type="text" 
                      placeholder="ID (ex: PXP)" 
                      value={newMaterialId} 
                      onChange={e => setNewMaterialId(e.target.value)} 
                      required 
                      style={{ flex: 1, padding: '8px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '13px' }}
                    />
                    <input 
                      type="text" 
                      placeholder="Nome do produto" 
                      value={newMaterialName} 
                      onChange={e => setNewMaterialName(e.target.value)} 
                      required 
                      style={{ flex: 2, padding: '8px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '13px' }}
                    />
                    <button type="submit" disabled={isSubmitting} style={{ padding: '8px 12px', backgroundColor: '#2e7d32', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>
                      Salvar
                    </button>
                    <button type="button" onClick={() => setIsFormOpen(false)} style={{ padding: '8px 12px', backgroundColor: '#fff', color: '#555', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>
                      Cancelar
                    </button>
                  </form>
                </div>
              )}

              <div style={{ padding: '15px' }}>
                {count === 0 ? (
                  <div style={{ textAlign: 'center', color: '#aaa', fontSize: '12px' }}>
                    nenhum item encontrado
                  </div>
                ) : (
                  items.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '13px' }}>
                      <div style={{ flex: '0 0 80px' }}>
                        <span style={{ color: '#d32f2f', fontWeight: 'bold' }}>#{item.id}</span>
                      </div>
                      <div style={{ flex: 1 }}>{item.title}</div>
                      <div style={{ flex: '0 0 140px', textAlign: 'right', color: '#777' }}>{item.details}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;