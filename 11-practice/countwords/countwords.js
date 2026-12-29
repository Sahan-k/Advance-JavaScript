const countwords = ['apple','grape','apple'];
const result = {}
function countWords(countwords){
  for (let i = 0; i < countwords.length; i++){
    if(result[countwords[i]]){
      result[countwords[i]]++;
    }
    else{
      result[countwords[i]] = 1;
    }
   }
   return result;
}

let output = countWords(countwords);

let display = "";

for(let word in output){
  display += word + " : " + output[word] + "<br>";
}
document.getElementById("output").innerHTML = display;
