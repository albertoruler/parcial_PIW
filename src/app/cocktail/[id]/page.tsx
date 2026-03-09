"use client";

import { useEffect, useState } from "react";
import { getCocktailById, CocktailType } from "../../../services/api";
import { useParams } from "next/navigation";
import Image from "next/image";

export default function CocktailDetail() {

  const params = useParams();
  const id = params.id as string;

  const [cocktail, setCocktail] = useState<CocktailType | null>(null);

  useEffect(() => {

    const fetchCocktail = async () => {
      const data = await getCocktailById(id);
      setCocktail(data);
    };

    if (id) fetchCocktail();

  }, [id]);

  if (!cocktail) return <p>Cargando...</p>;

  const ingredients: string[] = [];

  for (let i = 1; i <= 15; i++) {

    const ingredient = cocktail[`strIngredient${i}` as keyof CocktailType];

    if (ingredient) {
      ingredients.push(ingredient as string);
    }

  }

  return (
    <div>

      <h1>{cocktail.strDrink}</h1>

      <Image
        src={cocktail.strDrinkThumb}
        alt={cocktail.strDrink}
        width={300}
        height={300}
      />

      <p><b>Categoría:</b> {cocktail.strCategory}</p>
      <p><b>Alcohol:</b> {cocktail.strAlcoholic}</p>
      <p><b>Vaso:</b> {cocktail.strGlass}</p>

      <h3>Instrucciones</h3>
      <p>{cocktail.strInstructions}</p>

      <h3>Ingredientes</h3>

      <ul>
        {ingredients.map((ing, index) => (
          <li key={index}>{ing}</li>
        ))}
      </ul>

    </div>
  );
}