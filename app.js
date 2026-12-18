const soilGuides = {
  loamy: {
    label: 'Loamy soil', ph: '6.0–7.0',
    description: 'A balanced mix that holds moisture while still draining well. Its crumbly texture and steady nutrients suit a wide range of crops.',
    crops: [
      {name:'Tomato',type:'Fruit vegetable',icon:'🍅',temp:'18–27°C',humidity:'60–70%'},
      {name:'Maize',type:'Cereal',icon:'🌽',temp:'18–27°C',humidity:'50–80%'},
      {name:'Potato',type:'Root crop',icon:'🥔',temp:'15–20°C',humidity:'70–80%'},
      {name:'Beans',type:'Legume',icon:'🫛',temp:'18–30°C',humidity:'50–70%'},
      {name:'Wheat',type:'Cereal',icon:'🌾',temp:'15–25°C',humidity:'50–70%'},
      {name:'Lettuce',type:'Leafy green',icon:'🥬',temp:'15–20°C',humidity:'50–70%'}
    ]
  },
  sandy: {
    label:'Sandy soil',ph:'5.5–7.0',
    description:'Light, gritty soil that drains quickly and warms early. Choose crops that tolerate drier roots, and add compost to help retain moisture.',
    crops:[
      {name:'Carrot',type:'Root crop',icon:'🥕',temp:'16–24°C',humidity:'50–70%'},
      {name:'Watermelon',type:'Fruit',icon:'🍉',temp:'21–29°C',humidity:'50–70%'},
      {name:'Groundnut',type:'Legume',icon:'🥜',temp:'20–30°C',humidity:'50–70%'},
      {name:'Potato',type:'Root crop',icon:'🥔',temp:'15–20°C',humidity:'70–80%'},
      {name:'Radish',type:'Root crop',icon:'🌱',temp:'10–24°C',humidity:'50–70%'},
      {name:'Sweet potato',type:'Root crop',icon:'🍠',temp:'21–29°C',humidity:'60–80%'}
    ]
  },
  clay: {
    label:'Clay soil',ph:'5.5–7.5',
    description:'Fine, nutrient-rich soil that holds water well but can become compacted. Avoid working it when wet; crops that like consistent moisture are a good fit.',
    crops:[
      {name:'Broccoli',type:'Brassica',icon:'🥦',temp:'16–21°C',humidity:'60–80%'},
      {name:'Cabbage',type:'Leafy vegetable',icon:'🥬',temp:'15–20°C',humidity:'60–80%'},
      {name:'Peas',type:'Legume',icon:'🫛',temp:'13–18°C',humidity:'50–70%'},
      {name:'Rice',type:'Cereal',icon:'🌾',temp:'20–35°C',humidity:'70–90%'},
      {name:'Kale',type:'Leafy green',icon:'🥬',temp:'15–24°C',humidity:'50–70%'},
      {name:'Brussels sprouts',type:'Brassica',icon:'🌿',temp:'15–20°C',humidity:'60–80%'}
    ]
  },
  silty: {
    label:'Silty soil',ph:'6.0–7.0',
    description:'Smooth, fertile soil that retains moisture and is easy to cultivate. Keep it covered between plantings to protect its fine structure from erosion.',
    crops:[
      {name:'Spinach',type:'Leafy green',icon:'🥬',temp:'10–22°C',humidity:'50–70%'},
      {name:'Onion',type:'Bulb vegetable',icon:'🧅',temp:'13–24°C',humidity:'50–70%'},
      {name:'Tomato',type:'Fruit vegetable',icon:'🍅',temp:'18–27°C',humidity:'60–70%'},
      {name:'Wheat',type:'Cereal',icon:'🌾',temp:'15–25°C',humidity:'50–70%'},
      {name:'Cucumber',type:'Fruit vegetable',icon:'🥒',temp:'18–30°C',humidity:'60–70%'},
      {name:'Celery',type:'Vegetable',icon:'🌿',temp:'15–21°C',humidity:'60–70%'}
    ]
  },
  peaty: {
    label:'Peaty soil',ph:'4.0–5.5',
    description:'Dark, organic-rich soil that holds plenty of water and is often naturally acidic. Many roots and leafy crops do well once drainage is managed.',
    crops:[
      {name:'Blueberry',type:'Berry',icon:'🫐',temp:'16–24°C',humidity:'60–80%'},
      {name:'Potato',type:'Root crop',icon:'🥔',temp:'15–20°C',humidity:'70–80%'},
      {name:'Carrot',type:'Root crop',icon:'🥕',temp:'16–24°C',humidity:'50–70%'},
      {name:'Lettuce',type:'Leafy green',icon:'🥬',temp:'15–20°C',humidity:'50–70%'},
      {name:'Radish',type:'Root crop',icon:'🌱',temp:'10–24°C',humidity:'50–70%'},
      {name:'Beans',type:'Legume',icon:'🫛',temp:'18–30°C',humidity:'50–70%'}
    ]
  },
  chalky: {
    label:'Chalky soil',ph:'7.1–8.0',
    description:'Alkaline soil that tends to drain freely and can be stony. Select plants that tolerate higher pH, and add organic matter to improve moisture retention.',
    crops:[
      {name:'Cabbage',type:'Leafy vegetable',icon:'🥬',temp:'15–20°C',humidity:'60–80%'},
      {name:'Spinach',type:'Leafy green',icon:'🥬',temp:'10–22°C',humidity:'50–70%'},
      {name:'Beetroot',type:'Root crop',icon:'🫜',temp:'15–24°C',humidity:'50–70%'},
      {name:'Sweet corn',type:'Cereal',icon:'🌽',temp:'18–27°C',humidity:'50–80%'},
      {name:'Lavender',type:'Herb',icon:'🪻',temp:'18–30°C',humidity:'40–60%'},
      {name:'Thyme',type:'Herb',icon:'🌿',temp:'15–25°C',humidity:'40–60%'}
    ]
  },
  black: {
    label:'Black soil',ph:'6.5–8.0',
    description:'Often rich in clay and minerals, this dark soil stores moisture well. It can crack as it dries, so plan around its slow drainage and seasonal behavior.',
    crops:[
      {name:'Cotton',type:'Fibre crop',icon:'☁️',temp:'21–30°C',humidity:'50–70%'},
      {name:'Sorghum',type:'Cereal',icon:'🌾',temp:'25–32°C',humidity:'40–60%'},
      {name:'Soybean',type:'Legume',icon:'🫘',temp:'20–30°C',humidity:'50–70%'},
      {name:'Sunflower',type:'Oilseed',icon:'🌻',temp:'20–30°C',humidity:'40–60%'},
      {name:'Wheat',type:'Cereal',icon:'🌾',temp:'15–25°C',humidity:'50–70%'},
      {name:'Chickpea',type:'Legume',icon:'🫘',temp:'18–26°C',humidity:'40–60%'}
    ]
  },
  red: {
    label:'Red soil',ph:'5.5–7.0',
    description:'Typically well-drained soil with lower natural fertility. Compost and thoughtful watering can help, while hardy crops make the most of its good drainage.',
    crops:[
      {name:'Groundnut',type:'Legume',icon:'🥜',temp:'20–30°C',humidity:'50–70%'},
      {name:'Millet',type:'Cereal',icon:'🌾',temp:'25–32°C',humidity:'40–60%'},
      {name:'Sweet potato',type:'Root crop',icon:'🍠',temp:'21–29°C',humidity:'60–80%'},
      {name:'Pigeon pea',type:'Legume',icon:'🫛',temp:'20–30°C',humidity:'50–70%'},
      {name:'Cassava',type:'Root crop',icon:'🌿',temp:'22–30°C',humidity:'60–80%'},
      {name:'Sorghum',type:'Cereal',icon:'🌾',temp:'25–32°C',humidity:'40–60%'}
    ]
  },
  alluvial: {
    label:'Alluvial soil',ph:'6.0–7.5',
    description:'Usually fertile soil deposited by rivers, with a texture that can range from sandy to clay-rich. It supports many crops; check drainage in your particular field.',
    crops:[
      {name:'Rice',type:'Cereal',icon:'🌾',temp:'20–35°C',humidity:'70–90%'},
      {name:'Wheat',type:'Cereal',icon:'🌾',temp:'15–25°C',humidity:'50–70%'},
      {name:'Sugarcane',type:'Field crop',icon:'🎋',temp:'20–32°C',humidity:'60–80%'},
      {name:'Maize',type:'Cereal',icon:'🌽',temp:'18–27°C',humidity:'50–80%'},
      {name:'Lentil',type:'Legume',icon:'🫘',temp:'15–25°C',humidity:'40–60%'},
      {name:'Mustard',type:'Oilseed',icon:'🌼',temp:'10–25°C',humidity:'40–60%'}
    ]
  },
  laterite: {
    label:'Laterite soil',ph:'4.5–6.5',
    description:'Weathered, often acidic soil common in warm, wet regions. It may be low in nutrients, so organic matter and soil testing help guide crop choices.',
    crops:[
      {name:'Cashew',type:'Tree crop',icon:'🌰',temp:'24–32°C',humidity:'60–80%'},
      {name:'Tea',type:'Plantation crop',icon:'🍃',temp:'18–30°C',humidity:'70–90%'},
      {name:'Pineapple',type:'Fruit',icon:'🍍',temp:'20–30°C',humidity:'60–80%'},
      {name:'Cassava',type:'Root crop',icon:'🌿',temp:'22–30°C',humidity:'60–80%'},
      {name:'Sweet potato',type:'Root crop',icon:'🍠',temp:'21–29°C',humidity:'60–80%'},
      {name:'Coffee',type:'Plantation crop',icon:'☕',temp:'18–24°C',humidity:'60–80%'}
    ]
  }
};

const aliases = {
  loam:'loamy', sandysoil:'sandy', sand:'sandy', clayey:'clay', claysoil:'clay', siltysoil:'silty', silt:'silty', peatysoil:'peaty', peat:'peaty', chalk:'chalky', chalkysoil:'chalky', blacksoil:'black', regur:'black', redsoil:'red', alluvialsoil:'alluvial', riversoil:'alluvial', lateritesoil:'laterite'
};

const form = document.querySelector('#soil-form');
const input = document.querySelector('#soil-input');
const message = document.querySelector('#form-message');
const results = document.querySelector('#results');
const normalize = value => value.toLowerCase().replace(/\bsoil\b/g, '').replace(/[^a-z]/g, '');

function showGuide(rawValue) {
  const key = normalize(rawValue);
  const soilKey = soilGuides[key] ? key : aliases[key];
  if (!soilKey) {
    results.hidden = true;
    message.textContent = 'We don’t have that soil type yet. Try loamy, sandy, clay, silty, peaty, chalky, black, red, alluvial, or laterite.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }

  const guide = soilGuides[soilKey];
  message.textContent = '';
  input.removeAttribute('aria-invalid');
  document.querySelector('#soil-name').textContent = guide.label;
  document.querySelector('#soil-description').textContent = guide.description;
  document.querySelector('#soil-ph-value').textContent = guide.ph;
  document.querySelector('#result-count').textContent = `${guide.crops.length} crop ideas`;

  const grid = document.querySelector('#crop-grid');
  grid.replaceChildren();
  guide.crops.forEach(crop => {
    const card = document.createElement('article');
    card.className = 'crop-card';
    const top = document.createElement('div');
    top.className = 'crop-top';
    const icon = document.createElement('span');
    icon.className = 'crop-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = crop.icon;
    const tag = document.createElement('span');
    tag.className = 'crop-tag';
    tag.textContent = crop.type;
    top.append(icon, tag);
    const name = document.createElement('h3');
    name.textContent = crop.name;
    const subtitle = document.createElement('p');
    subtitle.className = 'crop-subtitle';
    subtitle.textContent = `A good match for ${guide.label.toLowerCase()}`;
    const climate = document.createElement('div');
    climate.className = 'climate';
    climate.append(makeClimateItem('☀️', 'Temperature', crop.temp), makeClimateItem('💧', 'Humidity', crop.humidity));
    card.append(top, name, subtitle, climate);
    grid.append(card);
  });
  results.hidden = false;
  results.scrollIntoView({behavior: 'smooth', block: 'start'});
}

function makeClimateItem(iconText, labelText, valueText) {
  const item = document.createElement('div');
  item.className = 'climate-item';
  const icon = document.createElement('span');
  icon.className = 'climate-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = iconText;
  const copy = document.createElement('div');
  copy.className = 'climate-copy';
  const label = document.createElement('span');
  label.textContent = labelText;
  const value = document.createElement('strong');
  value.textContent = valueText;
  copy.append(label, value);
  item.append(icon, copy);
  return item;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  showGuide(input.value.trim());
});

document.querySelectorAll('.soil-chip').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.soil;
    showGuide(input.value);
  });
});
