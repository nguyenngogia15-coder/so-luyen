import json,subprocess,numpy as np,soundfile as sf,os
from kokoro_onnx import Kokoro
R='/home/claude/so-luyen/'
S=json.loads(subprocess.run(['node','-e','const fs=require("fs");const o=new Function(fs.readFileSync(process.argv[1],"utf8")+";return {L:MR_LISTEN,V:MR_VO}")();console.log(JSON.stringify(o))',R+'dev/free-src/more-read.js'],capture_output=True,text=True,check=True).stdout)
import re
k=Kokoro('/home/claude/kk/kokoro-v1.0.onnx','/home/claude/kk/voices-v1.0.bin'); os.makedirs(R+'voice/sl',exist_ok=True); T={}
fix=lambda x: x.replace('9:15','nine fifteen').replace('204','two oh four').replace('104','one oh four')
for s in S['L']:
    out=[np.zeros(7200,dtype=np.float32)]; t=0.3; tm=[]; sp=0.9 if s['lv']=='A2' else 0.97; last=None
    for who,x in s['x']:
        v=S['V'][s['v'][who]]; a,sr=k.create(fix(x),voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us'); a=a.astype(np.float32); nz=np.where(np.abs(a)>0.01)[0]; a=a[max(0,nz[0]-300):nz[-1]+1200]; a=a/max(0.3,np.abs(a).max())*0.8
        tm.append([round(t,2),round(t+len(a)/sr,2)]); g=np.zeros(int(sr*0.45),dtype=np.float32); out+=[a,g]; t+=(len(a)+len(g))/sr
    sf.write('/tmp/sl.wav',np.concatenate(out),24000); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sl.wav','-ac','1','-b:a','48k',R+f"voice/sl/{s['id']}.mp3"],check=True); T[s['id']]=tm; print(s['id'],round(t),flush=True)
json.dump(T,open('/tmp/sl-time.json','w'))
