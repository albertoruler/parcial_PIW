"use client";

import { useEffect, useState } from "react";
import Cocktail from "../components/Cocktail";
import { searchCocktails, getRandomCocktail, CocktailType } from "../services/api";
import { useRouter } from "next/navigation";

export default function Home() {

  const [cocktails, setCocktails] = useState<CocktailType[]>([]);
  const router = useRouter();

  useEffect(() => {

    const fetchCocktails = async () => {
      const data = await searchCocktails();
      setCocktails(data);
    };

    fetchCocktails();

  }, []);

  const randomCocktail = async () => {
    const cocktail = await getRandomCocktail();

    if (cocktail) {
      router.push(`/cocktail/${cocktail.idDrink}`);
    }
  };

  return (
    <main>

      <h1>Lista de Cocktails Margarita</h1>

      <button onClick={randomCocktail}>
        Dime algo bonito
      </button>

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