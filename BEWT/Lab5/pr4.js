// const URL = reqire("url");

const urlo = new URL("https://tinyurl.com/DBMS-II-Labs?ct=rajkot");
urlo.searchParams.forEach((value,key)=>{
    console.log(`\t${key}:${value}`)
})