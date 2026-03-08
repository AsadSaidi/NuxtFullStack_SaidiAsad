import { movies } from "../db/schema";

const PELICULAS_EJEMPLO = [
  { nombre: "The Godfather", year: 1972, genero: "Crimen, Drama", director: "Francis Ford Coppola", presupuesto: 6000000, productora: "Paramount Pictures", portada: "" },
  { nombre: "Pulp Fiction", year: 1994, genero: "Crimen, Drama", director: "Quentin Tarantino", presupuesto: 8000000, productora: "Miramax Films", portada: "" },
  { nombre: "The Dark Knight", year: 2008, genero: "Acción, Crimen", director: "Christopher Nolan", presupuesto: 185000000, productora: "Warner Bros.", portada: "" },
  { nombre: "Inception", year: 2010, genero: "Ciencia Ficción, Acción", director: "Christopher Nolan", presupuesto: 160000000, productora: "Warner Bros.", portada: "" },
  { nombre: "Titanic", year: 1997, genero: "Drama, Romance", director: "James Cameron", presupuesto: 200000000, productora: "20th Century Fox", portada: "" },
  { nombre: "Avatar", year: 2009, genero: "Ciencia Ficción, Aventura", director: "James Cameron", presupuesto: 237000000, productora: "20th Century Fox", portada: "" },
  { nombre: "The Matrix", year: 1999, genero: "Ciencia Ficción, Acción", director: "Lana Wachowski, Lilly Wachowski", presupuesto: 63000000, productora: "Warner Bros.", portada: "" },
  { nombre: "Forrest Gump", year: 1994, genero: "Drama, Romance", director: "Robert Zemeckis", presupuesto: 55000000, productora: "Paramount Pictures", portada: "" },
  { nombre: "Gladiator", year: 2000, genero: "Acción, Drama", director: "Ridley Scott", presupuesto: 103000000, productora: "DreamWorks Pictures", portada: "" },
  { nombre: "Jurassic Park", year: 1993, genero: "Ciencia Ficción, Aventura", director: "Steven Spielberg", presupuesto: 63000000, productora: "Universal Pictures", portada: "" },
  { nombre: "The Lion King", year: 1994, genero: "Animación, Aventura", director: "Roger Allers, Rob Minkoff", presupuesto: 45000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "Frozen", year: 2013, genero: "Animación, Fantasía", director: "Chris Buck, Jennifer Lee", presupuesto: 150000000, productora: "Walt Disney Animation Studios", portada: "" },
  { nombre: "Avengers: Endgame", year: 2019, genero: "Acción, Ciencia Ficción", director: "Anthony Russo, Joe Russo", presupuesto: 356000000, productora: "Marvel Studios", portada: "" },
  { nombre: "Iron Man", year: 2008, genero: "Acción, Ciencia Ficción", director: "Jon Favreau", presupuesto: 140000000, productora: "Marvel Studios", portada: "" },
  { nombre: "Black Panther", year: 2018, genero: "Acción, Aventura", director: "Ryan Coogler", presupuesto: 200000000, productora: "Marvel Studios", portada: "" },
  { nombre: "Star Wars: A New Hope", year: 1977, genero: "Ciencia Ficción, Aventura", director: "George Lucas", presupuesto: 11000000, productora: "Lucasfilm", portada: "" },
  { nombre: "Shrek", year: 2001, genero: "Animación, Comedia", director: "Andrew Adamson, Vicky Jenson", presupuesto: 60000000, productora: "DreamWorks Animation", portada: "" },
  { nombre: "The Shawshank Redemption", year: 1994, genero: "Drama", director: "Frank Darabont", presupuesto: 25000000, productora: "Castle Rock Entertainment", portada: "" },
  { nombre: "Coco", year: 2017, genero: "Animación, Aventura", director: "Lee Unkrich, Adrian Molina", presupuesto: 175000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Inside Out", year: 2015, genero: "Animación, Comedia", director: "Pete Docter, Ronnie del Carmen", presupuesto: 175000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Toy Story", year: 1995, genero: "Animación, Aventura", director: "John Lasseter", presupuesto: 30000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Finding Nemo", year: 2003, genero: "Animación, Aventura", director: "Andrew Stanton, Lee Unkrich", presupuesto: 94000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "The Incredibles", year: 2004, genero: "Animación, Acción", director: "Brad Bird", presupuesto: 92000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Up", year: 2009, genero: "Animación, Aventura", director: "Pete Docter, Bob Peterson", presupuesto: 175000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Ratatouille", year: 2007, genero: "Animación, Comedia", director: "Brad Bird, Jan Pinkava", presupuesto: 150000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Monsters, Inc.", year: 2001, genero: "Animación, Comedia", director: "Pete Docter, David Silverman, Lee Unkrich", presupuesto: 115000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Zootopia", year: 2016, genero: "Animación, Comedia", director: "Byron Howard, Rich Moore", presupuesto: 150000000, productora: "Walt Disney Animation Studios", portada: "" },
  { nombre: "Moana", year: 2016, genero: "Animación, Aventura", director: "Ron Clements, John Musker", presupuesto: 150000000, productora: "Walt Disney Animation Studios", portada: "" },
  { nombre: "Aladdin", year: 1992, genero: "Animación, Fantasía", director: "Ron Clements, John Musker", presupuesto: 28000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "Beauty and the Beast", year: 1991, genero: "Animación, Romance", director: "Gary Trousdale, Kirk Wise", presupuesto: 25000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "The Little Mermaid", year: 1989, genero: "Animación, Fantasía", director: "Ron Clements, John Musker", presupuesto: 40000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "Mulan", year: 1998, genero: "Animación, Aventura", director: "Tony Bancroft, Barry Cook", presupuesto: 90000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "Brave", year: 2012, genero: "Animación, Aventura", director: "Mark Andrews, Brenda Chapman", presupuesto: 185000000, productora: "Pixar Animation Studios", portada: "" },
  { nombre: "Kung Fu Panda", year: 2008, genero: "Animación, Comedia", director: "Mark Osborne, John Stevenson", presupuesto: 130000000, productora: "DreamWorks Animation", portada: "" },
  { nombre: "Madagascar", year: 2005, genero: "Animación, Comedia", director: "Eric Darnell, Tom McGrath", presupuesto: 75000000, productora: "DreamWorks Animation", portada: "" },
  { nombre: "Ice Age", year: 2002, genero: "Animación, Aventura", director: "Chris Wedge, Carlos Saldanha", presupuesto: 59000000, productora: "Blue Sky Studios", portada: "" },
  { nombre: "Despicable Me", year: 2010, genero: "Animación, Comedia", director: "Pierre Coffin, Chris Renaud", presupuesto: 69000000, productora: "Illumination Entertainment", portada: "" },
  { nombre: "Minions", year: 2015, genero: "Animación, Comedia", director: "Pierre Coffin, Kyle Balda", presupuesto: 74000000, productora: "Illumination Entertainment", portada: "" },
  { nombre: "The Secret Life of Pets", year: 2016, genero: "Animación, Comedia", director: "Chris Renaud, Yarrow Cheney", presupuesto: 75000000, productora: "Illumination Entertainment", portada: "" },
  { nombre: "Sing", year: 2016, genero: "Animación, Comedia", director: "Garth Jennings, Christophe Lourdelet", presupuesto: 75000000, productora: "Illumination Entertainment", portada: "" },
  { nombre: "Frozen II", year: 2019, genero: "Animación, Fantasía", director: "Chris Buck, Jennifer Lee", presupuesto: 150000000, productora: "Walt Disney Animation Studios", portada: "" },
  { nombre: "Big Hero 6", year: 2014, genero: "Animación, Acción", director: "Don Hall, Chris Williams", presupuesto: 165000000, productora: "Walt Disney Animation Studios", portada: "" },
  { nombre: "Lilo & Stitch", year: 2002, genero: "Animación, Comedia", director: "Dean DeBlois, Chris Sanders", presupuesto: 80000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "Tarzan", year: 1999, genero: "Animación, Aventura", director: "Chris Buck, Kevin Lima", presupuesto: 130000000, productora: "Walt Disney Pictures", portada: "" },
  { nombre: "Sin novedad al frente 2", year: 2022, genero: "Guerra Mundial", director: "Edward Berger", presupuesto: 20000000, productora: "Amusement Park Films Sliding Down Rainbows Entertainmen", portada: "" },
];

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  for (const p of PELICULAS_EJEMPLO) {
    await db.insert(movies).values({
      ...p,
      userId: user.id,
    });
  }

  return { success: true, count: PELICULAS_EJEMPLO.length };
});
