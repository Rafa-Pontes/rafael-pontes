import { FaJava } from 'react-icons/fa'
import { PiMicrosoftExcelLogoFill } from 'react-icons/pi'
import {
  SiArduino, SiBlender, SiClaude, SiCplusplus, SiCss, SiFigma, SiGit, SiGithub, SiHtml5, SiOpenai,
  SiJavascript, SiMysql, SiNodedotjs, SiReact, SiTypescript,
} from 'react-icons/si'
import { TbBrandReactNative } from 'react-icons/tb'

export const skillGroups = [
  {
    id: 'frontend',
    area: 'Front-end',
    tools: [
      { name: 'React', icon: SiReact, color: '#61DAFB', use: 'Interfaces web' },
      { name: 'HTML', icon: SiHtml5, color: '#E34F26', use: 'Estrutura de páginas' },
      { name: 'CSS', icon: SiCss, color: '#663399', use: 'Layouts responsivos' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', use: 'Interações e jogos web' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', use: 'Tipagem de código' },
    ],
  },
  {
    id: 'mobile',
    area: 'Mobile',
    tools: [
      { name: 'React Native', icon: TbBrandReactNative, color: '#61DAFB', use: 'Aplicativos mobile' },
    ],
  },
  {
    id: 'backend',
    area: 'Back-end',
    tools: [
      { name: 'Java', icon: FaJava, color: '#E76F00', use: 'Estudos de programação' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E', use: 'Scripts de automação' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1', use: 'Consultas em bancos relacionais' },
    ],
  },
  {
    id: 'hardware',
    area: 'Hardware',
    tools: [
      { name: 'Arduino', icon: SiArduino, color: '#00979D', use: 'Protótipos interativos' },
      { name: 'C++', icon: SiCplusplus, color: '#659AD2', use: 'Controle de motores e LEDs' },
    ],
  },
  {
    id: 'tools',
    area: 'Ferramentas',
    tools: [
      { name: 'Git', icon: SiGit, color: '#F05032', use: 'Controle de versões' },
      { name: 'GitHub', icon: SiGithub, color: '#F8F4F5', use: 'Publicação de código' },
      { name: 'Figma', icon: SiFigma, color: '#A259FF', use: 'Protótipos de interface' },
      { name: 'Blender 3D', icon: SiBlender, color: '#E87D0D', use: 'Modelagem 3D' },
      { name: 'Excel', icon: PiMicrosoftExcelLogoFill, color: '#33C481', use: 'Planilhas e relatórios' },
      { name: 'ChatGPT', icon: SiOpenai, color: '#10A37F', use: 'Inteligência artificial' },
      { name: 'Claude', icon: SiClaude, color: '#D97757', use: 'Inteligência artificial' },
    ],
  },
]
