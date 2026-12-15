const fs=require('node:fs');
const cp=require('node:child_process');
const path=require('node:path');
process.chdir(path.join(__dirname,'..'));
let remote=process.env.REPOSITORY_URL||'';
if(!remote){try{remote=cp.execSync('git remote get-url origin',{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{}}
const match=remote.match(/github\.com[/:]([\w.-]+)\/([\w.-]+)\/?$/i);
let config=fs.readFileSync('admin/config.yml','utf8');
if(match) config=config.replace(/^  repo:.*$/m,'  repo: '+match[1]+'/'+match[2].replace(/\.git$/,''));
if(process.env.VELORA_CMS_BRANCH){const branch=process.env.VELORA_CMS_BRANCH;if(!/^[A-Za-z0-9._/-]+$/.test(branch))throw Error('Invalid branch');config=config.replace(/^  branch:.*$/m,'  branch: '+branch)}
if(config.includes('YOUR-GITHUB/velora')&&process.env.NETLIFY==='true')throw Error('Set backend.repo in admin/config.yml or link the GitHub repository.');
fs.writeFileSync('admin/config.yml',config);
const initial=JSON.parse(fs.readFileSync('scripts/initial.json','utf8'));
const data=Object.fromEntries(Object.keys(initial).map(k=>[k,JSON.parse(fs.readFileSync('content/'+k+'.json','utf8'))]));
const bindings=JSON.parse(fs.readFileSync('content/bindings.json','utf8'));
const enc=v=>JSON.stringify(v).replace(/</g,'\\u003c');
fs.writeFileSync('assets/js/content-data.js',`window.VELORA_CONTENT=${enc(data)};\nwindow.VELORA_INITIAL=${enc(initial)};\nwindow.VELORA_BINDINGS=${enc(bindings)};\n`);
console.log('VELORA: CMS configuration and web content generated.');
