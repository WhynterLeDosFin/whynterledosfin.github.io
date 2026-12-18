export interface AboutCardData {
    id: string;
    title: string;
    description: string;
}

export const aboutCards: AboutCardData[] = [
    {
        id: 'anime-manga',
        title: 'Animés & Mangas',
        description:
            "Passionné par les récits forts, les scénarii ciselés et l'animation d'exception. J'éprouve un immense respect pour ces animateurs capables de porter à eux seuls des séquences entières sur des épisodes devenus monumentaux.",
    },
    {
        id: 'video-games',
        title: 'Jeux vidéo',
        description:
            "Joueur de Super Smash Bros. depuis mes 7 ans à l'époque de la GameCube, je suis aussi passionné par les MMO, les jeux de survie et une foule de pépites indépendantes. J'aime tout particulièrement le frisson des jeux compétitifs, avec un solide passif sur League of Legends, Rocket League et bien d'autres.",
    },
    {
        id: 'sport',
        title: 'Sport',
        description:
            "Après 7 ans de rugby qui m'ont appris l'esprit d'équipe et 2 ans à organiser des petits match de basket loisirs dans mon lycée je suis tombé amoureux des sports collectifs. Je voue aujourd'hui une profonde passion au volley-ball (Haikyū!! n'y est pas pour rien), discipline que j'aimerais pratiquer en rejoignant une structure (loisir ou club). J'admire cette précision et cette lecture du jeu nécessaire au poste de passeur pour faire briller le collectif.",
    },
    {
        id: 'social-festivals',
        title: 'Sorties, Bouffe & Concerts',
        description:
            "Toujours partant pour les sorties en extérieur et les bons moments entre amis : partager un bon repas autour d'une table ou même sur l'herbe, trinquer avec une bière ou vibrer devant des enceintes sur des ambiances musicales de festivals et de concerts.",
    },
];
