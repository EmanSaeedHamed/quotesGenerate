let quote = document.querySelector("#quote");
let author = document.querySelector("#author");
let btn = document.querySelector(".btn");
let theme = document.querySelector("#theme");
let isDark = localStorage.getItem("isDark") ==="true";
let quotes = [
    {
        quote : "“So many books, so little time.”" ,
        author : "― Frank Zappa"
    },
    {
        quote : "“A room without books is like a body without a soul.”" ,
        author : "― Marcus Tullius Cicero"
    },
    {
        quote : "“You only live once, but if you do it right, once is enough.”" ,
        author : "― Mae West"
    },
    {
        quote : "“Be the change that you wish to see in the world.”" ,
        author : "― Mahatma Gandhi"
    },
    {
        quote : "“If you tell the truth, you don't have to remember anything.”" ,
        author : "― Mark Twain"
    }
];
let quotesCopy = [...quotes];
if(isDark){
        theme.innerHTML = `<i class="fa-solid fa-sun"></i>`;
        document.body.classList.add("dark");
    }
    else{
        theme.innerHTML = ` <i class="fa-regular fa-moon"></i>`;
        document.body.classList.remove("dark");
    }
theme.addEventListener("click",function(){
    toggleTheme();
});

function toggleTheme() {
    isDark = !isDark
    if(isDark){
        theme.innerHTML = `<i class="fa-solid fa-sun"></i>`;
    }
    else{
        theme.innerHTML = ` <i class="fa-regular fa-moon"></i>`;
    }
    document.body.classList.toggle("dark");
    localStorage.setItem("isDark",JSON.stringify(isDark));
    
}

function generateQuote() {
    if(quotesCopy.length === 0){
        quotesCopy = [...quotes];
    }
    let randomIndex = Math.floor(Math.random() * quotesCopy.length);
    quote.innerHTML = quotesCopy[randomIndex].quote;
    author.innerHTML = quotesCopy[randomIndex].author;
    quotesCopy.splice(randomIndex,1);
}

btn.addEventListener("click",function() {
    generateQuote();
})