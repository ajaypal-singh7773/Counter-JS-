let a = document.querySelector('#counter')

const increment = () => {
    let value = parseInt(a.innerText);
    value= value+1;
    a.innerText = value;
};

const decrement = () => {
    let value = parseInt(a.innerText);
    value= value-1;
    a.innerText = value;
};

