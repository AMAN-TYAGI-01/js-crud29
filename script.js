document.getElementById('btn').addEventListener('click',datainsert);

function datainsert(){
    let info={
        name:document.getElementById('name').value,
        age:document.getElementById('age').value,
        contact:document.getElementById('contact').value,
        city:document.getElementById('city').value
    }
    let api='http://localhost:3000/Practice'
    fetch(api,{
        method:'POST',
        headers:{
            'Content-Type':'application/json'

        },
        body:JSON.stringify(info)
    })
    .then(alert("data insert !!!!"))
}
async function del(id){
    let delapi=`http://localhost:3000/Practice/${id}`
    fetch(delapi,{
        method:'DELETE',
        headers:{
            'Content-Type':'application/json'
        }
    })
        .then(alert("data deleted successfuly!!!"))

}

async function showdata(){
    let myobj=await fetch('http://localhost:3000/Practice')
    let mydata=await myobj.json()

    let Table=`<table border="2px">
    <tr>

    <th>NAME</th>
    <th>AGE</th>
    <th>CONTACT</th>
    <th>CITY</th>
    <th>DELETE</th>
    
    </tr>`
mydata.map((e)=>{
    Table+=`
    <tr>
    <td>${e.name}</td>
    <td>${e.age}</td>
    <td>${e.contact}</td>
    <td>${e.city}</td>
    
    <td><button onclick="del('${e.id}')">DELETE</button></td>

    </tr>
    `
})
Table+=`</table>`
document.getElementById('demo').innerHTML=Table
}