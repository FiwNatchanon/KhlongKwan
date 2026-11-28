/**
 * Centralized static data and asset mappings for the Khlongkwan landing page.
 * All image paths resolve relative to the root index.html for local and Vercel hosting.
 */
window.KhlongkwanData = {
  PRICE: 1190,

  ASSETS: {
    style_pink: './asset/style_pink.webp',
    product_scene: './asset/product_scene.webp',
    craft: './asset/craft.webp',
    workshop: './asset/พวงกุญแจโบว์ลูกไม้หรูวินเทจ.png',
    editorial: './asset/editorial.webp',
    model: './asset/model.webp',
    magazine: './asset/magazine.webp',
    style_green: './asset/style_green.webp',
    style_cream: './asset/style_cream.webp',
    style_black: './asset/style_black.webp',
    style_blue: './asset/style_blue.webp',
    style_detail: './asset/style_detail.webp',
    box: './asset/box.webp',
    unboxing: './asset/unboxing.webp',
    hero: './asset/hero.webp',
    bag_pink: './asset/bag_pink.webp',
    bag_blue: './asset/bag_blue.webp',
    bag_green: './asset/bag_green.webp',
    bag_champagne: './asset/bag_champagne.webp',
    bag_black: './asset/bag_black.webp',
    story_pink: './asset/story_pink.webp',
    story_blue: './asset/story_blue.webp',
    story_green: './asset/story_green.webp',
    story_champagne: './asset/story_champagne.webp',
    story_black: './asset/story_black.webp',
    lookbook_six_looks: './asset/lookbook_six_looks.webp'
  },

  HERO_SLIDES: ['hero', 'editorial', 'magazine'],

  PRODUCTS: [
    {
      id: 'bussaba',
      name: 'BUSSABA',
      color: 'PINK · ชมพู',
      colorEn: 'PINK',
      key: 'pink',
      hex: '#DDA5AD',
      image: 'bag_pink',
      storyImage: 'story_pink',
      story: 'อ่อนหวาน สดใส โรแมนติก และมีความขี้เล่น',
      colorStory: 'สีชมพู — ความอ่อนโยนที่กล้าเปล่งประกาย สดใส โรแมนติก และเต็มไปด้วยความทรงจำดี ๆ',
      colorStoryEn: 'Pink — gentle yet radiant, joyful, romantic, and full of beautiful memories.'
    },
    {
      id: 'naphalai',
      name: 'NAPHALAI',
      color: 'BLUE · ฟ้า',
      colorEn: 'BLUE',
      key: 'blue',
      hex: '#9BB9D5',
      image: 'bag_blue',
      storyImage: 'story_blue',
      story: 'สงบ ละมุน อิสระ และเปี่ยมด้วยความฝัน',
      colorStory: 'สีฟ้า — อิสระเหมือนท้องฟ้าและทะเล สงบ ละมุน แต่มีความฝันที่ชัดเจน',
      colorStoryEn: 'Blue — as free as the sky and sea: calm, gentle, and guided by clear dreams.'
    },
    {
      id: 'morakot',
      name: 'MORAKOT',
      color: 'GREEN · เขียว',
      colorEn: 'GREEN',
      key: 'green',
      hex: '#9BA88B',
      image: 'bag_green',
      storyImage: 'story_green',
      story: 'สดชื่น เป็นธรรมชาติ และมั่นใจในความเรียบง่าย',
      colorStory: 'สีเขียว — พลังของการเริ่มต้นใหม่ สดชื่น เป็นธรรมชาติ และมั่นใจในตัวเอง',
      colorStoryEn: 'Green — the energy of a fresh start: refreshing, natural, and confidently simple.'
    },
    {
      id: 'saithong',
      name: 'SAI THONG',
      color: 'CHAMPAGNE · ครีมทอง',
      colorEn: 'CHAMPAGNE',
      key: 'cream',
      hex: '#C3A477',
      image: 'bag_champagne',
      storyImage: 'story_champagne',
      story: 'สง่างาม อบอุ่น คลาสสิก และเหนือกาลเวลา',
      colorStory: 'แชมเปญ — ความงามที่ไม่ต้องพยายาม อบอุ่น สุขุม และสง่างามเหนือกาลเวลา',
      colorStoryEn: 'Champagne — effortless beauty, warm and composed with timeless elegance.'
    },
    {
      id: 'ninkan',
      name: 'NIN KAN',
      color: 'BLACK · ดำ',
      colorEn: 'BLACK',
      key: 'black',
      hex: '#493A35',
      image: 'bag_black',
      storyImage: 'story_black',
      story: 'มีเสน่ห์ ลึกลับ เท่ และโดดเด่นอย่างมีชั้นเชิง',
      colorStory: 'สีดำ — เสน่ห์ของความแตกต่าง ลึกลับ มั่นใจ และโดดเด่นในแบบที่ไม่ต้องเอ่ยคำ',
      colorStoryEn: 'Black — the allure of contrast: mysterious, confident, and striking without a word.'
    }
  ]
};
