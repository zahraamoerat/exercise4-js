// creating a variable called score and giving it a value between 0 - 100

let score = 74;

//creating a variable called passGrade and setting its value to 60
const passingGrade = 60;

//writing an if statement for when the score is below passingGrade
if(score < passingGrade){
  console.log("Failed");
}
// creating a condition that states whether the score is above the passing grade and also adding a condition that states if the score is a perfect score of 100
else{
  if(score == 100){
    console.log("You have achieved a perfect score of 100!")
  }
  else{
    console.log("Passed")
  }
}


