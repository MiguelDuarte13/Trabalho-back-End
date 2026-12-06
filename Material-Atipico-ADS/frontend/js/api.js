/* Cliente centralizado da API. Token mantido apenas na sessão atual. */
(function () {
  const BASE = 'http://localhost:3000/api';
  async function request(path, options = {}) {
    const token = sessionStorage.getItem('ma_api_token');
    const headers = { Accept: 'application/json', ...(options.body ? {'Content-Type':'application/json'} : {}), ...(token ? {Authorization: `Bearer ${token}`} : {}), ...options.headers };
    let response;
    try { response = await fetch(BASE + path, { ...options, headers }); }
    catch { throw new Error('Servidor indisponível. Inicie o backend com npm start.'); }
    const data = response.status === 204 ? null : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.erro || data?.erros?.join(', ') || `Erro HTTP ${response.status}`);
    return data;
  }
  window.MAApi = {
    arquivo: async (file) => { if(file.size > 15*1024*1024) throw new Error('Limite de 15 MB.'); return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(file);}); },
    baixar: async (m) => {const r=await fetch(BASE+'/materiais/'+encodeURIComponent(m.id)+'/download',{headers:{Authorization:'Bearer '+sessionStorage.getItem('ma_api_token')}});if(!r.ok)throw new Error('Arquivo indisponível ('+r.status+').');const url=URL.createObjectURL(await r.blob());const a=document.createElement('a');a.href=url;a.download=m.arquivoNome||'material';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},
    resumos: async (ms) => Object.fromEntries(await Promise.all(ms.map(async m=>[m.id,await request('/materiais/'+encodeURIComponent(m.id)+'/avaliacoes')]))),
    request,
    get: (p) => request(p),
    post: (p,b) => request(p,{method:'POST',body:JSON.stringify(b)}),
    put: (p,b) => request(p,{method:'PUT',body:JSON.stringify(b)}),
    patch: (p,b) => request(p,{method:'PATCH',body:JSON.stringify(b)}),
    del: (p) => request(p,{method:'DELETE'}),
  };
})();
