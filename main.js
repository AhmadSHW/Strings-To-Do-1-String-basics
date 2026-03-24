function removeBlanks(str) {
	var newStr = "";
	for (var i = 0; i < str.length; i++) {
		if (str[i] !== " ") {
			newStr += str[i];
		}
	}
	return newStr;
}
console.log(removeBlanks(" Pl ayTha tF u nkyM usi c ")); // "PlayThatFunkyMusic"

function getDigits(str) {
	var newStr = "";
	for (var i = 0; i < str.length; i++) {
		if (str[i] >= '0' && str[i] <= '9'); {
			newStr += str[i];
		}
	}

   return Number(newStr);
}
console.log(getDigits("skwj8j1k8k7k00k2ni9g8a"))

function acronym(str) {
	var words = str.split(" ");
		newStr = "";
		for (var i = 0; i<words.length; i++) {
			if (words[i] !== "") {
				newStr += words[i] [0].toUpperCase();
			}
		}
	return newStr;
}
console.log(acronym("there's no free lunch - gotta pay your way"));

function countNonSpaces(str) {
	var count =0;
	 	for (var i = 0; i<str.length; i++) {
			if (str[i] !== " ") {
				count++;
			}
	 	}
	return count;
}
console.log(countNonSpaces("honey pie, you are driving me crazy"));

function removeShorterStrings(arr,minLength) {
	var newArr = [];
		for (var i = 0; i < arr.length; i++) {
			if (arr[i].length >= minLength) {
				newArr.push(arr[i]);
			}
		}
	return newArr;
}
var myArr = ['good morning', 'sunshine', 'the', 'earth', 'says', 'hello'];
console.log(removeShorterStrings(myArr,4))