const textBox=document.getElementById('text-box') 
const saveBtn=document.getElementById('save-btn') 
const saveText=document.getElementById('save-text')
 

saveBtn.addEventListener('click',function(){
    const text=textBox.value; 
    if(text.trim() !==""){
        const p=document.createElement('p') 
        p.textContent=text 
        p.className="text-gray-700 border-b border-gray-200 py-1"
       saveText.appendChild(p)
       textBox.value=""
    } 
    else{
        alert("emndsf")
    }
})