let button = document.querySelector("#btn");

button.addEventListener("click", function () {

    let name = document.querySelector("#name").value;
    let city = document.querySelector("#city").value;
    let intro = document.querySelector("#intro").value;

    // 1. Trim
    let trimmedName = name.trim();

    // 2. Length
    let totalCharacters = trimmedName.length;

    // 3. First Name
    let firstName = trimmedName.slice(0, trimmedName.indexOf(" "));

    // Agar sirf ek naam ho
    if (trimmedName.indexOf(" ") === -1) {
        firstName = trimmedName;
    }

    // 4. Uppercase Name
    let upperName = trimmedName.toUpperCase();

    // 5. Lowercase City
    let lowerCity = city.toLowerCase();

    // 6. Replace student with developer
    let newIntro = intro.replaceAll(/student/gi, "developer");

    // 7. First 20 Characters
    let shortIntro = newIntro.substring(0, 20);

    document.querySelector("#output").innerHTML = `
    <h2>Formatted Information</h2>

    <p><b>Trimmed Name:</b> ${trimmedName}</p>

    <p><b>Total Characters:</b> ${totalCharacters}</p>

    <p><b>First Name:</b> ${firstName}</p>

    <p><b>Uppercase Name:</b> ${upperName}</p>

    <p><b>Lowercase City:</b> ${lowerCity}</p>

    <p><b>Updated Introduction:</b> ${newIntro}</p>

    <p><b>First 20 Characters:</b> ${shortIntro}</p>
    `;
});