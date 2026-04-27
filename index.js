let incrementBtn = document.getElementById('increment-btn')
let countel = document.getElementById("count-el")
let count = 0
let saveBtn = document.getElementById('save-btn')
let deleteBtn = document.getElementById('delete-btn')
let deleteAllBtn = document.getElementById('deleteAll-btn')
let saved = document.getElementById("saved-count")
let savedNum = 0

incrementBtn.addEventListener('click', () =>{
    console.log ('the increment button is clicked')
    count +=1
    countel.innerText = count
});

saveBtn.addEventListener('click', () =>{
    console.log ('the save button is clicked')
 
    savedNum += count
    saved.innerText = 'Saved Persons are ' + savedNum
    countel.innerText = 0
    count = 0
 
});

deleteBtn.addEventListener('click', () =>{
    console.log ('the delete button is clicked')
    if (count > 0){
        count -= 1
    } else {
        alert('Non ci sono clienti registrati da eliminare')
    }
    countel.innerText = count
});

deleteAllBtn.addEventListener('click', () =>{
    savedNum = 0
    count = 0
    countel.innerText = 0
    saved.innerText = 'Saved Persons are ' + savedNum
});