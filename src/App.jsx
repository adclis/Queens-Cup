import { useState } from "react";

const Q = {
  pink:     "#FF2EAD",
  pinkD:    "#CC1A8A",
  pinkL:    "#FF6FCC",
  lime:     "#C8E600",
  limeD:    "#9BB800",
  white:    "#FFFFFF",
  bg:       "#FFF0F9",
  bgCard:   "#FFFFFF",
  dark:     "#1A0012",
  gray:     "#8B7A86",
  grayL:    "#F3EDF1",
  border:   "#FFD6F0",
};

function QueensLogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <ellipse cx="68" cy="30" rx="22" ry="22" fill={Q.pink} />
      <circle cx="62" cy="24" r="3" fill="white" opacity=".8"/>
      <circle cx="70" cy="24" r="3" fill="white" opacity=".8"/>
      <circle cx="78" cy="24" r="3" fill="white" opacity=".8"/>
      <circle cx="62" cy="32" r="3" fill="white" opacity=".8"/>
      <circle cx="70" cy="32" r="3" fill="white" opacity=".8"/>
      <circle cx="78" cy="32" r="3" fill="white" opacity=".8"/>
      <circle cx="66" cy="40" r="3" fill="white" opacity=".8"/>
      <circle cx="74" cy="40" r="3" fill="white" opacity=".8"/>
      <rect x="44" y="48" width="8" height="28" rx="4" fill={Q.pink} transform="rotate(-35 44 48)"/>
      <path d="M10 55 L10 42 L20 50 L30 35 L40 50 L50 42 L50 55 Z" fill={Q.lime}/>
      <circle cx="10" cy="40" r="3" fill={Q.lime}/>
      <circle cx="30" cy="33" r="3" fill={Q.lime}/>
      <circle cx="50" cy="40" r="3" fill={Q.lime}/>
      <rect x="8" y="55" width="44" height="7" rx="3" fill={Q.lime}/>
      <path d="M5 68 Q35 62 75 65" stroke={Q.pink} strokeWidth="4" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

// ─── RANKING Cat C (153 atletas · 16 etapas) ─────────────
const rankC = [
  { rank:1, name:"Vivi Coelho", pts:4050 },
  { rank:2, name:"Ana Lucia Alge", pts:3000 },
  { rank:3, name:"Raiane Dias", pts:2850 },
  { rank:4, name:"Julia Mendes", pts:2600 },
  { rank:5, name:"Maria Ancila", pts:2550 },
  { rank:6, name:"Luciana Boeira", pts:2350 },
  { rank:7, name:"Fabiola Miyagima", pts:2300 },
  { rank:7, name:"Paula Feliz", pts:2300 },
  { rank:9, name:"Carlisa Gomes", pts:2200 },
  { rank:10, name:"Brenda Marques", pts:2150 },
  { rank:10, name:"Raissa Dias", pts:2150 },
  { rank:12, name:"Ana Paula Dallastella", pts:2000 },
  { rank:13, name:"Ana Mancini", pts:1750 },
  { rank:14, name:"Gisele S Benato", pts:1700 },
  { rank:15, name:"Carla Coelho", pts:1600 },
  { rank:16, name:"Fernanda Santos", pts:1150 },
  { rank:16, name:"Maiara Leal Spiaci", pts:1150 },
  { rank:18, name:"Ana Anjos", pts:1100 },
  { rank:18, name:"Paula Ferreira", pts:1100 },
  { rank:20, name:"Monica Bora", pts:1050 },
  { rank:21, name:"Fernanda Moreschi", pts:1000 },
  { rank:21, name:"Glaucia Leite", pts:1000 },
  { rank:23, name:"Camile Trezub", pts:750 },
  { rank:24, name:"Erika Hattori", pts:700 },
  { rank:24, name:"Mariane Salvalaggio", pts:700 },
  { rank:26, name:"Caroline Pasinato", pts:650 },
  { rank:26, name:"Cassiana Tonet", pts:650 },
  { rank:26, name:"Cris Casagrande", pts:650 },
  { rank:29, name:"Adriana Zaithammer", pts:600 },
  { rank:29, name:"Erika Moreira", pts:600 },
  { rank:29, name:"Fernanda Escobar", pts:600 },
  { rank:29, name:"Milena Mayer", pts:600 },
  { rank:29, name:"Vanessa Stadler", pts:600 },
  { rank:34, name:"Dayane Ramos", pts:550 },
  { rank:34, name:"Elis Benetti", pts:550 },
  { rank:34, name:"Maisa Kataiama", pts:550 },
  { rank:34, name:"Mariana Nogueira", pts:550 },
  { rank:34, name:"Regielly Coanialli", pts:550 },
  { rank:34, name:"Renata Suchek", pts:550 },
  { rank:34, name:"Tati de Oliveira", pts:550 },
  { rank:34, name:"Valentina Menegusso", pts:550 },
  { rank:34, name:"Valquiria Martins", pts:550 },
  { rank:34, name:"Vanessa Thomaz", pts:550 },
  { rank:44, name:"Fabiana Nunes", pts:500 },
  { rank:44, name:"Mauren Colombo", pts:500 },
  { rank:46, name:"Maira Daros", pts:450 },
  { rank:46, name:"Marcelina", pts:450 },
  { rank:46, name:"Silvia Schneider", pts:450 },
  { rank:49, name:"Isabela Rodrigues", pts:400 },
  { rank:49, name:"Martina Hffrichter", pts:400 },
  { rank:51, name:"Aline Gaensly", pts:350 },
  { rank:51, name:"Ana Carla M Rodrigues", pts:350 },
  { rank:51, name:"Cinta Liz", pts:350 },
  { rank:51, name:"Eliane Vieira", pts:350 },
  { rank:51, name:"Lara Macedo", pts:350 },
  { rank:51, name:"Lorena Cortiani", pts:350 },
  { rank:51, name:"Roberta Marder", pts:350 },
  { rank:58, name:"Ana Murbach", pts:300 },
  { rank:58, name:"Karla Cunha", pts:300 },
  { rank:58, name:"Katia Gomes", pts:300 },
  { rank:58, name:"Katiuza Brasil", pts:300 },
  { rank:62, name:"Elaine Maiorki", pts:250 },
  { rank:62, name:"Fabiany Lamboia", pts:250 },
  { rank:62, name:"Sandra Evelizi", pts:250 },
  { rank:65, name:"Danielle Sale", pts:200 },
  { rank:65, name:"Dina Santana", pts:200 },
  { rank:65, name:"Flavia Hass", pts:200 },
  { rank:65, name:"Maria Luisa Lincher (Malu)", pts:200 },
  { rank:65, name:"Monique Lazzari", pts:200 },
  { rank:65, name:"Nilshely", pts:200 },
  { rank:71, name:"Ana V Rigolino", pts:150 },
  { rank:71, name:"Dani Borba", pts:150 },
  { rank:71, name:"Geovana Machado", pts:150 },
  { rank:71, name:"Kelen Ribeiro", pts:150 },
  { rank:71, name:"Rebecca", pts:150 },
  { rank:71, name:"Vanessa Schultz", pts:150 },
  { rank:77, name:"Alicia Moss", pts:100 },
  { rank:77, name:"Aline Henz", pts:100 },
  { rank:77, name:"Amanda Nogueira", pts:100 },
  { rank:77, name:"Barbara Luvison", pts:100 },
  { rank:77, name:"Bianca Behrens", pts:100 },
  { rank:77, name:"Danielle Konrad", pts:100 },
  { rank:77, name:"Danile Lima", pts:100 },
  { rank:77, name:"Fabiana Mendes", pts:100 },
  { rank:77, name:"Fabiana Zapzalka", pts:100 },
  { rank:77, name:"Fernanda Gusso", pts:100 },
  { rank:77, name:"Gabriela Sivek", pts:100 },
  { rank:77, name:"Joelly Michelle", pts:100 },
  { rank:77, name:"Karine Duarte", pts:100 },
  { rank:77, name:"Katyulce Ribas", pts:100 },
  { rank:77, name:"Kelly Ribeiro", pts:100 },
  { rank:77, name:"Leila Caetano", pts:100 },
  { rank:77, name:"Leticia Girata", pts:100 },
  { rank:77, name:"Maria Claudia Rebelato", pts:100 },
  { rank:77, name:"Maria Emilia Staczuk", pts:100 },
  { rank:77, name:"Mylla Murta", pts:100 },
  { rank:77, name:"Pri Santiago", pts:100 },
  { rank:77, name:"Rosangela Pretko", pts:100 },
  { rank:77, name:"Sara Vdal", pts:100 },
  { rank:77, name:"Thais Wabesky", pts:100 },
  { rank:101, name:"Aghata Wuicik", pts:50 },
  { rank:101, name:"Ale Nunes", pts:50 },
  { rank:101, name:"Alice Kubo", pts:50 },
  { rank:101, name:"Alice Losso", pts:50 },
  { rank:101, name:"Ana Cristina Pretto", pts:50 },
  { rank:101, name:"Ana Paula Constantino", pts:50 },
  { rank:101, name:"Andreia Latreille", pts:50 },
  { rank:101, name:"Arizla Fernandes", pts:50 },
  { rank:101, name:"Betania Donatao", pts:50 },
  { rank:101, name:"Bianca Belotti", pts:50 },
  { rank:101, name:"Bruna Naday", pts:50 },
  { rank:101, name:"Camila Almeida", pts:50 },
  { rank:101, name:"Camila Nobell", pts:50 },
  { rank:101, name:"Carol Westphalen", pts:50 },
  { rank:101, name:"Cindi Carmelo", pts:50 },
  { rank:101, name:"Daisy Pereira", pts:50 },
  { rank:101, name:"Debora Balaban", pts:50 },
  { rank:101, name:"Deny Segantini", pts:50 },
  { rank:101, name:"Erika Cassotti", pts:50 },
  { rank:101, name:"Fabiana Kropernicki", pts:50 },
  { rank:101, name:"Felicita Sade", pts:50 },
  { rank:101, name:"Fernanda Mariano", pts:50 },
  { rank:101, name:"Fernanda Risnei", pts:50 },
  { rank:101, name:"Flavia Santos", pts:50 },
  { rank:101, name:"Gilmara Coronado", pts:50 },
  { rank:101, name:"Giselle Duarte", pts:50 },
  { rank:101, name:"Juliana Fukushima", pts:50 },
  { rank:101, name:"Kamile Enzo", pts:50 },
  { rank:101, name:"Karina Menegusso", pts:50 },
  { rank:101, name:"Laressa Bassetti", pts:50 },
  { rank:101, name:"Leidi Brancher", pts:50 },
  { rank:101, name:"Leticia Kawata", pts:50 },
  { rank:101, name:"Lucianna Wieler", pts:50 },
  { rank:101, name:"Maira Campos", pts:50 },
  { rank:101, name:"Marcia Nonnenmacher", pts:50 },
  { rank:101, name:"Mariana Kroernicki", pts:50 },
  { rank:101, name:"Marina Nero", pts:50 },
  { rank:101, name:"Mayra Favoretto", pts:50 },
  { rank:101, name:"Pathy Valerio", pts:50 },
  { rank:101, name:"Patrica Farracha", pts:50 },
  { rank:101, name:"Patricia Calgaro", pts:50 },
  { rank:101, name:"Paula Requiao", pts:50 },
  { rank:101, name:"Pri Melo", pts:50 },
  { rank:101, name:"Rafaella Krelling", pts:50 },
  { rank:101, name:"Renata Emy Kuradomi", pts:50 },
  { rank:101, name:"Roberta R. Dias", pts:50 },
  { rank:101, name:"Samantha Cim", pts:50 },
  { rank:101, name:"Tatiane Balbinotti", pts:50 },
  { rank:101, name:"Tatiane Belotti", pts:50 },
  { rank:101, name:"Tatiane Tosato", pts:50 },
  { rank:101, name:"Thais Cassoti", pts:50 },
  { rank:101, name:"Valery Riechi", pts:50 },
  { rank:101, name:"Vanessa Leandro", pts:50 },
];

// ─── RANKING Cat D (250 atletas · 16 etapas) ─────────────
const rankD = [
  { rank:1, name:"Dayane Ramos", pts:7450 },
  { rank:2, name:"Camila Almeida", pts:6000 },
  { rank:3, name:"Cristiane Lirmann", pts:5650 },
  { rank:4, name:"Eliane Fabrini", pts:4850 },
  { rank:5, name:"Julliane Azevedo", pts:3500 },
  { rank:5, name:"Patty Calgaro", pts:3500 },
  { rank:7, name:"Gabriela Bossardi", pts:3250 },
  { rank:8, name:"Ale Nunes", pts:3200 },
  { rank:9, name:"Mauren Colombo", pts:3150 },
  { rank:9, name:"Rafaela Almeida", pts:3150 },
  { rank:11, name:"Fernanda Moreira", pts:2950 },
  { rank:12, name:"Aimee Garcias", pts:2900 },
  { rank:12, name:"Aline Henz", pts:2900 },
  { rank:14, name:"Soraya Palanicki", pts:2750 },
  { rank:15, name:"Cintia Claudino", pts:2400 },
  { rank:16, name:"Tatiana Stadler", pts:2300 },
  { rank:17, name:"Danielle Konrad", pts:2250 },
  { rank:17, name:"Julia Torres", pts:2250 },
  { rank:19, name:"Adri Vidal", pts:2100 },
  { rank:20, name:"Vanessa Thomaz", pts:1950 },
  { rank:21, name:"Daisy Pereira", pts:1900 },
  { rank:22, name:"Daniele Pandini", pts:1800 },
  { rank:22, name:"Malu Lincher", pts:1800 },
  { rank:24, name:"Adclis Souza", pts:1700 },
  { rank:25, name:"Cleide Bruel", pts:1650 },
  { rank:26, name:"Julia Barros", pts:1550 },
  { rank:26, name:"Patricia Cruz", pts:1550 },
  { rank:28, name:"Isadora Cirico", pts:1450 },
  { rank:29, name:"Elisiane Berno", pts:1250 },
  { rank:30, name:"Francieli Procopio", pts:1200 },
  { rank:30, name:"Karine Age", pts:1200 },
  { rank:32, name:"Mayan Malatesta", pts:1100 },
  { rank:33, name:"Fatima Santos", pts:1050 },
  { rank:33, name:"Monique de Lazzari", pts:1050 },
  { rank:35, name:"Arizla Fernandes", pts:1000 },
  { rank:35, name:"Jessica Pavin", pts:1000 },
  { rank:35, name:"Thais Wabesky", pts:1000 },
  { rank:38, name:"Karla Cunha", pts:950 },
  { rank:38, name:"Raquel Lucca", pts:950 },
  { rank:40, name:"Carol Raizer", pts:900 },
  { rank:40, name:"Katyulce Ribas", pts:900 },
  { rank:40, name:"Silvia Schneider", pts:900 },
  { rank:43, name:"Gabriela Sivek", pts:800 },
  { rank:43, name:"Monique Chalupe", pts:800 },
  { rank:45, name:"Elaine Oleczewski", pts:750 },
  { rank:45, name:"Luciana V Souto", pts:750 },
  { rank:45, name:"Nicole Taciane", pts:750 },
  { rank:45, name:"Samara Mazetto", pts:750 },
  { rank:49, name:"Jacqueline Saldanha", pts:700 },
  { rank:49, name:"Rosmary Krasinski", pts:700 },
  { rank:49, name:"Sarah Leal", pts:700 },
  { rank:52, name:"Juliana Coelho", pts:650 },
  { rank:52, name:"Leidi Brancher", pts:650 },
  { rank:52, name:"Perla Soteras", pts:650 },
  { rank:55, name:"Alexandra Forillo", pts:600 },
  { rank:55, name:"Dani Moro", pts:600 },
  { rank:55, name:"Liana", pts:600 },
  { rank:58, name:"Alexandra Driessen", pts:550 },
  { rank:58, name:"Andrea Slonski", pts:550 },
  { rank:58, name:"Andresa R da Silva", pts:550 },
  { rank:58, name:"Camila Teodosio", pts:550 },
  { rank:58, name:"Carolina Mocelin", pts:550 },
  { rank:58, name:"Caroline Ruppel", pts:550 },
  { rank:58, name:"Daniela Zarichta", pts:550 },
  { rank:58, name:"Elisa Andrade", pts:550 },
  { rank:58, name:"Flavia Ibrahim", pts:550 },
  { rank:58, name:"Gabriela Aguiar", pts:550 },
  { rank:58, name:"Isabela Rodrigues", pts:550 },
  { rank:58, name:"Mariana Zoller", pts:550 },
  { rank:58, name:"Mayra Rebello", pts:550 },
  { rank:58, name:"Mylla Murta", pts:550 },
  { rank:58, name:"Paula Silka", pts:550 },
  { rank:58, name:"Sara Vidal", pts:550 },
  { rank:74, name:"Alessandra Gabardo", pts:500 },
  { rank:74, name:"Laressa Bassetti", pts:500 },
  { rank:74, name:"Larissa Murakami", pts:500 },
  { rank:77, name:"Arlene Philipsen", pts:450 },
  { rank:77, name:"Erika Moreira", pts:450 },
  { rank:77, name:"Maria Cristina Lima", pts:450 },
  { rank:77, name:"Maria Fernanda Geara", pts:450 },
  { rank:81, name:"Glendha Silva", pts:400 },
  { rank:81, name:"Lara Nogueira", pts:400 },
  { rank:81, name:"Liliana Camelier", pts:400 },
  { rank:81, name:"Martina Mayer", pts:400 },
  { rank:81, name:"Paula Werle", pts:400 },
  { rank:86, name:"Amanda Capellani", pts:350 },
  { rank:86, name:"Andrea Rodrigues", pts:350 },
  { rank:86, name:"Andressa Roberto", pts:350 },
  { rank:86, name:"Apoenna Castro", pts:350 },
  { rank:86, name:"Bianca Maiorki", pts:350 },
  { rank:86, name:"Bruna Moribe", pts:350 },
  { rank:86, name:"Carolilne Rosa", pts:350 },
  { rank:86, name:"Eliana Vieira", pts:350 },
  { rank:86, name:"Eliziane Lara", pts:350 },
  { rank:86, name:"Emilly Alves", pts:350 },
  { rank:86, name:"Gisselli Badoch", pts:350 },
  { rank:86, name:"Isabela Hermont", pts:350 },
  { rank:86, name:"Jenifer Chee", pts:350 },
  { rank:86, name:"Luana Degraf", pts:350 },
  { rank:86, name:"Maisa", pts:350 },
  { rank:86, name:"Milena Mayer", pts:350 },
  { rank:86, name:"Monique Milfont", pts:350 },
  { rank:86, name:"Nina", pts:350 },
  { rank:86, name:"Rayara Gaboardi Cavali", pts:350 },
  { rank:86, name:"Sandra Toloti", pts:350 },
  { rank:86, name:"Sonia Bombardeli", pts:350 },
  { rank:107, name:"Bianca Biseto", pts:300 },
  { rank:107, name:"Genilma Moura", pts:300 },
  { rank:107, name:"Isabelle Gorski", pts:300 },
  { rank:107, name:"Jaqueline B.Santana", pts:300 },
  { rank:107, name:"Rose Escudero", pts:300 },
  { rank:112, name:"Adriana Wolpe", pts:250 },
  { rank:112, name:"Andreia Latreille", pts:250 },
  { rank:112, name:"Aniele", pts:250 },
  { rank:112, name:"Dolores", pts:250 },
  { rank:112, name:"Fabiana Nunes", pts:250 },
  { rank:112, name:"Fabiany Lamboia", pts:250 },
  { rank:112, name:"Julia Dallastella", pts:250 },
  { rank:112, name:"Juliana Fukushima", pts:250 },
  { rank:112, name:"Maria Carolina Zatar", pts:250 },
  { rank:112, name:"Mayra Castro", pts:250 },
  { rank:112, name:"Neti", pts:250 },
  { rank:112, name:"Taline Santos", pts:250 },
  { rank:124, name:"Ana Murbach", pts:200 },
  { rank:124, name:"Beatriz Kohlenberger", pts:200 },
  { rank:124, name:"Daiane Santos", pts:200 },
  { rank:124, name:"Daniela Mengarda", pts:200 },
  { rank:124, name:"Deise Correa", pts:200 },
  { rank:124, name:"Dewi", pts:200 },
  { rank:124, name:"Ericka Hattori", pts:200 },
  { rank:124, name:"Fabiana Zapzalka", pts:200 },
  { rank:124, name:"Fabricia Knaut", pts:200 },
  { rank:124, name:"Fernanda Mousfi", pts:200 },
  { rank:124, name:"Janina Z Cruz", pts:200 },
  { rank:124, name:"Karizhiani Sperandio", pts:200 },
  { rank:124, name:"Kelly Ribeiro", pts:200 },
  { rank:124, name:"Leticia Dávilla", pts:200 },
  { rank:124, name:"Marina Alcazar", pts:200 },
  { rank:124, name:"Monica Bora", pts:200 },
  { rank:124, name:"Stella Santana", pts:200 },
  { rank:124, name:"Stephanie Rigon", pts:200 },
  { rank:124, name:"Thalysa Meyer", pts:200 },
  { rank:143, name:"Ana Paula Cunha", pts:150 },
  { rank:143, name:"Fernanda Azzoni", pts:150 },
  { rank:143, name:"Larissa Grabowski", pts:150 },
  { rank:143, name:"Neia Corsini", pts:150 },
  { rank:143, name:"Paula Seegmueller", pts:150 },
  { rank:148, name:"Bianca Traiano", pts:100 },
  { rank:148, name:"Bruna Ribeiro", pts:100 },
  { rank:148, name:"Camila Neves", pts:100 },
  { rank:148, name:"Carol Brunetto", pts:100 },
  { rank:148, name:"Dana Wolf", pts:100 },
  { rank:148, name:"Fernanda Gusso", pts:100 },
  { rank:148, name:"Franciele Alarcon", pts:100 },
  { rank:148, name:"Franciele Schuarça", pts:100 },
  { rank:148, name:"Harumi Watanabe", pts:100 },
  { rank:148, name:"Iris de Oliveira", pts:100 },
  { rank:148, name:"Liliane Tinoco", pts:100 },
  { rank:148, name:"Michele Guerra", pts:100 },
  { rank:148, name:"Patricia Bonilha", pts:100 },
  { rank:148, name:"Paula Chavinski", pts:100 },
  { rank:148, name:"Paula Rupp", pts:100 },
  { rank:148, name:"Priscila Dups", pts:100 },
  { rank:148, name:"Sophia Goulart", pts:100 },
  { rank:148, name:"Tamara Heinrichs", pts:100 },
  { rank:148, name:"Tatieli Carvalho", pts:100 },
  { rank:167, name:"Alana Koskodai", pts:50 },
  { rank:167, name:"Alexandra Araujo", pts:50 },
  { rank:167, name:"Aline Baldon", pts:50 },
  { rank:167, name:"Amanda Bittencourt", pts:50 },
  { rank:167, name:"Ana Baldon", pts:50 },
  { rank:167, name:"Ana Claudia", pts:50 },
  { rank:167, name:"Ana Piva", pts:50 },
  { rank:167, name:"Andressa Bassetti", pts:50 },
  { rank:167, name:"Angelica Ribeiro", pts:50 },
  { rank:167, name:"Antonella", pts:50 },
  { rank:167, name:"Arlene Borba", pts:50 },
  { rank:167, name:"Barbara P Bocutti", pts:50 },
  { rank:167, name:"Bia Molteni", pts:50 },
  { rank:167, name:"Bruna Greggio", pts:50 },
  { rank:167, name:"Carol Klein", pts:50 },
  { rank:167, name:"Caroline Staine", pts:50 },
  { rank:167, name:"Cassiana Tonet", pts:50 },
  { rank:167, name:"Catiele Cava", pts:50 },
  { rank:167, name:"Cintia Rompkovski", pts:50 },
  { rank:167, name:"Clariana Maranha", pts:50 },
  { rank:167, name:"Cleire Curkarevicz", pts:50 },
  { rank:167, name:"Daniela Assis", pts:50 },
  { rank:167, name:"Danielle Sus", pts:50 },
  { rank:167, name:"Debora Balaban", pts:50 },
  { rank:167, name:"Eliane Laurindo", pts:50 },
  { rank:167, name:"Eliara Balaban", pts:50 },
  { rank:167, name:"Eneli Brasil", pts:50 },
  { rank:167, name:"Evelize dos Santos", pts:50 },
  { rank:167, name:"Evelyn Gretervil", pts:50 },
  { rank:167, name:"Fabiola Moraes", pts:50 },
  { rank:167, name:"Fabiula Genero", pts:50 },
  { rank:167, name:"Fernanda Escobar", pts:50 },
  { rank:167, name:"Fernanda Xavier", pts:50 },
  { rank:167, name:"Flavia Almeida Pereira", pts:50 },
  { rank:167, name:"Gabi Nasser", pts:50 },
  { rank:167, name:"Gabriela Bobato", pts:50 },
  { rank:167, name:"Giovana Libretti", pts:50 },
  { rank:167, name:"Giovana Peples", pts:50 },
  { rank:167, name:"Gisele Bet", pts:50 },
  { rank:167, name:"Iolanda", pts:50 },
  { rank:167, name:"Isadora Paulo", pts:50 },
  { rank:167, name:"Janete Dresh", pts:50 },
  { rank:167, name:"Jo Marcolan", pts:50 },
  { rank:167, name:"Josi Carvalho", pts:50 },
  { rank:167, name:"Josy Moura", pts:50 },
  { rank:167, name:"Juliana Procopio", pts:50 },
  { rank:167, name:"Karina Talamini", pts:50 },
  { rank:167, name:"Karol Boriollo", pts:50 },
  { rank:167, name:"Larissa Bento Villanti", pts:50 },
  { rank:167, name:"Larissa Ferioli", pts:50 },
  { rank:167, name:"Larumi Watanabe", pts:50 },
  { rank:167, name:"Leticia Otto", pts:50 },
  { rank:167, name:"Leticia Rezende", pts:50 },
  { rank:167, name:"Liana Abatti", pts:50 },
  { rank:167, name:"Luciane Eichenberger", pts:50 },
  { rank:167, name:"M Eduarda Schilickman", pts:50 },
  { rank:167, name:"Marcela Costacurta", pts:50 },
  { rank:167, name:"Mari Dumke", pts:50 },
  { rank:167, name:"Maria Cecilia Cunha", pts:50 },
  { rank:167, name:"Mariana M.Brito", pts:50 },
  { rank:167, name:"Maxine Vessaro", pts:50 },
  { rank:167, name:"Mayra Favoretto", pts:50 },
  { rank:167, name:"Milena Miranda", pts:50 },
  { rank:167, name:"Nathlyn Palma", pts:50 },
  { rank:167, name:"Nicole S Lima", pts:50 },
  { rank:167, name:"Pri Floriano", pts:50 },
  { rank:167, name:"Priscila Hernandes", pts:50 },
  { rank:167, name:"Rafa Tiepo", pts:50 },
  { rank:167, name:"Rafaela Bedin", pts:50 },
  { rank:167, name:"Rafaela Sobreiro", pts:50 },
  { rank:167, name:"Regiane Cardoso", pts:50 },
  { rank:167, name:"Regiane Cordeiro", pts:50 },
  { rank:167, name:"Regielly Cognialli", pts:50 },
  { rank:167, name:"Roberta Dittrich", pts:50 },
  { rank:167, name:"Roberta Guimaraes", pts:50 },
  { rank:167, name:"Rosa Reis", pts:50 },
  { rank:167, name:"Rosiane Oliveira", pts:50 },
  { rank:167, name:"Talita Cantarella", pts:50 },
  { rank:167, name:"Tati Pangracio", pts:50 },
  { rank:167, name:"Tatiana Moro", pts:50 },
  { rank:167, name:"Valentina Calgaro", pts:50 },
  { rank:167, name:"Vanessa Perez", pts:50 },
  { rank:167, name:"Vanessa Siva", pts:50 },
  { rank:167, name:"Vivian V Pereira", pts:50 },
];

// ─── RANKING Cat E (254 atletas · 16 etapas) ─────────────
const rankE = [
  { rank:1, name:"Genilma Moura", pts:5850 },
  { rank:2, name:"Julia de Barros", pts:5000 },
  { rank:3, name:"Cassiana Vieira", pts:4750 },
  { rank:4, name:"Liliana Camelier", pts:3350 },
  { rank:5, name:"Adclis Souza", pts:3250 },
  { rank:6, name:"Ana Paula F. Melo", pts:3050 },
  { rank:7, name:"Elisa Andrade", pts:3000 },
  { rank:8, name:"Leticia Rezende", pts:2950 },
  { rank:9, name:"Caroline Cunha", pts:2850 },
  { rank:10, name:"Beatriz Ogata", pts:2650 },
  { rank:11, name:"Natalie Thome", pts:2600 },
  { rank:12, name:"Nastassia Yurk", pts:2400 },
  { rank:13, name:"Janaina Torres", pts:2300 },
  { rank:14, name:"Catherine Castro", pts:2250 },
  { rank:15, name:"Luciane Melo", pts:1950 },
  { rank:16, name:"Vanessa Perez Alvarez", pts:1900 },
  { rank:17, name:"Talita Fabene", pts:1850 },
  { rank:18, name:"Isabela Hermont", pts:1800 },
  { rank:18, name:"Monique Chalupe", pts:1800 },
  { rank:20, name:"Raquel Lucca", pts:1750 },
  { rank:20, name:"Stella Santana", pts:1750 },
  { rank:22, name:"Andressa Almeida", pts:1700 },
  { rank:23, name:"Adri Vidal", pts:1600 },
  { rank:24, name:"Laura Moreschi", pts:1500 },
  { rank:25, name:"Maxine Vessaro", pts:1450 },
  { rank:26, name:"Juliana Torres", pts:1250 },
  { rank:27, name:"Amanda Bittencourt", pts:1200 },
  { rank:28, name:"Cristiane Favorito", pts:1150 },
  { rank:29, name:"Bruna Moribe", pts:1100 },
  { rank:29, name:"Cristiane Lirmann", pts:1100 },
  { rank:29, name:"Monique De Lazari", pts:1100 },
  { rank:32, name:"Leticia Gnoatto", pts:1050 },
  { rank:33, name:"Francielli Scarpetta", pts:1000 },
  { rank:34, name:"Lize Fiori", pts:950 },
  { rank:35, name:"Daniele Pandini", pts:900 },
  { rank:35, name:"Karine Age", pts:900 },
  { rank:35, name:"Karol Boriolo", pts:900 },
  { rank:35, name:"Luisa Socher", pts:900 },
  { rank:39, name:"Larissa Bento Villanti", pts:800 },
  { rank:39, name:"Rose Esudero", pts:800 },
  { rank:41, name:"Arlene Borba", pts:750 },
  { rank:41, name:"Isabelle Gorski", pts:750 },
  { rank:41, name:"Paula Fukishima", pts:750 },
  { rank:44, name:"Bruna Greggio", pts:650 },
  { rank:44, name:"Luna", pts:650 },
  { rank:44, name:"Nicole S Lima", pts:650 },
  { rank:47, name:"Camila Dellatorre", pts:600 },
  { rank:47, name:"Eunice Munhoz", pts:600 },
  { rank:47, name:"Mari Dagostin", pts:600 },
  { rank:47, name:"Nathy Palma", pts:600 },
  { rank:47, name:"Renata Sartori", pts:600 },
  { rank:52, name:"Alice Bruel", pts:550 },
  { rank:52, name:"Amanda Macuco", pts:550 },
  { rank:52, name:"Ana Baldon", pts:550 },
  { rank:52, name:"Arlene Philippsen", pts:550 },
  { rank:52, name:"Camila Casagrande", pts:550 },
  { rank:52, name:"Camila Yanaza", pts:550 },
  { rank:52, name:"Carol Raizer", pts:550 },
  { rank:52, name:"Cristiane B.Walldraf", pts:550 },
  { rank:52, name:"Elaine Oleczewski", pts:550 },
  { rank:52, name:"Eliane Fabrini", pts:550 },
  { rank:52, name:"Giovanna Beckert", pts:550 },
  { rank:52, name:"Helene Fortes", pts:550 },
  { rank:52, name:"Janete Dresh", pts:550 },
  { rank:52, name:"Jeanine Gorski", pts:550 },
  { rank:52, name:"Laura Carraro", pts:550 },
  { rank:52, name:"Luana Degraf", pts:550 },
  { rank:52, name:"Michely Matzenbacher", pts:550 },
  { rank:52, name:"Paula Silka", pts:550 },
  { rank:52, name:"Pietra Bergamini", pts:550 },
  { rank:52, name:"Tatiane Ballio", pts:550 },
  { rank:52, name:"Tatiele Carvalho", pts:550 },
  { rank:73, name:"Jaqueline Santana", pts:500 },
  { rank:73, name:"Karine Stresser", pts:500 },
  { rank:73, name:"Neia Corsini", pts:500 },
  { rank:73, name:"Rafaela Angelo", pts:500 },
  { rank:77, name:"Brenda Leal", pts:450 },
  { rank:77, name:"Maria Fernanda Geara", pts:450 },
  { rank:79, name:"Francielli Kroetz", pts:400 },
  { rank:79, name:"Liliane Tinoco", pts:400 },
  { rank:79, name:"Luma Dias", pts:400 },
  { rank:79, name:"Patricia Bonilha", pts:400 },
  { rank:79, name:"Rafaela Bedin", pts:400 },
  { rank:79, name:"Rafaela Tiepo", pts:400 },
  { rank:79, name:"Thais Wabesky", pts:400 },
  { rank:86, name:"Anna Paula Tonedo", pts:350 },
  { rank:86, name:"Arizla", pts:350 },
  { rank:86, name:"Beatriz Kuinitz", pts:350 },
  { rank:86, name:"Debora Viana", pts:350 },
  { rank:86, name:"Dolores Folador", pts:350 },
  { rank:86, name:"Eliziane Lara", pts:350 },
  { rank:86, name:"Gabriela Guerreiro", pts:350 },
  { rank:86, name:"Isadora Freitas", pts:350 },
  { rank:86, name:"Karla Ruggieri", pts:350 },
  { rank:86, name:"Leticia Re", pts:350 },
  { rank:86, name:"Lorena Ordonez", pts:350 },
  { rank:86, name:"Maria Julia Pedrosa", pts:350 },
  { rank:86, name:"Milena Hortz", pts:350 },
  { rank:86, name:"Priscila", pts:350 },
  { rank:86, name:"Priscila Toyama", pts:350 },
  { rank:86, name:"Silvia Schneider", pts:350 },
  { rank:86, name:"Soraya Palanicki", pts:350 },
  { rank:86, name:"Taiz Paiva", pts:350 },
  { rank:104, name:"Adriana Azinari", pts:300 },
  { rank:104, name:"Camila Torres", pts:300 },
  { rank:104, name:"Nicole Ewert", pts:300 },
  { rank:107, name:"Angelica Hasson", pts:250 },
  { rank:107, name:"Aniele", pts:250 },
  { rank:107, name:"Cintia Kavilhuka", pts:250 },
  { rank:107, name:"Evandra Schickmann", pts:250 },
  { rank:107, name:"Helen Habinoski", pts:250 },
  { rank:107, name:"Julia Licnevski", pts:250 },
  { rank:107, name:"Simone Skravonski", pts:250 },
  { rank:107, name:"Soraia Steffens", pts:250 },
  { rank:107, name:"Tatiana Salvinski", pts:250 },
  { rank:116, name:"Adryelle Cantarella", pts:200 },
  { rank:116, name:"Carol Arzua", pts:200 },
  { rank:116, name:"Cinta Claudino", pts:200 },
  { rank:116, name:"Daniele Teixeira", pts:200 },
  { rank:116, name:"Ediene Lara", pts:200 },
  { rank:116, name:"Eneli Brasil", pts:200 },
  { rank:116, name:"Fernanda Roesler", pts:200 },
  { rank:116, name:"Franciele Schuarça", pts:200 },
  { rank:116, name:"Gabriela Cunha", pts:200 },
  { rank:116, name:"Harumi Watanabe", pts:200 },
  { rank:116, name:"Julia Toni", pts:200 },
  { rank:116, name:"Karina Talamini Soares", pts:200 },
  { rank:116, name:"Lais Duarte", pts:200 },
  { rank:116, name:"Lara Tonet", pts:200 },
  { rank:116, name:"Marcela Costacurta", pts:200 },
  { rank:116, name:"Monica Pzaia", pts:200 },
  { rank:116, name:"Romila Schmider", pts:200 },
  { rank:133, name:"Carla Lemberg", pts:150 },
  { rank:133, name:"Carolina Calvetti", pts:150 },
  { rank:133, name:"Franciele Mesquita", pts:150 },
  { rank:133, name:"Renata Spitzner", pts:150 },
  { rank:133, name:"Vera Regina Santos", pts:150 },
  { rank:138, name:"Adriana Gonçalves", pts:100 },
  { rank:138, name:"Ana Garcia", pts:100 },
  { rank:138, name:"Ana Paola Vargas", pts:100 },
  { rank:138, name:"Ana Paula Linhares", pts:100 },
  { rank:138, name:"Andressa Nuss", pts:100 },
  { rank:138, name:"Beatriz Pavelec", pts:100 },
  { rank:138, name:"Cristiane Pavelec", pts:100 },
  { rank:138, name:"Eduarda Gorski", pts:100 },
  { rank:138, name:"Gabriela Diniz", pts:100 },
  { rank:138, name:"Gabriela Matte", pts:100 },
  { rank:138, name:"Geisa Pedroso", pts:100 },
  { rank:138, name:"Geslaine Rovaris", pts:100 },
  { rank:138, name:"Gisele Luz", pts:100 },
  { rank:138, name:"Jessica Maciel", pts:100 },
  { rank:138, name:"Julyane Brito", pts:100 },
  { rank:138, name:"Leticia Castelinho", pts:100 },
  { rank:138, name:"Loren Esper", pts:100 },
  { rank:138, name:"Manoela Sala", pts:100 },
  { rank:138, name:"Mariana Castilhos", pts:100 },
  { rank:138, name:"Mariana Guerini", pts:100 },
  { rank:138, name:"Michele Dorigan", pts:100 },
  { rank:138, name:"Priscila Adad", pts:100 },
  { rank:138, name:"Rafaela Macedo", pts:100 },
  { rank:138, name:"Taisa Rossi", pts:100 },
  { rank:138, name:"Vanessa Otovicz", pts:100 },
  { rank:163, name:"Adri Fagundes", pts:50 },
  { rank:163, name:"Adriana Wolpe", pts:50 },
  { rank:163, name:"Ale Santi", pts:50 },
  { rank:163, name:"Alice Alkmin", pts:50 },
  { rank:163, name:"Alicia Cruz", pts:50 },
  { rank:163, name:"Aline Baldon", pts:50 },
  { rank:163, name:"Aline Marques Leutner", pts:50 },
  { rank:163, name:"Amanda Canfield", pts:50 },
  { rank:163, name:"Ameli Maluceli", pts:50 },
  { rank:163, name:"Ana Claudia Dias", pts:50 },
  { rank:163, name:"Ana Gava", pts:50 },
  { rank:163, name:"Ana Paula Posato", pts:50 },
  { rank:163, name:"Andrea Pedroso", pts:50 },
  { rank:163, name:"Andressa Santos", pts:50 },
  { rank:163, name:"Angela Kunz", pts:50 },
  { rank:163, name:"Antonella R da Silva", pts:50 },
  { rank:163, name:"Barbara Alberti", pts:50 },
  { rank:163, name:"Barbara Gracheky", pts:50 },
  { rank:163, name:"Beatriz Martins", pts:50 },
  { rank:163, name:"Bianca Caselato", pts:50 },
  { rank:163, name:"Bianca Traiano", pts:50 },
  { rank:163, name:"Brenda Faria de França", pts:50 },
  { rank:163, name:"Bruna Olandoski", pts:50 },
  { rank:163, name:"Camila Tomazoni", pts:50 },
  { rank:163, name:"Camile Motta", pts:50 },
  { rank:163, name:"Camilly Vitoria da Silva", pts:50 },
  { rank:163, name:"Carla Bortoleto", pts:50 },
  { rank:163, name:"Carla Chevonica", pts:50 },
  { rank:163, name:"Carol Ribas", pts:50 },
  { rank:163, name:"Carolina Gabardo", pts:50 },
  { rank:163, name:"Cassiana Redwitz", pts:50 },
  { rank:163, name:"Celia Frederici", pts:50 },
  { rank:163, name:"Crislayne Plytiuk", pts:50 },
  { rank:163, name:"Dani Cwikla", pts:50 },
  { rank:163, name:"Daniela Macedo", pts:50 },
  { rank:163, name:"Daniele Preis", pts:50 },
  { rank:163, name:"Elonize Guimaraes", pts:50 },
  { rank:163, name:"Erikia Desan", pts:50 },
  { rank:163, name:"Flavia Dell Osso", pts:50 },
  { rank:163, name:"Fran Schuarça", pts:50 },
  { rank:163, name:"Gabriela Sivek", pts:50 },
  { rank:163, name:"Giovanna Antochevis", pts:50 },
  { rank:163, name:"Gisele Ferreira", pts:50 },
  { rank:163, name:"Gisele Mendes", pts:50 },
  { rank:163, name:"Graziela Skubiz", pts:50 },
  { rank:163, name:"Helena Leal", pts:50 },
  { rank:163, name:"Ingrid Milano", pts:50 },
  { rank:163, name:"Josiane Carvalho", pts:50 },
  { rank:163, name:"Julia Waszak", pts:50 },
  { rank:163, name:"Juliana Dal Molin", pts:50 },
  { rank:163, name:"Juliana G Oliveira", pts:50 },
  { rank:163, name:"Juliana Gutz Arruda Alvin", pts:50 },
  { rank:163, name:"Juliana Mezzaroba", pts:50 },
  { rank:163, name:"Karine Moura", pts:50 },
  { rank:163, name:"Karizhiani", pts:50 },
  { rank:163, name:"Keytty Schinemann", pts:50 },
  { rank:163, name:"Lara Porto", pts:50 },
  { rank:163, name:"Laressa Santos", pts:50 },
  { rank:163, name:"Louise Mello", pts:50 },
  { rank:163, name:"Marcia Afonso Degani", pts:50 },
  { rank:163, name:"Marcia Ferreira", pts:50 },
  { rank:163, name:"Marcia Pizzolatti", pts:50 },
  { rank:163, name:"Maria Carolina Pavarin", pts:50 },
  { rank:163, name:"Maria Eduarda (Madu)", pts:50 },
  { rank:163, name:"Mariana Gobetti", pts:50 },
  { rank:163, name:"Mariana Martinelli", pts:50 },
  { rank:163, name:"Mariane C. Vaz", pts:50 },
  { rank:163, name:"Mariele Zanco", pts:50 },
  { rank:163, name:"Marina Alcazar", pts:50 },
  { rank:163, name:"Marley", pts:50 },
  { rank:163, name:"Marta Ferreira", pts:50 },
  { rank:163, name:"Mayra Zaleski", pts:50 },
  { rank:163, name:"Michele Moritz", pts:50 },
  { rank:163, name:"Michele Sallum", pts:50 },
  { rank:163, name:"Nathalia S Araujo", pts:50 },
  { rank:163, name:"Perla Soteras", pts:50 },
  { rank:163, name:"Priscila Gouveia", pts:50 },
  { rank:163, name:"Priscila Talamini", pts:50 },
  { rank:163, name:"Regina Kuradomi", pts:50 },
  { rank:163, name:"Rosana Lukaszewski", pts:50 },
  { rank:163, name:"Salete Brandalize", pts:50 },
  { rank:163, name:"Silvia Tavares", pts:50 },
  { rank:163, name:"Sonia Bombardeli", pts:50 },
  { rank:163, name:"Stephanie Padilha", pts:50 },
  { rank:163, name:"Taiz Carrion", pts:50 },
  { rank:163, name:"Talita Wicthoff", pts:50 },
  { rank:163, name:"Thais Tinoco", pts:50 },
  { rank:163, name:"Valentina", pts:50 },
  { rank:163, name:"Valentina Calgaro", pts:50 },
  { rank:163, name:"Vanessa D.S.da Silva", pts:50 },
  { rank:163, name:"Vanessa Neuman", pts:50 },
  { rank:163, name:"Wendy Andreatta", pts:50 },
];

// ─── RANKING Sub15 (24 atletas · 16 etapas) ────────
const rankSub15 = [
  { rank:1, name:"Luisa Socher", pts:2000 },
  { rank:2, name:"Isadora Freitas", pts:800, note:"Desempate: maior nº de coroas" },
  { rank:3, name:"Valentina Calgaro", pts:800, note:"Desempate: maior nº de participações" },
  { rank:4, name:"Giovanna Beckert", pts:800 },
  { rank:5, name:"Laura Moreschi", pts:650 },
  { rank:6, name:"Milena Hortz Eckel", pts:600 },
  { rank:7, name:"Clara Chamecki", pts:550 },
  { rank:7, name:"Gabriela", pts:550 },
  { rank:9, name:"Eduarda Nery de Souza", pts:400 },
  { rank:10, name:"Alice Bruel", pts:350 },
  { rank:10, name:"Camila Yanaga", pts:350 },
  { rank:10, name:"Sofia Moreira", pts:350 },
  { rank:10, name:"Marina Perez", pts:350 },
  { rank:14, name:"Leticia Araujo da Silva", pts:200 },
  { rank:15, name:"Isabela Coelho", pts:150 },
  { rank:16, name:"Isabela Mattos", pts:100 },
  { rank:16, name:"Maria Julia M.da Cunha", pts:100 },
  { rank:18, name:"Duda", pts:50 },
  { rank:18, name:"Giovanna Pereira Caselato", pts:50 },
  { rank:18, name:"Lara Tonet", pts:50 },
  { rank:18, name:"Manuela Cobra Costa", pts:50 },
  { rank:18, name:"Nicole Grobe Luprin", pts:50 },
  { rank:18, name:"Bianca Traiano", pts:50 },
  { rank:18, name:"Thais Tinoco", pts:50 },
];

const rankings = { C: rankC, D: rankD, E: rankE, Sub15: rankSub15 };

const pdfLinks = {
  C:     "https://drive.google.com/file/d/1xEmC2I8mHtWFCK5A4k0UMEmGsSLEYLFZ/view?usp=sharing",
  D:     "https://drive.google.com/file/d/1FIwmrXdz-fZqEZEIIeYE-H9-Ns_qSZjU/view?usp=drive_link",
  E:     "https://drive.google.com/file/d/1FkFW-9wzU69tSRuRGmz9yBartKYoSSsn/view?usp=drive_link",
  Sub15: "https://drive.google.com/file/d/1Pw_3gkVVy8ElUvDoh3xWdfUycxR2lwqh/view?usp=drive_link",
};

const etapas = [
  { num:1,  data:"21/jan", local:"ARENA 3",               done:true  },
  { num:2,  data:"11/fev", local:"PAHRAGON",              done:true  },
  { num:3,  data:"12/mar", local:"WIN ECO",               done:true  },
  { num:4,  data:"26/mar", local:"ARENA 3",               done:true  },
  { num:5,  data:"25/abr", local:"INOVE",                 done:true  },
  { num:6,  data:"14/mai", local:"ARENA 3",               done:true  },
  { num:7,  data:"29/mai", local:"CBS",                   done:true  },
  { num:8,  data:"25/jun", local:"ARENA 3",               done:true  },
  { num:9,  data:"09/jul", local:"PAHRAGON",              done:true  },
  { num:10, data:"23/jul", local:"INOVE",                 done:true  },
  { num:11, data:"27/ago", local:"Arena 3",               done:true  },
  { num:12, data:"11/set", local:"CBS",                   done:true  },
  { num:13, data:"18/set", local:"Arena 3 (Dupla Fixa)",  done:true  },
  { num:14, data:"24/set", local:"PAHRAGON",              done:true  },
  { num:15, data:"15/out", local:"Pier",                  done:true  },
  { num:16, data:"05/nov", local:"Arena 3",               done:true  },
];

const medalClr = ["#D4A017","#C0C0C0","#CD7F32"];

function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id:"ranking", icon:"👑", label:"RANKING" },
    { id:"etapas",  icon:"📅", label:"ETAPAS"  },
  ];
  return (
    <nav style={{ background: Q.dark, borderBottom:`3px solid ${Q.lime}`, position:"sticky", top:0, zIndex:100 }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 18px 10px" }}>
        <QueensLogo size={44} />
        <div>
          <div style={{
            fontFamily:"'Bebas Neue',sans-serif", fontSize:28,
            letterSpacing:3, lineHeight:1,
            background:`linear-gradient(90deg,${Q.pink},${Q.lime})`,
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>QUEEN'S CUP</div>
          <div style={{ color:"rgba(255,255,255,.45)", fontSize:9, letterSpacing:2 }}>BEACH TÊNIS · EXCLUSIVO FEMININO · 2026</div>
        </div>
      </div>
      <div style={{ display:"flex", borderTop:"1px solid rgba(255,255,255,.08)" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={()=>setActiveTab(t.id)} style={{
            flex:1, padding:"10px 4px", border:"none", cursor:"pointer",
            background:activeTab===t.id?`rgba(255,46,173,.12)`:"transparent",
            borderBottom:activeTab===t.id?`3px solid ${Q.pink}`:"3px solid transparent",
            color:activeTab===t.id?Q.pink:"rgba(255,255,255,.4)",
            fontSize:10, fontWeight:700, letterSpacing:.5,
            display:"flex", flexDirection:"column", alignItems:"center", gap:2, transition:"all .2s",
          }}>
            <span style={{fontSize:15}}>{t.icon}</span>{t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Podium({ players }) {
  if (players.length < 3) return null;
  const order   = [players[1], players[0], players[2]];
  const heights = [110, 140, 90];
  const emojis  = ["🥈","🥇","🥉"];
  const colors  = [medalClr[1], medalClr[0], medalClr[2]];
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:8, marginBottom:20 }}>
      {order.map((p,i)=>(
        <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center" }}>
          <div style={{ fontSize:11, fontWeight:700, color:Q.dark, textAlign:"center", marginBottom:2 }}>
            {p.name.split(" ")[0]}
          </div>
          <div style={{ fontSize:12, fontWeight:900, color:colors[i] }}>{p.pts}pts</div>
          <div style={{
            width:"100%", height:heights[i], borderRadius:"10px 10px 0 0", marginTop:6,
            background: i===1
              ? `linear-gradient(180deg,${Q.lime},${Q.limeD})`
              : `linear-gradient(180deg,rgba(255,46,173,.3),rgba(255,46,173,.1))`,
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:30,
          }}>{emojis[i]}</div>
        </div>
      ))}
    </div>
  );
}

function RankItem({ p, i, finals = true }) {
  const isFinalist = finals && p.rank <= 16;
  const isMedal    = i < 3;
  return (
    <div style={{
      background: isFinalist ? (isMedal ? Q.bgCard : `linear-gradient(135deg,${Q.pink}08,${Q.lime}08)`) : Q.bgCard,
      borderRadius:12, padding:"12px 14px",
      display:"flex", alignItems:"center", gap:12,
      boxShadow: isMedal?"0 3px 10px rgba(255,46,173,.12)":isFinalist?"0 2px 8px rgba(200,230,0,.15)":"0 1px 4px rgba(0,0,0,.05)",
      borderLeft:`4px solid ${i===0?Q.lime:i===1?medalClr[1]:i===2?medalClr[2]:isFinalist?Q.lime+"99":Q.border}`,
      marginBottom:7,
    }}>
      <div style={{
        width:30, height:30, borderRadius:"50%", flexShrink:0,
        background: isMedal
          ? `linear-gradient(135deg,${[Q.lime,medalClr[1],medalClr[2]][i]},${Q.pinkD})`
          : isFinalist
            ? `linear-gradient(135deg,${Q.lime}44,${Q.limeD}44)`
            : Q.grayL,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontWeight:900, fontSize:13,
        color: isMedal?Q.white:isFinalist?Q.limeD:Q.gray,
        border: isFinalist && !isMedal ? `1.5px solid ${Q.lime}88` : "none",
      }}>{p.rank}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontWeight:700, fontSize:14, color:Q.dark }}>{p.name}</div>
        {p.note && <div style={{ fontSize:10, color:Q.pinkD, fontStyle:"italic", marginTop:1 }}>{p.note}</div>}
        {isFinalist && <div style={{ fontSize:9, color:Q.limeD, fontWeight:700, letterSpacing:.5, marginTop:1 }}>👑 CLASSIFICADA PARA O FINALS</div>}
      </div>
      <div style={{ textAlign:"right" }}>
        <div style={{
          fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:1,
          color: i===0?Q.lime:isFinalist?Q.pink:Q.pink,
        }}>{p.pts}</div>
        <div style={{ fontSize:9, color:Q.gray, letterSpacing:.5 }}>PONTOS</div>
      </div>
    </div>
  );
}

function RankingTab() {
  const [cat,setCat] = useState("C");
  const data = rankings[cat] || [];
  const counts = { C: 153, D: 250, E: 254, Sub15: 24 };
  const etapasRealizadas = { C: 16, D: 16, E: 16, Sub15: 16 };
  const catLabels = { C: "CAT C", D: "CAT D", E: "CAT E", Sub15: "SUB 15" };

  return (
    <div style={{ padding:"20px 16px" }}>
      <div style={{ marginBottom:16 }}>
        <div style={{
          fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:3,
          background:`linear-gradient(90deg,${Q.pink},${Q.lime})`,
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>RANKING OFICIAL</div>
        <div style={{ color:Q.gray, fontSize:12 }}>Temporada 2026 · Feminino</div>
      </div>

      <div style={{ display:"flex", gap:6, marginBottom:18 }}>
        {["C","D","E","Sub15"].map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{
            flex:1, padding:"11px 0", border:"none", cursor:"pointer", borderRadius:12,
            background: cat===c
              ? `linear-gradient(135deg,${Q.pink},${Q.pinkD})`
              : Q.grayL,
            color: cat===c ? Q.white : Q.gray,
            fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:2,
            boxShadow: cat===c?`0 4px 14px ${Q.pink}55`:"none",
            transition:"all .2s",
          }}>{catLabels[c]}</button>
        ))}
      </div>

      <div style={{
        background:`linear-gradient(135deg,${Q.pink}15,${Q.lime}15)`,
        border:`1px solid ${Q.pink}44`, borderRadius:12,
        padding:"10px 14px", marginBottom:16,
      }}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
          <span style={{fontSize:16}}>📄</span>
          <div style={{ fontSize:11, color:Q.dark }}>
            <strong style={{color:Q.pinkD}}>Dados oficiais</strong> — {counts[cat]} atletas · {etapasRealizadas[cat]} etapas realizadas · 2026
          </div>
        </div>
        <a
          href={pdfLinks[cat]}
          target="_blank"
          rel="noreferrer"
          style={{
            display:"flex", alignItems:"center", justifyContent:"center", gap:6,
            background:Q.pink, color:Q.white, borderRadius:8, padding:"8px 0",
            fontSize:11, fontWeight:700, letterSpacing:.5, textDecoration:"none",
          }}
        >{`📥 BAIXAR RANKING COMPLETO — ${catLabels[cat]}`}</a>
      </div>

      <Podium players={data.slice(0,3)} />

      {cat !== "Sub15" && (
      <div style={{
        display:"flex", alignItems:"center", gap:8,
        background:`linear-gradient(135deg,${Q.lime}22,${Q.limeD}11)`,
        border:`1.5px solid ${Q.lime}88`, borderRadius:10,
        padding:"8px 12px", marginBottom:12,
      }}>
        <span style={{fontSize:16}}>👑</span>
        <div style={{ fontSize:11, color:Q.dark }}>
          <span style={{color:Q.limeD}}>👑 As 16 primeiras do ranking atual disputarão o Finals 2026</span>
        </div>
      </div>
      )}

      <div>
        {data.map((p,i)=><RankItem key={i} p={p} i={i} finals={cat !== "Sub15"} />)}
      </div>
    </div>
  );
}

function EtapasTab() {
  return (
    <div style={{ padding:"20px 16px" }}>
      <div style={{ marginBottom:16 }}>
        <div style={{
          fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:3,
          background:`linear-gradient(90deg,${Q.pink},${Q.lime})`,
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>ETAPAS 2026</div>
        <div style={{ color:Q.gray, fontSize:12 }}>Calendário completo · {etapas.filter(e=>e.done).length} de {etapas.length} realizadas</div>
      </div>

      <div style={{ background:Q.grayL, borderRadius:8, height:8, overflow:"hidden", marginBottom:20 }}>
        <div style={{
          width:`${(etapas.filter(e=>e.done).length/etapas.length)*100}%`,
          height:"100%", borderRadius:8,
          background:`linear-gradient(90deg,${Q.pink},${Q.lime})`,
          transition:"width .6s",
        }} />
      </div>

      <div style={{ marginBottom:24 }}>
        {etapas.map((e,i)=>(
          <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:32 }}>
              <div style={{
                width:28, height:28, borderRadius:"50%", flexShrink:0,
                background: e.done
                  ? `linear-gradient(135deg,${Q.lime},${Q.limeD})`
                  : Q.grayL,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:11, fontWeight:700, color:e.done?Q.dark:Q.gray,
              }}>{e.num}</div>
              {i<etapas.length-1 && (
                <div style={{ width:2, height:18, background:e.done?Q.lime:Q.border, margin:"3px 0" }} />
              )}
            </div>
            <div style={{
              flex:1, background:Q.bgCard,
              borderRadius:12, padding:"10px 14px", marginBottom:6,
              border:`1px solid ${e.done?Q.lime+"55":Q.border}`,
            }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:13, color:Q.dark }}>Etapa {e.num} — {e.local}</div>
                  <div style={{ fontSize:11, color:Q.gray }}>{e.data}</div>
                </div>
                <span style={{
                  background: e.done?`${Q.lime}22`:`${Q.pink}15`,
                  color: e.done?Q.limeD:Q.pink,
                  borderRadius:20, padding:"3px 10px", fontSize:10, fontWeight:700,
                }}>{e.done?"✓ Realizada":"Em breve"}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("ranking");
  return (
    <div style={{ maxWidth:430, margin:"0 auto", minHeight:"100vh", background:Q.bg, fontFamily:"'DM Sans',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;900&display=swap" rel="stylesheet"/>
      <Header activeTab={tab} setActiveTab={setTab}/>
      {tab==="ranking" && <RankingTab/>}
      {tab==="etapas"  && <EtapasTab/>}
      <div style={{height:30}}/>
    </div>
  );
}
