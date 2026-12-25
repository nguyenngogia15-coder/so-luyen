import json,re,subprocess,numpy as np,soundfile as sf,os,sys
from kokoro_onnx import Kokoro
R='/home/claude/so-luyen/'
S=json.loads(subprocess.run(['node','-e','const fs=require("fs");const o=new Function(fs.readFileSync(process.argv[1],"utf8")+";return {STORIES,STORY_S}")();console.log(JSON.stringify(o))',R+'dev/free-src/story-text.js'],capture_output=True,text=True,check=True).stdout)
k=Kokoro('/home/claude/kk/kokoro-v1.0.onnx','/home/claude/kk/voices-v1.0.bin'); os.makedirs(R+'voice/st',exist_ok=True); T={}
for s in S['STORIES']:
    v=S['STORY_S'][s['s']]['v']; lang='en-gb' if v[0]=='b' else 'en-us'; sp=0.88 if s['s']=='ru' else 0.95; out=[np.zeros(2400,dtype=np.float32)]; t=0.1; tm=[]
    for p in s['p']:
        for x in p:
            a,sr=k.create(x.replace('"',''),voice=v,speed=sp,lang=lang); a=a.astype(np.float32); nz=np.where(np.abs(a)>0.01)[0]; a=a[max(0,nz[0]-400):nz[-1]+1500]
            tm.append([round(t,2),round(t+len(a)/sr,2)]); gap=np.zeros(int(sr*0.42),dtype=np.float32); out+= [a,gap]; t+=(len(a)+len(gap))/sr
        g=np.zeros(int(24000*0.35),dtype=np.float32); out.append(g); t+=len(g)/24000
    sf.write('/tmp/st.wav',np.concatenate(out),24000); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/st.wav','-ac','1','-b:a','48k',R+f"voice/st/{s['id']}.mp3"],check=True); T[s['id']]=tm; print(s['id'],round(t),flush=True)
json.dump(T,open('/tmp/st-time.json','w'))
