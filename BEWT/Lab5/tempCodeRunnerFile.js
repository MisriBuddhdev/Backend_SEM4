const urlb = new URL("https://tinyurl.com/DBMS-II-Labs?ct=rajkot");
urlb.searchParams.append("name","misri")
urlb.searchParams.append("age","20")
console.log(urlb.toString())
console.log(urlb)