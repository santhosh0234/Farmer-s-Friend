const translations = { en: {
cropTitle: "Crop Information",

cropDescription: "Select a crop to get detailed information.", soilTitle: "Soil Information",
soilDescription: "Learn about soil types for your selected crop.",
 
waterTitle: "Water Management",

waterDescription: "Understand how to manage water levels for optimal growth.", techniquesTitle: "Modern Farming Techniques",
techniquesDescription: "Discover the latest techniques for increasing crop yield and sustainability.",
rice: {

cropTitle: "Rice Crop",

cropDescription: "Rice requires fertile, well-drained soil and plenty of water.", soil: "Rice thrives in clayey soil with a pH between 5.5 and 7.0.",
water: "Rice requires ample water, particularly during the growing stage. Using techniques like controlled irrigation helps optimize water usage.",
techniques: "1. Precision farming for soil moisture and nutrient management.\n2. Use of organic fertilizers and cover crops.\n3. Adoption of drip irrigation and water-saving techniques.\n4. Pest and disease management using eco-friendly methods like biological control."
},

wheat: {

cropTitle: "Wheat Crop",

cropDescription: "Wheat prefers loamy soil with moderate water.", soil: "Wheat grows best in loamy soil with a pH between 6.0 and 7.5.",
water: "Water the wheat crop moderately, ensuring not to over-irrigate. Using sprinkler systems and moisture sensors is a modern technique for precise watering.",
techniques: "1. Crop rotation to maintain soil health and reduce pests.\n2. Use of drought- resistant wheat varieties.\n3. Implementation of drip irrigation to save water.\n4. Integration of organic and chemical fertilizers for balanced nutrition."
},

corn: {
 
cropTitle: "Corn Crop",

cropDescription: "Corn requires well-drained soil and regular water.", soil: "Corn prefers loamy soil with a pH of 6.0 to 6.8.",
water: "Corn needs consistent watering, especially during the tasseling phase. Modern systems such as center-pivot irrigation can be used for large-scale farms.",
techniques: "1. Use of genetically modified (GM) corn for better yield.\n2. Incorporation of precision agriculture techniques for nutrient and water management.\n3. Use of mulch and no-till farming to conserve moisture and reduce erosion.\n4. Effective pest management using integrated pest management (IPM) techniques."
}

},

te: {

cropTitle: "పంట సమాచారం",

cropDescription: "వివరాల కోసం ఒక పంటను ఎంచుకోండి.", soilTitle: "మట్టిన సమాచారం",
soilDescription: "మీ ఎంపిక చేసిన పంట కోసం మట్టి రకాలు తెలుసుకోండి.", waterTitle: "నీట్ట నిరవ హణ",
waterDescription: "అద్భు తమైన అభివృద్ధి కోసం నీట్ట ాయి లలను ఎలా నిరవ హంచాలో
తెలుసుకోండి.",

techniquesTitle: "ఆధునిక వయ వాయ ాంకేతికతలు",

techniquesDescription: "పంట ద్ధగుబడిని మరియు సుసియిరతను పంచడానికి తాజా
ాంకేతికతలను కనుగొనండి.", rice: {
cropTitle: "అనన ం పంట",

cropDescription: "అనన ం పంటకు మంచి నేల మరియు గాలంపు నీరు అవసరం.",
 
soil: "అనన ం పంట మట్టి మంచి ఎర్ర మట్టి మరియు పిహెచ్ 5.5 నుండి 7.0 మధ్య ఉండాల.",
water: "అనన ం పంటకు ఎకుు వ నీరు అవసరం, ముఖ్య ంగా పరుగుదల దశలో. కంర్ోల్డ్
ాగు నీట్ట వయ వసయిలు ఉపయోగంచడం నీట్ట వినియోగానిన	తగంగ  చడంలో సహాయపడతాల.",

techniques: "1. భూమి తేమ మరియు పోషకాల నిరవ హణ కోసం పరిక్షణ వయ వాయం.\n2. ఆరాగ నిక్ ఖాతాలు మరియు కవరన	పంటలు.\n3. ర్డిప్ ాగు మరియు నీట్ట ఆదా ాంకేతికతలు.\n4. బయోలాజికల్డ కంర్ోల్డ వంట్ట సునిన తమైన పదితులను ఉపయోగంచి కీటకాలు మరియు
వ్యయ ధుల నిరవ హణ."

}

},

hi: {

cropTitle: "फसल जानकारी",

cropDescription: "विस्तृत जानकारी प्राप्त करने के वलए एक फसल चुनें।", soilTitle: "विट्टी जानकारी",
soilDescription: "चयवनत फसल के वलए विट्टी के प्रकार जानें।", waterTitle: "जल प्रबंधन",
waterDescription: "बेहतर िृद्धि के वलए जल स्तर को कैसे प्रबंवधत करें, जानें।", techniquesTitle: "आधुवनक कृवि तकनीकें",
techniquesDescription: "फसल की पैदािार और द्धिरता बढाने के वलए निीनति तकनीकों का पता लगाएं।",
 






है.",
 
rice: {

cropTitle: "चािल की फसल",

cropDescription: "चािल को उपजाऊ, जल वनकासी िाली विट्टी और अवधक पानी की आिश्यकता होती
 
soil: "चािल को विट्टी िें बेहतर विकास के वलए 5.5 और 7.0 के बीच pH िाली विट्टी चावहए.",

water: "चािल को बढने के दौरान अवधक पानी की आिश्यकता होती है। जल संरक्षण के वलए वनयंवित वसंचाई जैसी तकनीकों का उपयोग करना िहत्वपूणण है.",
techniques: "1. विट्टी की निी और पोिक तत्वों के प्रबंधन के वलए सटीक कृवि तकनीकें।\n2. जैविक उिणरकों और किर क्रॉप्स का उपयोग।\n3. वरि प वसंचाई और पानी बचाने िाली तकनीकों का अपनाना।\n4. बायोलॉवजकल कंटि ोल जैसे पयाणिरण-अनुकूल तरीके से कीट और रोग प्रबंधन."
}

}

};



document.getElementById('languageSelector').addEventListener('change', function() { updateContent(this.value);
});



function updateContent(language) {

const langData = translations[language];



// Update titles and descriptions document.getElementById('cropTitle').textContent = langData.cropTitle;
document.getElementById('cropDescription').textContent = langData.cropDescription; document.getElementById('soilTitle').textContent = langData.soilTitle; document.getElementById('soilDescription').textContent = langData.soilDescription; document.getElementById('waterTitle').textContent = langData.waterTitle; document.getElementById('waterDescription').textContent = langData.waterDescription;
document.getElementById('techniquesTitle').textContent = langData.techniquesTitle;
 
document.getElementById('techniquesDescription').textContent = langData.techniquesDescription;



// Update crop specific info updateCropInfo();
}



function updateCropInfo() {

const crop = document.getElementById('cropSelector').value;

const language = document.getElementById('languageSelector').value; const cropData = translations[language][crop];


document.getElementById('cropTitle').textContent = cropData.cropTitle; document.getElementById('cropDescription').textContent = cropData.cropDescription; document.getElementById('soilDescription').textContent = cropData.soil; document.getElementById('waterDescription').textContent = cropData.water; document.getElementById('techniquesDescription').textContent = cropData.techniques;
}



// Initialize with default language (English) updateContent('en');
