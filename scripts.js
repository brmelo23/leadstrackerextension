let myLeads = []
let oldLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const container = document.getElementById("container")
const delBtn = document.getElementById("del-btn")
// const tabBtn = document.getElementById("tab-btn")

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

function render(leads) {
    let listItens = ""
    for (let i = 0; i < leads.length; i++) {
    // listItens += "<li><a href='"+ myLeads[i] + "' target ='_blank'>" + myLeads[i] + "</a></li>"
    listItens += `
        <li>
        <a href='${leads[i]}' target ='_blank'>
            ${leads[i]}</a>
        </li>
        `
    // const li = document.createElement("li")
    // li.textContent = myLeads[i]
    // ulEl.append(li)
    }
    ulEl.innerHTML = listItens
}

inputBtn.addEventListener ("click", function() {
    myLeads.push(inputEl.value)
    //renderLead()
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
    console.log(localStorage.getItem("myLeads"))  
})

const tab = document.createElement("button")
tab.textContent = "SAVE TAB"
tab.className = "tab-btn"
tab.id = "tab-btn"
container.insertBefore(tab, delBtn)

tab.addEventListener ("click", function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })

})

delBtn.addEventListener("dblclick", function() {
    localStorage.clear()
    myLeads = []
    render(myLeads)
})
