// Common English words, 5-8 letters. A local list avoids obscure words with no definition.
const WORDS = `
apple beach bread brain chair cloud dance dream earth flame grape heart house juice lemon
light money music night ocean paint piano plant river smile snake stone storm table tiger
train water whale world youth anchor animal artist banana basket bridge bright butter camera
candle castle cheese circle coffee corner danger desert doctor dragon engine family farmer
flower forest friend garden guitar hammer island jacket jungle kitten ladder lesson market
mirror monkey orange pencil planet pocket rabbit rocket silver spring summer ticket tomato
travel tunnel window winter wizard yellow balance bicycle blanket cabinet captain ceiling
chicken country crystal curtain diamond dolphin evening feather freedom giraffe harvest
holiday journey kitchen lantern leather library machine monster morning mystery observe
octopus package pattern penguin picture pumpkin rainbow science shelter station teacher
thunder trouble village volcano weather airplane alphabet backpack birthday building calendar
champion children computer creature daughter dinosaur elephant festival fountain hospital
keyboard language magazine medicine mountain notebook painting platform question sandwich
shoulder squirrel sunshine triangle umbrella vacation
`.trim().split(/\s+/)

export function randomWord(previous) {
  let word
  do {
    word = WORDS[Math.floor(Math.random() * WORDS.length)]
  } while (word === previous)
  return word
}
