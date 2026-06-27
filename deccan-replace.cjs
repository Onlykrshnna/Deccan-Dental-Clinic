const fs = require('fs');

const updateFile = (filePath) => {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');

    const replacements = [
        // Names
        [/Dr\. Harshal's dental Clinic/gi, "Deccan Dental Clinic"],
        [/Dr\. Harshal's/gi, "Deccan Dental Clinic"],
        [/डॉ\. हर्षल'स डेंटल क्लिनिक/gi, "Deccan Dental Clinic"],
        [/Dr\. Harshal/gi, "Dr. Mayuri"],

        // Locations
        [/Shop No\. 3, Pendse Bhawan, Tilak Rd, opposite Durvankur Dining Hall, Sadashiv Peth/gi, '759/53, 1st floor, Fergusson College Rd, Opposite Chitalebandhu, Deccan Gymkhana'],
        [/Shop No\. 3, Pendse Bhawan, Tilak Rd/gi, '759/53, 1st floor, Fergusson College Rd'],
        [/Located in: Pendse Bhawan/gi, 'Deccan Gymkhana'],
        [/Sadashiv Peth, Pune/gi, 'Deccan Gymkhana, Pune'],
        [/Sadashiv Peth/gi, 'Deccan Gymkhana'],
        [/411030/gi, '411004'],
        [/GR6W\+79 Pune, Maharashtra/g, 'GR8R+8P Pune, Maharashtra'],
        
        // Phone/Contact
        [/08888478098/g, '07387040464'],
        [/8888478098/g, '7387040464'],
        [/088884 78098/g, '073870 40464'],
        [/info@drharshalsdental\.com/g, 'info@bestorthodontistbracespune.in'],
        [/drharshalsdental\.com/g, 'bestorthodontistbracespune.in'],
        
        // Rating
        [/276 patients/g, '888 patients'],
        [/276 reviews/gi, '888 reviews'],
        [/4\.9 · 276/g, '4.7 · 888'],
        [/276/g, '888'],
        [/4\.9/g, '4.7'],
        
        // Map link
        [/Dr\+Harshals\+dental\+Clinic\+Sadashiv\+Peth\+Pune/gi, 'Deccan+Dental+Clinic+Deccan+Gymkhana+Pune']
    ];

    for (let [pattern, replacement] of replacements) {
        content = content.replace(pattern, replacement);
    }

    fs.writeFileSync(filePath, content);
};

updateFile('public/index.html');
updateFile('src/routes/index.tsx');
updateFile('package.json');
updateFile('package-lock.json');

// Extra fixes for public/index.html
let indexHtml = fs.readFileSync('public/index.html', 'utf8');

// Title Name Fix
indexHtml = indexHtml.replace(/<title>.*?<\/title>/gi, '<title>Deccan Dental Clinic — Premium Dental Care | Deccan Gymkhana, Pune</title>');
indexHtml = indexHtml.replace(/<div class="hero-label" id="heroLabel">.*?<\/div>/gi, '<div class="hero-label" id="heroLabel">Deccan Dental Clinic · Deccan Gymkhana, Pune</div>');

// Testimonials Replacement
const testTrackRegex = /<div class="test-track" id="testTrack">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;
const match = indexHtml.match(testTrackRegex);

const review1 = `
      <div class="test-card">
        <div class="test-card-stars">★★★★★</div>
        <p class="test-card-quote">"I recently visited Deccan dental clinic and had an excellent experience from start to finish. The front desk staff was welcoming and efficient, making the check-in process quick and hassle-free."</p>
        <div class="test-card-author">
          <div class="test-card-avatar">YP</div>
          <div><div class="test-card-name">Yashdeep Patil</div><div class="test-card-location">Pune</div></div>
        </div>
      </div>`;
const review2 = `
      <div class="test-card">
        <div class="test-card-stars">★★★★★</div>
        <p class="test-card-quote">"Good experience...I recommend dental service to my Family & Friends. The staff is welcoming and efficient, making the check-in process quick and hassle-free."</p>
        <div class="test-card-author">
          <div class="test-card-avatar">AJ</div>
          <div><div class="test-card-name">Amit J.</div><div class="test-card-location">Pune</div></div>
        </div>
      </div>`;
const review3 = `
      <div class="test-card">
        <div class="test-card-stars">★★★★★</div>
        <p class="test-card-quote">"I came in for a routine checkup and was impressed by how detailed the dentist was. Everything was explained in simple terms, and the cleaning felt painless. I left knowing exactly how to care for my teeth better"</p>
        <div class="test-card-author">
          <div class="test-card-avatar">GM</div>
          <div><div class="test-card-name">Gaytri Mali</div><div class="test-card-location">Pune</div></div>
        </div>
      </div>`;

if (match) {
    const newTestTrackInner = `
${review1}
${review2}
${review3}
<!-- Duplicate for infinite scroll -->
${review1}
${review2}
${review3}
    `;
    indexHtml = indexHtml.replace(match[1], newTestTrackInner);
}

// Ensure the brand dots look fine
indexHtml = indexHtml.replace(/Deccan Dental Clinic<span class="dot">\.<\/span>/gi, 'Deccan Dental Clinic');

// Fix preloader
indexHtml = indexHtml.replace(/<span>Deccan<\/span> <span>Dental<\/span> <span>Clinic<\/span> <span>Dental<\/span> <span>Clinic<\/span>/gi, '<span>Deccan</span> <span>Dental</span> <span>Clinic</span>');

fs.writeFileSync('public/index.html', indexHtml);
console.log("Global replacements for Deccan Dental complete.");
