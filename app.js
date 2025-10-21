 async function apicall() {
    // logic is here to make call
    let result = await fetch("https://meowfacts.herokuapp.com/"); //make a fetch method
    let finalresult = await result.json();
    let ultimateresult = finalresult.data[0];

    document.getElementById('content').innerText=ultimateresult;
    


}