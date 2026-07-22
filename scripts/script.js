
var file = document.getElementById('file');
var loadpane = document.getElementById('loadpane');
loadpane.addEventListener('click', (event) => {
	file.click();
});

var sendButton = document.getElementById('send');
sendButton.addEventListener('click',async (event) => {
	event.preventDefault();
	var formData = new FormData();
	for(let i = 0; i < file.files.length; i++) formData.append("file" + i, file.files[i]);
	formData.append("info", {});
	res = await fetch('http://localhost:8000', {
		method: "POST",
		body:  formData
	});
});
