import http from 'http';
const server=http.createServer((req,res)=>{
    const url=req.url;
    if(url==='/about'){
        res.write('Welcome to about us page');
        res.end();
    }
    else{
        res.write('Welcome user');
        res.end();
    }
    console.log('client made a request');

});
server.listen(1234);
console.log('server started');