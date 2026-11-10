import test from 'node:test';
import assert from 'node:assert/strict';
import {createReverseGeocoder,formatMapAddress} from '../src/reverse-geocode.js';
const result={features:[{properties:{street:'Jalan Banjarsari',housenumber:'12A',district:'Tembalang',city:'Semarang',postcode:'50275'}}]};

test('map address includes a supplied house number, with road and locality fallbacks',()=>{
 assert.equal(formatMapAddress(result.features[0].properties).address,'Jalan Banjarsari No. 12A, Tembalang, Semarang, 50275');
 const road=formatMapAddress({osm_key:'highway',name:'Gang Dahlia',district:'Tembalang',city:'Semarang'});
 assert.equal(road.address,'Gang Dahlia, Tembalang, Semarang');assert.equal(road.houseNumber,'');
 assert.equal(formatMapAddress({}).address,'');
 assert.equal(formatMapAddress({street:'Jalan Kampus',city:'Tembalang',district:'Tembalang'}).address,'Jalan Kampus, Tembalang');
});

test('reverse lookup rejects missing or invalid coordinates before contacting the provider',async()=>{
 let calls=0;const reverse=createReverseGeocoder({fetchImpl:async()=>{calls++;return Response.json(result);},intervalMs:0});
 for(const [lat,lng] of [[null,110],['',110],[' ',110],[false,110],[NaN,110],[91,0],[0,-181],[0,'invalid']])await assert.rejects(()=>reverse(lat,lng),{status:400});
 assert.equal(calls,0);await reverse(0,0);assert.equal(calls,1);
});

test('identical simultaneous points share a lookup and reuse the cached address',async()=>{
 let calls=0;const reverse=createReverseGeocoder({intervalMs:0,fetchImpl:async(url,options)=>{
  calls++;assert.equal(url.hostname,'photon.komoot.io');assert.equal(url.searchParams.get('lat'),'-7.058000');assert.equal(url.searchParams.get('lon'),'110.441000');assert.equal(url.searchParams.get('radius'),'0.2');assert.ok(options.signal);assert.equal(options.headers['User-Agent'].includes('ANJEMIN'),true);
  await new Promise(resolve=>setTimeout(resolve,5));return Response.json(result);
 }});
 const values=await Promise.all([reverse(-7.058,110.441),reverse(-7.058,110.441)]);
 assert.deepEqual(values[0],values[1]);await reverse(-7.058,110.441);assert.equal(calls,1);
});

test('failed lookups can be retried; empty coverage is cached without inventing an address',async()=>{
 let calls=0;const reverse=createReverseGeocoder({intervalMs:0,fetchImpl:async()=>++calls===1?new Response('',{status:503}):Response.json({features:[]})});
 await assert.rejects(()=>reverse(-7,110),{status:502});const empty=await reverse(-7,110);assert.equal(empty.address,'');await reverse(-7,110);assert.equal(calls,2);
});

test('a configured provider can be changed and a bounded cache evicts old points',async()=>{
 let calls=0;const reverse=createReverseGeocoder({endpoint:'https://maps.example.test/reverse',intervalMs:0,maxCache:1,fetchImpl:async url=>{calls++;assert.equal(url.hostname,'maps.example.test');return Response.json(result);}});
 await reverse(1,1);await reverse(2,2);await reverse(1,1);assert.equal(calls,3);
});

test('reverse API requires login, validates coordinates, and serves formatted addresses without exposing provider details',async()=>{
 const {mkdtempSync,rmSync}=await import('node:fs'),{tmpdir}=await import('node:os'),path=await import('node:path'),http=await import('node:http'),crypto=await import('node:crypto');
 const tempRoot=path.resolve(tmpdir()),folder=mkdtempSync(path.join(tempRoot,'anjemin-reverse-'));
 const saved=new Map(['ANJEMIN_DATA_DIR','ANJEMIN_UPLOAD_DIR','ANJEMIN_DB_DRIVER','NODE_ENV','ADMIN_PASSWORD','MAP_REVERSE_URL'].map(key=>[key,process.env[key]]));
 Object.assign(process.env,{ANJEMIN_DATA_DIR:folder,ANJEMIN_UPLOAD_DIR:path.join(folder,'uploads'),ANJEMIN_DB_DRIVER:'sqlite',NODE_ENV:'development',ADMIN_PASSWORD:'GANTI_TEST_DISABLED',MAP_REVERSE_URL:'https://geocoder.fixture.test/reverse'});
 const originalFetch=globalThis.fetch;let providerCalls=0,server,db;
 globalThis.fetch=async(url,options)=>{
  if(String(url).startsWith('https://geocoder.fixture.test/reverse')){providerCalls++;return Response.json(result);}
  return originalFetch(url,options);
 };
 try{
  ({db}=await import('../src/db.js'));const {handleRequest}=await import('../src/index.js');
  db.prepare("INSERT INTO users(id,full_name,username,email,phone,password_hash,role,referral_code) VALUES('geo-user','Pengguna Peta','geo_user','geo@example.test','628123450001','unused','CUSTOMER','GEOUSER')").run();
  db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').run(crypto.createHash('sha256').update('geo-token').digest('hex'),'geo-user',new Date(Date.now()+60000).toISOString());
  server=http.createServer(handleRequest);await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
  const get=(query,loggedIn=true)=>originalFetch(base+'/api/maps/reverse?'+query,{headers:loggedIn?{Cookie:'anjemin_session=geo-token'}:{}});
  assert.equal((await get('lat=-7.058&lng=110.441',false)).status,401);assert.equal((await get('lat=bad&lng=110')).status,400);assert.equal(providerCalls,0);
  const response=await get('lat=-7.058&lng=110.441');assert.equal(response.status,200);assert.equal(response.headers.get('cache-control'),'no-store');assert.equal((await response.json()).address,'Jalan Banjarsari No. 12A, Tembalang, Semarang, 50275');
  await (await get('lat=-7.058&lng=110.441')).json();assert.equal(providerCalls,1);
 }finally{
  globalThis.fetch=originalFetch;if(server){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}db?.close();
  for(const [key,value] of saved){if(value===undefined)delete process.env[key];else process.env[key]=value;}
  const relative=path.relative(tempRoot,path.resolve(folder));if(relative.startsWith('..')||path.isAbsolute(relative)||!path.basename(folder).startsWith('anjemin-reverse-'))throw Error('Unsafe temporary folder cleanup');
  rmSync(folder,{recursive:true,force:true});
 }
});
