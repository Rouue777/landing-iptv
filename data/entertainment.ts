
export interface EntertainmentItem {
  id: number;
  title: string;
  image: string;
  category: string;
}

export const entertainmentData = {
  filmes: [
    {
      id: 1,
      title: "Interestelar",
      image: "/catalog/filmes/interestelar.jpg",
      category: "Ficção científica",
    },
    {
      id: 2,
      title: "Duna",
      image: "/catalog/filmes/duna.jpg",
      category: "Aventura",
    },
    {
      id: 3,
      title: "Batman",
      image: "/catalog/filmes/batman.jpg",
      category: "Ação",
    },
    {
      id: 4,
      title: "Vingadores",
      image: "/catalog/filmes/vingadores.jpg",
      category: "Ação",
    },
    {
      id: 5,
      title: "Oppenheimer",
      image: "/catalog/filmes/oppenheimer.jpg",
      category: "Drama",
    },
    {
      id: 6,
      title: "Avatar",
      image: "/catalog/filmes/avatar.jpg",
      category: "Ficção científica",
    },
  ],

  series: [
    {
      id: 1,
      title: "Stranger Things",
      image: "/catalog/series/stranger-things.jpg",
      category: "Suspense",
    },
    {
      id: 2,
      title: "Breaking Bad",
      image: "/catalog/series/breaking-bad.jpg",
      category: "Drama",
    },
    {
      id: 3,
      title: "The Last of Us",
      image: "/catalog/series/the-last-of-us.jpg",
      category: "Drama",
    },
    {
      id: 4,
      title: "Game of Thrones",
      image: "/catalog/series/game-of-thrones.jpg",
      category: "Fantasia",
    },
    {
      id: 5,
      title: "The Boys",
      image: "/catalog/series/the-boys.jpg",
      category: "Ação",
    },
    {
      id: 6,
      title: "Round 6",
      image: "/catalog/series/round-6.jpg",
      category: "Suspense",
    },
  ],

  esportes: [
    {
      id: 1,
      title: "Futebol",
      image: "/catalog/esportes/futebol.jpg",
      category: "Esporte",
    },
    {
      id: 2,
      title: "UFC",
      image: "/catalog/esportes/ufc.jpg",
      category: "Luta",
    },
    {
      id: 3,
      title: "Fórmula 1",
      image: "/catalog/esportes/formula-1.jpg",
      category: "Automobilismo",
    },
    {
      id: 4,
      title: "NBA",
      image: "/catalog/esportes/nba.jpg",
      category: "Basquete",
    },
    {
      id: 5,
      title: "Tênis",
      image: "/catalog/esportes/tenis.jpg",
      category: "Esporte",
    },
    {
      id: 6,
      title: "Vôlei",
      image: "/catalog/esportes/volei.jpg",
      category: "Esporte",
    },
  ],

  animes: [
    {
      id: 1,
      title: "One Piece",
      image: "/catalog/animes/one-piece.jpg",
      category: "Aventura",
    },
    {
      id: 2,
      title: "Naruto",
      image: "/catalog/animes/naruto.jpg",
      category: "Ação",
    },
    {
      id: 3,
      title: "Dragon Ball",
      image: "/catalog/animes/dragon-ball.jpg",
      category: "Ação",
    },
    {
      id: 4,
      title: "Demon Slayer",
      image: "/catalog/animes/demon-slayer.jpg",
      category: "Fantasia",
    },
    {
      id: 5,
      title: "Jujutsu Kaisen",
      image: "/catalog/animes/jujutsu-kaisen.jpg",
      category: "Ação",
    },
    {
      id: 6,
      title: "Attack on Titan",
      image: "/catalog/animes/attack-on-titan.jpg",
      category: "Fantasia",
    },
  ],
};
