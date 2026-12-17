// ===== Food photos (from Wikimedia Commons, free licenses) =====
// Each food name points to a photo file on Wikimedia Commons.
const PHOTO_BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";

const PHOTOS = {
    tomato:  { file: "Tomato_je.jpg",                         emoji: "🍅" },
    rice   : { url: "https://images.pexels.com/photos/13796760/pexels-photo-13796760.jpeg", emoji: "🍚" },
    egg:     { url: "https://images.pexels.com/photos/19891628/pexels-photo-19891628.jpeg", emoji: "🥚" },
    bread  : { url: "https://images.pexels.com/photos/8599720/pexels-photo-8599720.jpeg", emoji: "🍞" },
    potato : { url: "https://images.pexels.com/photos/4110456/pexels-photo-4110456.jpeg", emoji: "🥔" },
    onion:   { file: "Onion_on_White.JPG",                    emoji: "🧅" },
    noodles: { file: "Ramen_20121203.jpg",                    emoji: "🍜" },
    milk   : { url: "https://images.pexels.com/photos/12984540/pexels-photo-12984540.jpeg", emoji: "🥛" },
    banana : { url: "https://images.pexels.com/photos/1166648/pexels-photo-1166648.jpeg", emoji: "🍌" },
    cheese:  { file: "Emmentaler.jpg",                        emoji: "🧀" },
    cabbage: { url: "https://images.pexels.com/photos/40581879/pexels-photo-40581879.jpeg", emoji: "🥬" },
    chicken: { url: "https://images.pexels.com/photos/5769384/pexels-photo-5769384.jpeg", emoji: "🍗" },
    apple:   { file: "Apple_in_lightbox.jpg",                 emoji: "🍎" },
    greens:  { file: "Broccoli_and_cross_section_edit.jpg",   emoji: "🥦" },
    meal:    { file: "Oyakodon_003.jpg",                      emoji: "🍱" },

    // Lifestyle photos from Pexels (free to use)
    pxNoodles:  { url: "https://images.pexels.com/photos/12737797/pexels-photo-12737797.jpeg", emoji: "🍜" },
    pxTomatoes: { url: "https://images.pexels.com/photos/9816726/pexels-photo-9816726.jpeg",  emoji: "🍅" },
    pxSandwich: { url: "https://images.pexels.com/photos/31970812/pexels-photo-31970812.jpeg", emoji: "🥪" },
    pxTofu:     { url: "https://images.pexels.com/photos/7160695/pexels-photo-7160695.jpeg",  emoji: "🥗" },
    pxBanana:   { url: "https://images.pexels.com/photos/1166648/pexels-photo-1166648.jpeg",  emoji: "🍌" }
};

// Web address of a photo, in a small size so the page loads fast
function photoUrl(key, width) {
    if (PHOTOS[key].url) return PHOTOS[key].url + "?auto=compress&cs=tinysrgb&w=" + Math.round((width || 400) * 1.5);
    return PHOTO_BASE + encodeURIComponent(PHOTOS[key].file) + "?width=" + (width || 400);
}

// HTML for a photo. If the photo can't load, it shows the emoji instead.
function photoTag(key, className, width) {
    const p = PHOTOS[key];
    if (!p) return '<div class="emoji">🍽️</div>';
    // Fixed size so every photo looks the same, even before the CSS loads
    let size = '';
    if (className === 'food-photo') size = 'style="height:180px;object-fit:cover" ';
    if (className === 'chip-photo') size = 'style="width:34px;height:34px;object-fit:cover;border-radius:50%" ';
    if (className === 'diary-photo') size = 'style="width:44px;height:44px;object-fit:cover;border-radius:50%" ';
    if (className === '') size = 'style="width:64px;height:64px;object-fit:cover;border-radius:50%" ';
    return '<img class="' + className + '" ' + size + 'src="' + photoUrl(key, width) + '" alt="' + key + '" loading="lazy" ' +
           'onerror="this.outerHTML=\'<div class=&quot;emoji&quot;>' + p.emoji + '</div>\'">';
}
