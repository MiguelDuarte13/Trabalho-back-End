const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), os=require('node:os'), path=require('node:path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ma-entrega-'));process.env.DB_FILE=path.join(dir,'db.json');process.env.UPLOAD_DIR=path.join(dir,'uploads');
const app=require('../src/app');
test('perfil, senha, upload, edição e download com autorização',async()=>{
 const server=app.listen(0);await new Promise(ok=>server.once('listening',ok));const base=`http://localhost:${server.address().port}/api`;
 const call=(method,url,body,token)=>fetch(base+url,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)});
 try{
 const user={nome:'Teste',email:'teste@example.com',senha:'123456',tipo:'Educador'};
 assert.equal((await call('POST','/auth/cadastro',user)).status,201);
 const u=(await (await call('POST','/auth/login',user)).json()).token;
 const a=(await (await call('POST','/auth/login',{email:'admin@materialatipico.com',senha:'admin123'})).json()).token;
 assert.equal((await call('PATCH','/me',{nome:'Novo',biografia:'Bio'},u)).status,200);
 assert.equal((await (await call('GET','/me',undefined,u)).json()).nome,'Novo');
 assert.equal((await call('PUT','/me/senha',{senhaAtual:'123456',novaSenha:'654321'},u)).status,204);
 assert.equal((await call('POST','/auth/login',user)).status,401);
 const bytes=Buffer.from('%PDF-1.4\n teste');const r=await call('POST','/materiais',{titulo:'PDF',categoria:'tea',tipo:'atividade',descricao:'x'.repeat(100),arquivoNome:'teste.pdf',arquivoDados:bytes.toString('base64'),faixaMin:'4-6 anos'},u);assert.equal(r.status,201);const m=await r.json();assert.equal(m.temArquivo,true);assert.equal(m.arquivoDados,undefined);
 assert.equal((await call('GET',`/materiais/${m.id}/download`)).status,401);
 assert.equal((await call('PATCH',`/materiais/${m.id}/status`,{status:'aprovado'},a)).status,200);
 const d=await call('GET',`/materiais/${m.id}/download`,undefined,u);assert.equal(d.status,200);assert.deepEqual(Buffer.from(await d.arrayBuffer()),bytes);
 const ed=await (await call('PUT',`/materiais/${m.id}`,{instrucoes:'Nova instrução'},u)).json();assert.equal(ed.status,'pendente');assert.equal(ed.instrucoes,'Nova instrução');
 }finally{await new Promise(ok=>server.close(ok));fs.rmSync(dir,{recursive:true,force:true});}
});
