g=require('fs'),q='/input/'+g.readdirSync('/input')
g.writeFileSync(q.replace(/in/g,'out'),(g.readFileSync(q)+'').replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))