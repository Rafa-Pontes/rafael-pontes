import labambaImg from '../assets/labamba.webp'
import pokematchImg from '../assets/PokéMatchImg.webp'
import simuImg from '../assets/simuImg.webp'
import educonnectImg from '../assets/educonnect.webp'

export const digitalProjects = [
  {
    id: 'educonnect',
    title: 'EduConnect Agenda',
    category: 'Protótipo mobile',
    technologies: ['React Native', 'Expo', 'TypeScript'],
    description: 'Aplicativo mobile desenvolvido para facilitar o agendamento de reuniões entre pais, responsáveis e a equipe escolar, promovendo uma comunicação mais ágil e eficiente.',
    img: educonnectImg,
    alt: 'Interface mobile do EduConnect Agenda',
    link: 'https://github.com/Rafa-Pontes/EduconnectAgenda',
  },
  {
    id: 'pokematch',
    title: 'PokéMatch',
    category: 'Jogo web',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Criei um jogo da memória para desafiar o jogador a encontrar pares de Pokémon em até 60 segundos. Implementei o tabuleiro, três níveis de dificuldade e um ranking por tempo.',
    img: pokematchImg,
    alt: 'Tabuleiro do jogo da memória PokéMatch',
    link: 'https://github.com/Rafa-Pontes/MemoryGame',
    demoLink: 'https://memory-game-zeta-hazel.vercel.app/',
  },
  {
    id: 'simulador',
    title: 'Simulador de Lançamento',
    category: 'Simulação interativa',
    technologies: ['JavaScript', 'Canvas'],
    description: 'Para ajudar a entender como o ângulo e a força afetam um lançamento, desenvolvi um simulador que calcula e desenha a trajetória no Canvas.',
    img: simuImg,
    alt: 'Interface do simulador de lançamento',
    link: 'https://github.com/Rafa-Pontes/SimularDeLan-amento',
    demoLink: 'https://rafa-pontes.github.io/SimularDeLan-amento/',
  },
]

export const labProjects = [
  {
    id: 'labamba',
    title: 'Labamba',
    technologies: ['Arduino', 'C++'],
    description: 'Construí um brinquedo de parque em miniatura. O Arduino executa o código em C++ que controla os motores e os LEDs.',
    img: labambaImg,
    alt: 'Protótipo físico do brinquedo Labamba',
    link: 'https://github.com/Rafael705/Labamba',
  },
]
