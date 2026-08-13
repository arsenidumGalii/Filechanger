
var hiddenInputFile = document.getElementById('hiddeninput');
var loadPane = document.getElementById('loadpane');
var loadList = document.getElementById('loadlist');
var fileList = [];
const defaultLabelLoadList = "<ol>There aren't any files</ol>"
loadList.innerHTML = defaultLabelLoadList;
loadPane.addEventListener('click', (event) => {
	hiddenInputFile.click();
});

hiddenInputFile.addEventListener('change', (event) =>{
        for(let i = 0; i < hiddenInputFile.files.length; i++){
		fileList.push(hiddenInputFile.files[i]);
        }
	var futureInner = "<ol>These files are loaded and will be sent:</ol>";
	for(let i = 0; i < fileList.length; i++){
		futureInner += `<li>${fileList[i].name}</li>`;
	}
	loadList.innerHTML = futureInner;
});
var link;
var output = document.getElementById('output');
var sendButton = document.getElementById('send');
sendButton.addEventListener('click',async (event) => {
	event.preventDefault();
	var formData = new FormData();
	for(let i = 0; i < fileList.length; i++) formData.append("file" + i, fileList[i]);
	formData.append("info", {});
	fileList = [];
	loadList.innerHTML = defaultLabelLoadList;
	const res = await fetch('http://localhost:8000', {
		method: "POST",
		body:  formData
	});
	const url = window.URL.createObjectURL(await res.blob());
	const params = res.headers.get('Content-Disposition').split(';');
	if(link) output.removeChild(link);
	link = document.createElement('a');
	link.download = params[1].substring(9);
	link.href = url;
	link.innerHTML="Download";
	output.appendChild(link); 
});
