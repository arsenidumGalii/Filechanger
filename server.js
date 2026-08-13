const http = require('http');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');


var server = http.createServer();
server.listen(8000);
server.on('request', (req, res) => {
	res.setHeader('Access-Control-Allow-Origin', '*');
  	res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
 	res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Content-Disposition');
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
		fs.mkdir(title, function (err) { if(err) console.error("An error has occured: ", err) });
		for(let [key, file] of files.entries()){
			if(key !== 'info') fs.writeFile(`${title}/${file.name}`, Buffer.from(await file.arrayBuffer()),
								 function (err) { if(err) console.error("An error has occured: ", err) });
		}
		var archive = archiver('zip', {zlib: {level: 5}});
		archive.pipe(res);
		archive.directory(title, false);
		archive.finalize();
		fs.rm(title, {recursive: true, force: true}, function (err) { if(err) console.error("An error has occured: ", err) });
		res.writeHead(200, {'Content-Type': 'application/zip',
					'Content-Disposition': `attachment;filename=${title.substring(6)}`,
					 'Access-Control-Expose-Headers': 'Content-Disposition'});
	});
});
console.log("Server is running!");

