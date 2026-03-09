"use client";

import { useEffect, useState } from "react";
import Cocktail from "../components/Cocktail";
import { searchCocktails, getRandomCocktail, CocktailType } from "../services/api";
import { useRouter } from "next/navigation";

export default function Home() {

  const [cocktails, setCocktails] = useState<CocktailType[]>([]);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const fetchCocktails = async (searchTerm: string = "") => {
    const data = await searchCocktails(searchTerm || "margarita");
    setCocktails(data);
  };

  useEffect(() => {
    fetchCocktails();
  }, []);

  const randomCocktail = async () => {
    const cocktail = await getRandomCocktail();
    if (cocktail) router.push(`/cocktail/${cocktail.idDrink}`);
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchCocktails(query);
  };

  return (
    <main>
      <h1>Lista de Cocktails</h1>

      <button onClick={randomCocktail}>
        Dime algo bonito
      </button>

      <form onSubmit={handleSearch} style={{ textAlign: "center", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Buscar cóctel..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "8px", width: "200px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button type="submit" style={{ marginLeft: "8px" }}>Buscar</button>
      </form>

      <div className="cocktail-grid">
        {cocktails.map((c) => (
          <Cocktail
            key={c.idDrink}
            id={c.idDrink}
            name={c.strDrink}
            image={c.strDrinkThumb}
          />
        ))}
      </div>
    </main>
  );
}
