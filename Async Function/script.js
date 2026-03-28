const body = document.getElementById('body');
body.style.backgroundColor = "#000";

const input = document.getElementById("input");
const btn_search = document.getElementById("btn-search");
const box = document.getElementById('box');

const fetchData = async (any) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${any}`);
    const data = await res.json();
    console.log(data.meals);

    data.meals.forEach(obj => {
        const createElements = document.createElement('div');
        createElements.className = 'box';
        createElements.innerHTML = `
        <div class="bg-blue-500 w-[200px] h-[200px] flex-cols justify-center gap-3 ">
                <img src="${obj.strMealThumb}" alt="">
                <h1>${obj.strCategory}</h1>
                <h2>${obj.strCategoryDescription}</h2>
            </div>
        `
        box.append(createElements);
    });
}
// fetchData();


const handlesearch = () => {
    const display = input.value;
    fetchData(display);
}

btn_search.addEventListener("click", handlesearch);