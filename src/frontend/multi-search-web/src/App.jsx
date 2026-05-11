import { useState, useEffect } from 'react';
import { useDebounce } from 'use-debounce';
import { api } from './api';
import logoImg from './assets/logo_multisearch.png';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('@MultiSearch:token'));

  // Estados de Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newMaterialId, setNewMaterialId] = useState('');
  const [newMaterialName, setNewMaterialName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      if (!isAuthenticated || !debouncedSearchTerm.trim()) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      try {
        const response = await api.get(`/search?q=${debouncedSearchTerm}`);
        setResults(response.data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) {
          handleLogout();
          alert("Sua sessão expirou. Faça login novamente.");
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchResults();
  }, [debouncedSearchTerm, isAuthenticated]);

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
      alert(err.response?.data || 'Erro ao cadastrar produto.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Função de Login agora recebe os dados do formulário
  const handleLogin = async (e) => {
    e.preventDefault(); // Evita o recarregamento da página
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const response = await api.post('/auth/login', {
        email: email,
        password: password
      });
      
      localStorage.setItem('@MultiSearch:token', response.data.token);
      setIsAuthenticated(true);
      
      // Limpa os campos após o sucesso
      setEmail('');
      setPassword('');
    } catch (err) {
      setLoginError('Credenciais inválidas. Tente novamente.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('@MultiSearch:token');
    setIsAuthenticated(false);
    setResults([]);
    setSearchTerm('');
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

  // =================================================================
  // RENDERIZAÇÃO: TELA DE LOGIN (Com formulário real)
  // =================================================================
  if (!isAuthenticated) {
    return (
      <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, sans-serif' }}>
        <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', textAlign: 'center', maxWidth: '350px', width: '100%' }}>
          <img src={logoImg} alt="MultiSearch Logo" style={{ height: '200px', marginBottom: '20px', objectFit: 'contain' }} />
          <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>Acesso Restrito</h2>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '25px' }}>Insira suas credenciais para continuar.</p>
          
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="email" 
              placeholder="E-mail (ex: admin@multisearch.com)" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
            />
            <input 
              type="password" 
              placeholder="Senha (ex: admin123)" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
            />
            
            {loginError && <div style={{ color: '#d32f2f', fontSize: '13px', textAlign: 'left' }}>{loginError}</div>}
            
            <button 
              type="submit" 
              disabled={isLoggingIn}
              style={{ width: '100%', padding: '12px', backgroundColor: '#d32f2f', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '15px', cursor: isLoggingIn ? 'not-allowed' : 'pointer', fontWeight: 'bold', marginTop: '10px' }}
            >
              {isLoggingIn ? 'Autenticando...' : 'Entrar no Sistema'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // =================================================================
  // RENDERIZAÇÃO: TELA PRINCIPAL
  // =================================================================
  return (
    <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', padding: '40px 20px', fontFamily: 'Arial, sans-serif', color: '#333' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        <div style={{ position: 'relative', textAlign: 'center', marginBottom: '35px' }}>
          <img src={logoImg} alt="MultiSearch Logo" style={{ height: '200px', objectFit: 'contain' }} />
          <button 
            onClick={handleLogout}
            style={{ position: 'absolute', right: 0, top: '25px', padding: '6px 12px', backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#555' }}
          >
            Sair
          </button>
        </div>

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

        {categoriesMap.map(cat => {
          const items = getItemsByCategory(cat.key);
          const count = items.length;

          return (
            <div key={cat.key} style={{ border: '1px solid #e0e0e0', borderRadius: '6px', marginBottom: '20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', borderBottom: '1px solid #eee' }}>
                <strong style={{ fontSize: '14px', color: '#444' }}>{cat.label}</strong>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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