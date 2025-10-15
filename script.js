





let contacts=[
    {name:"sahoo",
        number:1234567890},
    {name:"salaar",
        number:9876543210},
    {name:"bharath",
        number:1122334455}

];
 function saveddata(){
    let ullist=document.getElementById("ullist");
   let cnt= contacts.map((contact)=>{
        let li =document.createElement("li");
        li.innerHTML=`<h4>  ${contact.name}  :  ${contact.number}      <button onClick="del('${contact.name}')">delete</button></h4>`;
        li.style.border="1px solid black";
        li.style.width="300px";
        li.style.margin="10px";
        li.style.padding="5px";
        li.style.listStyle="none";
        ullist.appendChild(li);
       
    })
 }
 saveddata();
 
 let savebtn=document.getElementById('savebtn');

savebtn.addEventListener("click" ,() => {
    let nam= document.getElementById('name').value;
    let num=document.getElementById('number').value;
    contacts.unshift({name:nam,number:num});
   document.getElementById('ullist').innerHTML=""
   if(nam=="" || num==""){
    alert("Please enter both name and number")
   contacts.shift()
   }
   
    saveddata()

})

function del (name){
 contacts=contacts.filter((contact)=> contact.name!==name)
 document.getElementById('ullist').innerHTML=""
 saveddata()
}