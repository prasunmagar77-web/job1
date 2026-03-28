const input = document.getElementById("input");
const btn = document.getElementById("btn");
const para = document.getElementById("para");


const fetchData = async (any)=>{
   const res = await fetch(`http://api.weatherapi.com/v1/current.json?key=5cd215b2e58746ff82d151512262203&q=${any}&aqi=yes`);
   console.log(await res.json());
}

btn.addEventListener("click",()=> {
    const display = input.value;
    para.innerText = display;
    fetchData(display);
});

