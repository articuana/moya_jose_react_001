import Card from "./components/Card"
import Counter from "./components/Counter"
import './App.css'

function App (){
  //Correr con npm run dev

  const posts = [
    {
      id: 1,
      title: "Concurso para el nuevo Museo Nacional arranca en Quito",
      subtitle: "Llegaron más participantes de los que se esperaba",
      color: "#8B30C9"
    },
    {
      id: 2,
      title: "Se anuncia propuesta para cobrar la tasa por sevicios de basura",
      subtitle: "La propuesta a sido puesta en espera",
      color: "#02E69B"
    },
    {
      id: 3,
      title: "¿Qué paso con el presupuesto asignado a las universidades?",
      subtitle: "El Gobierno defiende un incremento en los montos de la Proforma 2026",
      color: "#ADE012"
    }
  ]

  return (
    <>
      <div>
        <Counter />
      </div>
      <div>
        {posts.map((post)=>(
          <Card
            key={post.id}
            title={post.title}
            subTitle={post.subtitle}
            color={post.color}
          />
        ))
        }
      </div>
    </>
  )
}

export default App