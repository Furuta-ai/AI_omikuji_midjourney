// Midjourney専用プロンプトデータベース
const midjourneyPrompts = {
    fantasy: [
        "mystical forest with glowing mushrooms, ethereal lighting, magical atmosphere --ar 16:9 --v 7",
        "dragon soaring above ancient castle, cinematic lighting, epic fantasy scene --ar 21:9 --v 7",
        "enchanted crystal cave with floating gems, bioluminescent plants, otherworldly --ar 4:5 --v 7",
        "fairy tale cottage in enchanted meadow, soft morning light, whimsical style --ar 3:4 --v 7",
        "phoenix rising from flames, majestic wings spread, vibrant colors --ar 9:16 --v 7",
        "elven archer in moonlit clearing, silver bow, mystical arrows --ar 4:5 --v 7",
        "floating castle in the clouds, rainbow bridge, magical kingdom --ar 16:9 --v 7"
    ],
    portrait: [
        "portrait of wise elderly wizard, intricate robes, magical staff, studio lighting --ar 2:3 --v 7",
        "cyberpunk girl with neon hair, futuristic city background, dramatic lighting --ar 4:5 --v 7",
        "renaissance noble portrait, oil painting style, ornate clothing, classical --ar 3:4 --v 7",
        "steampunk inventor with goggles, brass machinery, Victorian era aesthetic --ar 2:3 --v 7",
        "ethereal elf princess, flowing dress, moonlight filtering through trees --ar 4:5 --v 7",
        "modern fashionista in tokyo street, colorful outfit, urban background --ar 4:5 --v 7",
        "ancient samurai warrior, traditional armor, cherry blossom backdrop --ar 3:4 --v 7"
    ],
    landscape: [
        "alien planet with twin suns, exotic flora, purple sky, sci-fi landscape --ar 21:9 --v 7",
        "japanese temple in cherry blossom season, serene atmosphere, soft pink petals --ar 16:9 --v 7",
        "underwater city with coral buildings, schools of fish, aquatic civilization --ar 21:9 --v 7",
        "mountain peak at golden hour, dramatic clouds, majestic vista --ar 16:9 --v 7",
        "northern lights over snowy tundra, aurora borealis, pristine wilderness --ar 21:9 --v 7",
        "tropical beach paradise, crystal clear water, palm trees swaying --ar 16:9 --v 7",
        "ancient forest with massive trees, sunbeams through canopy --ar 9:16 --v 7"
    ],
    scifi: [
        "sleek spaceship interior, holographic displays, futuristic control panels --ar 16:9 --v 7",
        "robot companion in post-apocalyptic world, weathered metal, overgrown ruins --ar 4:5 --v 7",
        "space station orbiting distant planet, stars and nebula backdrop --ar 16:9 --v 7",
        "cybernetic enhancement surgery, neon lighting, high-tech medical bay --ar 3:4 --v 7",
        "time traveler in temporal vortex, swirling energy, dimensional gateway --ar 9:16 --v 7",
        "android walking through neon-lit cyberpunk street, rain reflection --ar 4:5 --v 7",
        "massive space battle, laser beams, explosion effects in deep space --ar 21:9 --v 7"
    ],
    architecture: [
        "futuristic city skyline, glass spires, flying vehicles, utopian society --ar 21:9 --v 7",
        "gothic cathedral interior, stained glass windows, divine light rays --ar 9:16 --v 7",
        "modern minimalist house, clean lines, natural materials, zen garden --ar 16:9 --v 7",
        "ancient ruins overgrown with vines, mysterious atmosphere, lost civilization --ar 4:5 --v 7",
        "underwater dome city, marine life visible outside, advanced technology --ar 16:9 --v 7",
        "traditional japanese house with sliding doors, tatami mats, garden view --ar 4:3 --v 7",
        "art deco skyscraper at sunset, geometric patterns, golden lighting --ar 9:16 --v 7"
    ],
    abstract: [
        "flowing liquid metal, iridescent surface, abstract sculptural forms --ar 1:1 --v 7",
        "geometric patterns in vibrant colors, mandala design, psychedelic art --ar 1:1 --v 7",
        "particle explosion in space, cosmic dust, energy burst visualization --ar 16:9 --v 7",
        "crystalline structures, prismatic light refraction, diamond formations --ar 4:5 --v 7",
        "smoke and fire dance, elegant curves, monochromatic composition --ar 3:4 --v 7",
        "holographic data visualization, floating geometric shapes, neon colors --ar 16:9 --v 7",
        "abstract ocean waves, turquoise and white, minimalist composition --ar 21:9 --v 7"
    ],
    animals: [
        "majestic lion with flowing mane, golden savanna backdrop, wildlife photography --ar 4:5 --v 7",
        "humpback whale breaching ocean surface, dramatic splash, marine life --ar 16:9 --v 7",
        "colorful peacock displaying feathers, intricate patterns, natural beauty --ar 3:4 --v 7",
        "snow leopard on mountain ledge, piercing eyes, alpine environment --ar 4:5 --v 7",
        "monarch butterfly on wildflower, macro photography, delicate details --ar 1:1 --v 7",
        "red panda sleeping on tree branch, fluffy fur, bamboo forest --ar 4:5 --v 7",
        "eagle soaring over canyon, wings spread wide, dramatic landscape --ar 16:9 --v 7"
    ],
    food: [
        "gourmet ramen bowl, perfectly arranged toppings, steam rising, cozy restaurant --ar 4:5 --v 7",
        "colorful macarons arranged artistically, pastel colors, elegant presentation --ar 1:1 --v 7",
        "fresh sushi platter, vibrant colors, bamboo mat, minimalist styling --ar 16:9 --v 7",
        "homemade pizza with melted cheese, wood-fired oven, rustic kitchen --ar 4:3 --v 7",
        "tropical fruit smoothie bowl, fresh berries, coconut flakes, morning light --ar 1:1 --v 7",
        "artisanal coffee latte art, heart design, marble table, cozy cafe --ar 4:5 --v 7",
        "chocolate dessert tower, gold leaf, fine dining presentation --ar 3:4 --v 7"
    ]
};

// ジャンル名の日本語変換
const genreNames = {
    fantasy: "ファンタジー",
    portrait: "ポートレート", 
    landscape: "風景・自然",
    scifi: "SF・未来",
    architecture: "建築・空間",
    abstract: "抽象・アート",
    animals: "動物・生物",
    food: "料理・グルメ"
};

// DOM要素の取得
const genreSelect = document.getElementById('genreSelect');
const startButton = document.getElementById('startButton');
const resultSection = document.getElementById('resultSection');
const selectedGenre = document.getElementById('selectedGenre');
const promptTextarea = document.getElementById('promptTextarea');
const copyButton = document.getElementById('copyButton');
const copyStatus = document.getElementById('copyStatus');
const shareButton = document.getElementById('shareButton');
const retryButton = document.getElementById('retryButton');

// ランダムなプロンプトを選択する関数
function getRandomPrompt(selectedGenre = '') {
    let category;
    
    if (selectedGenre && midjourneyPrompts[selectedGenre]) {
        category = selectedGenre;
    } else {
        const categories = Object.keys(midjourneyPrompts);
        category = categories[Math.floor(Math.random() * categories.length)];
    }
    
    const categoryPrompts = midjourneyPrompts[category];
    const randomPrompt = categoryPrompts[Math.floor(Math.random() * categoryPrompts.length)];
    
    return {
        category: category,
        categoryName: genreNames[category],
        prompt: randomPrompt
    };
}

// 診断開始関数
function startDiagnosis() {
    const selectedGenreValue = genreSelect.value;
    
    // ボタンを無効化
    startButton.disabled = true;
    startButton.textContent = '診断中...';
    
    setTimeout(() => {
        const promptData = getRandomPrompt(selectedGenreValue);
        displayResult(promptData);
        
        // 結果セクションを表示
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
        
        // ボタンを元に戻す
        startButton.disabled = false;
        startButton.textContent = '🎲 診断スタート';
    }, 1000);
}

// 結果を表示する関数
function displayResult(promptData) {
    // ジャンル表示
    if (promptData.categoryName) {
        selectedGenre.textContent = `📂 ${promptData.categoryName}`;
        selectedGenre.style.display = 'block';
    } else {
        selectedGenre.style.display = 'none';
    }
    
    // プロンプトをテキストエリアに表示
    promptTextarea.value = promptData.prompt;
}

// プロンプトをコピーする関数
function copyPrompt() {
    promptTextarea.select();
    document.execCommand('copy');
    
    // モダンブラウザ向けのコピー機能も追加
    if (navigator.clipboard) {
        navigator.clipboard.writeText(promptTextarea.value);
    }
    
    copyStatus.textContent = '✅ コピーしました！';
    copyStatus.style.display = 'block';
    
    setTimeout(() => {
        copyStatus.style.display = 'none';
    }, 2000);
}

// Xでシェアする関数
function shareOnTwitter() {
    const currentPrompt = promptTextarea.value;
    const shareText = `今日のMidjourneyプロンプト✨\n\n"${currentPrompt}"\n\n#AIプロンプトおみくじ #Midjourney #AI画像生成`;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(tweetUrl, '_blank');
}

// リセット関数
function resetDiagnosis() {
    resultSection.style.display = 'none';
    genreSelect.value = '';
    promptTextarea.value = '';
    copyStatus.style.display = 'none';
    
    // トップにスクロール
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// イベントリスナーの設定
startButton.addEventListener('click', startDiagnosis);
copyButton.addEventListener('click', copyPrompt);
shareButton.addEventListener('click', shareOnTwitter);
retryButton.addEventListener('click', resetDiagnosis);

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', () => {
    console.log('AIプロンプトおみくじ（Midjourney専用版）が読み込まれました！');
});