(async ()=>{
  try{
    const r = await fetch('http://localhost:3001/api/download');
    if(!r.ok){
      console.error('Request failed', r.status);
      process.exit(2);
    }
    const ab = await r.arrayBuffer();
    const fs = require('fs');
    fs.writeFileSync('downloaded_test.zip', Buffer.from(ab));
    console.log('saved downloaded_test.zip');
  }catch(e){
    console.error('fetch error', e);
    process.exit(2);
  }
})();
