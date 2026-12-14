// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  white: { n: "White cards", count: 5076, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  blue: { n: "Blue cards", count: 4897, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  black: { n: "Black cards", count: 4944, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  red: { n: "Red cards", count: 4984, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  green: { n: "Green cards", count: 4867, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  multi: { n: "Multicolored cards", count: 4539, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  colorless: { n: "Colorless cards and artifacts", count: 3009, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  land: { n: "Lands", count: 1192, min: 0, person: 0, f: ["Set", "Rarity", "Artist", "Card type", "Subtype", "Mana cost", "Keywords", "Legal in", "Color"] },
  commander: { n: "Commanders", count: 3680, min: 0, person: 0, f: ["Color identity", "Set", "Rarity", "Artist", "Creature type", "Keywords"] },
  set: { n: "Sets and products", count: 370, min: 0, person: 0, f: ["Set type", "Block", "Released"] },
  artist: { n: "Card artists", count: 2463, min: 0, person: 0, f: ["Best-known cards", "Colors", "Sets"] }
};
