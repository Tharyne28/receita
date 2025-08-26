import Image from "next/image";

export default function Home() {
  return (
    <div>
    <nav>
      <h2>RECEITAS</h2>

      <ul>
       <li><a href="/">Home</a></li>
        <li><a href="/BoloDeFuba">Bolo de fubá</a></li>
        <li><a href="/Pudim">Pudim</a></li>
        <li><a href="/Tortadechocolate">Torta de chocolate</a></li>
      </ul>
    </nav>
    <div className="receita">
      <img src="/inicial.png" alt="receita" width={700} height={500} />

    </div>

    <p><h3>Bem-vindo(a) à Minha Página de Receitas! 

Aqui, cada receita é feita com carinho e uma pitada de criatividade! Se você ama cozinhar ou está apenas começando sua jornada na cozinha, este é o lugar certo para descobrir pratos deliciosos, dicas práticas e inspirações para todas as ocasiões.

Do café da manhã ao jantar especial, passando por sobremesas irresistíveis e receitas rápidas para o dia a dia, meu objetivo é tornar a culinária mais acessível, divertida e saborosa para todos.

Prepare os ingredientes, escolha sua próxima receita favorita e vamos juntos transformar momentos simples em verdadeiras experiências gastronômicas!

Bon appétit!</h3></p>
    </div>

  
  );
}
