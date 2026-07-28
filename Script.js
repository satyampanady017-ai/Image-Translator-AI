const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const fromLanguage = document.getElementById("fromLanguage");
const toLanguage = document.getElementById("toLanguage");

const translateBtn = document.getElementById("translateBtn");
const speakBtn = document.getElementById("speakBtn");
const copyBtn = document.getElementById("copyBtn");

const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const scanBtn = document.getElementById("scanBtn");
const imageText = document.getElementById("imageText");

// TEXT TRANSLATE

translateBtn.addEventListener("click", async () => {

const text = inputText.value.trim();

if (text === "") {
outputText.innerText = "Please enter some text first!";
return;
}

outputText.innerText = "⏳ Translating...";

try {

const sourceLang =
fromLanguage.value === "auto"
? "en"
: fromLanguage.value;

const response = await fetch(
"https://api.mymemory.translated.net/get",
{
method: "POST",
headers: {
"Content-Type":
"application/x-www-form-urlencoded"
},
body:
"q=" +
encodeURIComponent(text) +
"&langpair=" +
sourceLang +
"|" +
toLanguage.value
}
);

const data = await response.json();

outputText.innerText =
  data.responseData.translatedText;

} catch (error) {

outputText.innerText =
  "❌ Translation failed. Check your internet.";

}

});

// SPEAK TRANSLATED TEXT

speakBtn.addEventListener("click", () => {

const text = outputText.innerText;

if (
text === "" ||
text === "Your translation will appear here..."
) {
return;
}

speechSynthesis.cancel();

const speech = new SpeechSynthesisUtterance(text);

speech.lang = toLanguage.value;

speechSynthesis.speak(speech);

});

// COPY TRANSLATED TEXT

copyBtn.addEventListener("click", async () => {

const text = outputText.innerText;

if (
text === "" ||
text === "Your translation will appear here..."
) {
return;
}

await navigator.clipboard.writeText(text);

copyBtn.innerText = "✅ Copied!";

setTimeout(() => {

copyBtn.innerText = "📋 Copy";

}, 1500);

});

// IMAGE PREVIEW

imageInput.addEventListener("change", () => {

const file = imageInput.files[0];

if (!file) {
return;
}

imagePreview.src =
URL.createObjectURL(file);

imagePreview.style.display = "block";

imageText.innerText =
"Image selected. Click Scan Image.";

});
// IMAGE SCAN AUTO LANGUAGE

scanBtn.addEventListener("click", async () => {

if (!imageInput.files[0]) {
imageText.innerText = "❌ Please select an image first!";
return;
}

imageText.innerText = "🔍 Detecting language & reading text...";

try {

const { data } = await Tesseract.recognize(
imageInput.files[0],
"eng+hin+urd+spa+fra+deu+chi_sim+jpn+kor",
{
logger: m => {
console.log(m);
}
}
);

const text = data.text;

imageText.innerText = "Detected Text:\n\n" + text;


if(text.trim() === ""){
outputText.innerText = "❌ No text found";
return;
}


outputText.innerText = "⏳ Translating...";

const response = await fetch(
"https://api.mymemory.translated.net/get?q=" +
encodeURIComponent(text) +
"&langpair=en|" +
toLanguage.value
);


const result = await response.json();

outputText.innerText =
result.responseData.translatedText;


} catch(error){

console.log(error);

imageText.innerText =
"❌ Image scanning failed";

}

});
