import Link from "next/link";
import Image from "next/image";
import "../styles/cocktail.css";

type Props = {
  id: string;
  name: string;
  image: string;
};

export default function Cocktail({ id, name, image }: Props) {
  return (
    <Link href={`/cocktail/${id}`}>
      <div className="cocktail-card">

        <Image
          src={image}
          alt={name}
          width={200}
          height={200}
        />

        <h3>{name}</h3>

      </div>
    </Link>
  );
}