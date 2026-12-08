const test = require('node:test');
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
function node(tag){return {tag,children:[],textContent:'',attrs:{},appendChild(n){this.children.push(n)},replaceChildren(){this.children=[]},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,v){this[k]=v}}}
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const source=script.slice(script.indexOf('    function renderDemandas('),script.indexOf('    async function carregarDemandas('));
const render=new Function('document',source+'return renderDemandas;')({createElement:node});
test('literal text, status callback and clearing',()=>{const tbody=node('tbody');let called;const hostile='<img src=x onerror=alert(1)>';render(tbody,[{id:1,titulo:hostile,area:'<script>alert(1)</script>',custo_estimado:42,status:'Pendente'}],(...args)=>called=args);const tr=tbody.children[0];assert.equal(tr.children[1].textContent,hostile);assert.equal(tr.children[1].children.length,0);assert.equal(tr.children[2].textContent,'<script>alert(1)</script>');const select=tr.children[4].children[0];select.value='Concluído';select.change();assert.deepEqual(called,[1,'Concluído']);render(tbody,[],()=>{});assert.equal(tbody.children.length,0);});
