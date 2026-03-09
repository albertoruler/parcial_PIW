import axios from "axios";

export type CocktailType = {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string;
  strCategory: string;
  strAlcoholic: string;
  strGlass: string;
  strInstructions: string;

  strIngredient1?: string;
  strIngredient2?: string;
  strIngredient3?: string;
  strIngredient4?: string;
  strIngredient5?: string;
  strIngredient6?: string;
  strIngredient7?: string;
  strIngredient8?: string;
  strIngredient9?: string;
  strIngredient10?: string;
  strIngredient11?: string;
  strIngredient12?: string;
  strIngredient13?: string;
  strIngredient14?: string;
  strIngredient15?: string;
};

type CocktailResponse = {
  drinks: CocktailType[] | null;
};

const api = axios.create({
  baseURL: "https://www.thecocktaildb.com/api/json/v1/1/"
});

export const searchCocktails = async (query: string = "margarita"): Promise<CocktailType[]> => {
  const res = await api.get<CocktailResponse>(`search.php?s=${query}`);
  return res.data.drinks ?? [];
};

export const getCocktailById = async (id: string): Promise<CocktailType | null> => {
  const res = await api.get<CocktailResponse>(`lookup.php?i=${id}`);
  return res.data.drinks?.[0] ?? null;
};

export const getRandomCocktail = async (): Promise<CocktailType | null> => {
  const res = await api.get<CocktailResponse>("random.php");
  return res.data.drinks?.[0] ?? null;
};
