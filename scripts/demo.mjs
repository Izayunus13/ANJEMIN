// Local demo: fictional accounts, simulated payments, its own SQLite file. Never touches Supabase.
import fs from 'node:fs';
import {spawn,spawnSync} from 'node:child_process';

const folder='server/data/demo';
const password='demo-anjemin-lokal';
Object.assign(process.env,{
 ANJEMIN_DEMO:'1',ANJEMIN_DB_DRIVER:'sqlite',ANJEMIN_DATA_DIR:folder,ANJEMIN_UPLOAD_DIR:folder+'/uploads',
 DATABASE_URL:'',NEXT_PUBLIC_SUPABASE_URL:'',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'',
 PAYMENT_MODE:'SIMULATION',ADMIN_PASSWORD:'GANTI_DEMO',PORT:'3000',APP_URL:'http://localhost:3000',
});
fs.rmSync(folder,{recursive:true,force:true}); // every run starts from a clean recording

const {db,remoteDatabase}=await import('../server/src/db.js');
if(remoteDatabase)throw new Error('Demo dibatalkan: database bukan SQLite lokal.');
const {uuid,hashPassword}=await import('../server/src/security.js');
const add=db.prepare(`INSERT INTO users(id,full_name,username,email,phone,password_hash,role,driver_status,ready,campus_email,vehicle,sim_declared,sim_type,referral_code)
 VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
add.run(uuid(),'Raka Demo','demo_user','raka@example.com','6280000000001',hashPassword(password),'CUSTOMER','NONE',0,null,null,0,null,'AJDEMO01');
add.run(uuid(),'Dimas Demo','demo_penganjem','dimas@example.com','6280000000002',hashPassword(password),'DRIVER','APPROVED',1,'dimas@example.ac.id','Honda Vario hitam, H 0000 XX',1,'C','AJDEMO02');
db.close();

console.log(`\nDEMO http://localhost:3000\n User: demo_user | Penganjem: demo_penganjem | Password: ${password}\n`);
spawnSync(process.execPath,['scripts/sync-assets.mjs'],{stdio:'inherit'});
spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--webpack','--hostname','localhost'],{stdio:'inherit'}).on('exit',code=>process.exit(code??0));
