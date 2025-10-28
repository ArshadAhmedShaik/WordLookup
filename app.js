async function getResponse(url) {
    try {
        let response = await axios.get(url);
        return response;
    } catch (exception) {
        console.log(exception);
        let container = document.querySelector(".container");
        container.innerHTML = "<h2>Word Not Found!</h2>";
        container.style.backgroundColor = "salmon";
        return null;
    }
}

let container = document.querySelector(".container");

function displayMeaning(response, input) {

    if (!response || !response.data || !response.data[0]) return;

    console.log(response.data);

    container.style.backgroundColor = "";

    let h3 = document.createElement("h3");
    h3.innerText = input.value.toUpperCase();
    container.appendChild(h3);
    input.value = "";

    let table = document.createElement("table");
    let tr = document.createElement("tr");
    let th0 = document.createElement("th");
    let th1 = document.createElement("th");
    let th2 = document.createElement("th");
    let th3 = document.createElement("th");
    let th4 = document.createElement("th");

    th0.innerText = "S.No"
    th1.innerText = "Parts Of Speech";
    th2.innerText = "Definition";
    th3.innerText = "Synonym";
    th4.innerText = "Antonym";

    tr.appendChild(th0);
    tr.appendChild(th1);
    tr.appendChild(th2);
    tr.appendChild(th3);
    tr.appendChild(th4);

    table.appendChild(tr);

    let meanings = response.data[0].meanings;
    let count = 1;
    for (let meaning of meanings) {
        let tr = document.createElement("tr");
        let td0 = document.createElement("td");
        td0.innerText = count;
        count++;
        let td1 = document.createElement("td");
        let partOfSpeech = meaning.partOfSpeech;
        if (partOfSpeech) {
            td1.innerText = meaning.partOfSpeech;
        } else {
            td1.innerText = "None";
        }
        let td2 = document.createElement("td");
        let definition = meaning.definitions[0].definition;
        if (definition) {
            td2.innerText = `${meaning.definitions[0].definition}`;
        } else {
            td2.innerText = "None";
        }
        let td3 = document.createElement("td");
        let synonym = meaning.synonyms[0];
        if (synonym) {
            td3.innerText = meaning.synonyms[0];
        } else {
            td3.innerText = "None";
        }
        let td4 = document.createElement("td");
        let antonym = meaning.antonyms[0];
        if (antonym) {
            td4.innerText = meaning.antonyms[0];
        } else {
            td4.innerText = "None";
        }
        tr.appendChild(td0);
        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);
        table.append(tr);
    }

    container.appendChild(table);


}

let button = document.querySelector("button");


button.addEventListener("click", async () => {
    container.innerHTML = "";
    let input = document.querySelector("input");
    url = `https://api.dictionaryapi.dev/api/v2/entries/en/${input.value}`
    let response = await getResponse(url);
    displayMeaning(response, input);
});


window.addEventListener("keydown", async (event) => {
    if (event.key == "Enter") {
        container.innerHTML = "";
        let input = document.querySelector("input");
        url = `https://api.dictionaryapi.dev/api/v2/entries/en/${input.value}`
        let response = await getResponse(url);
        displayMeaning(response, input);
    }
});



