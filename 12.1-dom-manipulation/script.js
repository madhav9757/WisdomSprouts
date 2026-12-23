// Step 1: Set Background Color
document.body.style.backgroundColor = "#282c34";

// Step 2: Add a Styled Heading
const heading = document.createElement("h1");
heading.textContent = "Welcome to My Dynamic Page";
heading.style.color = "white";
heading.style.textAlign = "center";
heading.style.fontSize = "2.5rem";
heading.style.marginTop = "20px";
document.body.appendChild(heading);

// Step 3: Add a Paragraph
const para = document.createElement("p");
para.textContent = "This page is fully created using JavaScript DOM Manipulation!";
para.style.color = "#ddd";
para.style.fontSize = "1.2rem";
para.style.textAlign = "center";
para.style.maxWidth = "600px";
para.style.lineHeight = "1.6";
document.body.appendChild(para);

// Step 4: Add a Styled Button
const button = document.createElement("button");
button.textContent = "Click Me";
button.className = "dynamic-btn";
button.style.display = "block";
button.style.padding = "12px 24px";
button.style.fontSize = "1.2rem";
button.style.border = "none";
button.style.borderRadius = "8px";
button.style.cursor = "pointer";
button.style.backgroundColor = "#ff9800";
button.style.color = "white";
button.style.boxShadow = "2px 2px 10px rgba(0, 0, 0, 0.3)";
document.body.appendChild(button);

// Step 5: Add Hover & Click Effects to the Button
let clickCount = 0;

button.addEventListener("mouseover", () => {
  button.style.backgroundColor = "#e65100";
});

button.addEventListener("mouseout", () => {
  button.style.backgroundColor = "#ff9800";
});

button.addEventListener("click", () => {
  clickCount++;
  button.textContent = `Clicked ${clickCount} ${clickCount === 1 ? "time" : "times"}`;
});

// Step 6 (Method 1): Add an Image via External URL
const img = document.createElement("img");
img.src = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80";
img.alt = "Dynamic showcase image";
img.className = "dynamic-img";
document.body.appendChild(img);

// Step 6 (Method 2): Convert a Local Image Using FileReader (Base64 Data URL)
const uploadWrapper = document.createElement("div");
uploadWrapper.className = "upload-wrapper";

const uploadLabel = document.createElement("label");
uploadLabel.textContent = "Or upload a local image to replace it (Base64):";
uploadLabel.htmlFor = "imageUpload";

const input = document.createElement("input");
input.type = "file";
input.id = "imageUpload";
input.accept = "image/*";

input.addEventListener("change", () => {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    console.log("Image loaded using Base64 data URL");
  };
  reader.readAsDataURL(file);
});

uploadWrapper.appendChild(uploadLabel);
uploadWrapper.appendChild(input);
document.body.appendChild(uploadWrapper);

// Step 7: Create a Card with Box Shadow
const card = document.createElement("div");
card.className = "dynamic-card";
document.body.appendChild(card);

const cardTitle = document.createElement("h2");
cardTitle.textContent = "JavaScript Rocks!";
cardTitle.style.color = "#ff9800";
card.appendChild(cardTitle);

const cardText = document.createElement("p");
cardText.textContent = "This card was created using JavaScript!";
cardText.style.color = "white";
cardText.style.fontSize = "1rem";
cardText.style.marginTop = "10px";
card.appendChild(cardText);

// Step 8: Ensure Responsive Flex Layout via JS
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.minHeight = "100vh";
document.body.style.fontFamily = "Arial, sans-serif";