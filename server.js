const http = require('http');
const fs = require('fs');
const path = require('path')


var server = http.createServer();
server.listen(8000);
server.on('request', (req, res) => {
	res.setHeader('Access-Control-Allow-Origin', '*');
  	res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
 	res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
	if(req.method == "OPTIONS"){
		res.writeHead(200);
		res.end();
		return;
	}
	console.log("I have got some files!");
	var data = [];
	req.on('data', chunk => {data.push(chunk)});
	req.on('end', async () => 
	{
		data = Buffer.concat(data);
		var webResponse = new Response(data, {headers: {'Content-Type': req.headers['content-type']}});
		var files = await webResponse.formData();
		var title = "files/" + Date.now() + '_files';
		fs.mkdirSync(title);
		for(let [key, file] of files.entries()){
			if(key !== 'info') fs.writeFileSync(`${title}/${file.name}`, Buffer.from(await file.arrayBuffer()));
		}
		res.writeHead(200, {'Content-Type': 'text/plain'});
		res.end("Hello, I'm your server!");
	});
});
console.log("Server is running!");
