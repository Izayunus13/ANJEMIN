// Resolve only explicitly selected points. No account data or typed address is sent upstream.
export function formatMapAddress(properties={}){
 const text=value=>typeof value==='string'?value.trim():'';
 const street=text(properties.street)||(['street','highway'].includes(properties.type)||properties.osm_key==='highway'?text(properties.name):'');
 const houseNumber=text(properties.housenumber);
 const first=[street||text(properties.name),houseNumber?'No. '+houseNumber:''].filter(Boolean).join(' ');
 const parts=[first,text(properties.district)||text(properties.locality),text(properties.city)||text(properties.county),text(properties.postcode)].filter(Boolean);
 const unique=[...new Map(parts.map(value=>[value.toLocaleLowerCase('id'),value])).values()];
 return {address:unique.join(', ').slice(0,240),street,houseNumber,source:'OpenStreetMap',provider:'Photon'};
}
const failure=(message,status)=>Object.assign(new Error(message),{status});
export function createReverseGeocoder({fetchImpl=(...args)=>fetch(...args),endpoint=()=>process.env.MAP_REVERSE_URL||'https://photon.komoot.io/reverse',intervalMs=1000,timeoutMs=4000,cacheMs=600000,maxCache=256}={}){
 const cache=new Map(),pending=new Map();let nextStart=0;
 return async function reverseGeocode(rawLat,rawLng){
  const empty=value=>value==null||typeof value==='boolean'||String(value).trim()==='';
  const lat=Number(rawLat),lng=Number(rawLng);
  if(empty(rawLat)||empty(rawLng)||!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)throw failure('Koordinat lokasi tidak valid.',400);
  const url=new URL(typeof endpoint==='function'?endpoint():endpoint);
  if(!['https:','http:'].includes(url.protocol))throw failure('Layanan alamat belum tersedia.',503);
  const key=url.href+'|'+lat.toFixed(5)+','+lng.toFixed(5),cached=cache.get(key);
  if(cached&&cached.expires>Date.now())return cached.value;
  if(pending.has(key))return pending.get(key);
  if(pending.size>=8||nextStart-Date.now()>3000)throw failure('Layanan alamat sedang sibuk. Titik peta tetap bisa digunakan.',503);
  const start=Math.max(Date.now(),nextStart);nextStart=start+intervalMs;
  const request=(async()=>{
   if(start>Date.now())await new Promise(resolve=>setTimeout(resolve,start-Date.now()));
   url.searchParams.set('lat',lat.toFixed(6));url.searchParams.set('lon',lng.toFixed(6));url.searchParams.set('limit','1');url.searchParams.set('radius','0.2');
   const response=await fetchImpl(url,{headers:{Accept:'application/json','Accept-Language':'id,en;q=0.8','User-Agent':'ANJEMIN/1.0 (location picker)'},signal:AbortSignal.timeout(timeoutMs)});
   if(!response.ok)throw failure('Alamat belum ditemukan. Titik peta tetap bisa digunakan.',502);
   const data=await response.json(),value=formatMapAddress(data.features?.[0]?.properties);
   cache.delete(key);cache.set(key,{value,expires:Date.now()+(value.address?cacheMs:30000)});
   while(cache.size>maxCache)cache.delete(cache.keys().next().value);
   return value;
  })();
  pending.set(key,request);
  try{return await request;}finally{pending.delete(key);}
 };
}
export const reverseGeocode=createReverseGeocoder();
