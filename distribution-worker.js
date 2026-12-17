import {solve} from './distribution.js';
self.onmessage=e=>{try{const {session,school,options}=e.data;self.postMessage(solve(session,school,options))}catch(err){self.postMessage({errors:[err.message||String(err)]})}};
