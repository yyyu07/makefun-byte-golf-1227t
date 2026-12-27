import*as f from'fs'
for(let n of f.readdirSync('/input'))if(n.at(-2)=='i'){let b=f.readFileSync('/input/'+n).map(c=>(c|32)-97>>>0<26?c^32:c);if(b.at(-1)!=10)b=Buffer.from([...b,10]);f.writeFileSync('/output/'+n.slice(0,-2)+'out',b)}
